---
description: 将 OpenWrt 设备集成到 Home Assistant 的说明。
ha_release: 0.7.6
ha_domain: ubus
related:
  - docs: /docs/configuration/
    title: 配置文件
---

这是一个使用 [ubus](https://openwrt.org/docs/techref/ubus) 的 [OpenWrt](https://openwrt.org/) 在线状态检测扫描器。它扫描 `hostapd.*` 中的变化，从而检测并报告连接到 OpenWrt 设备接入点的客户端设备的变化。

{% important %}
该集成应配置在提供无线接入点的 OpenWrt 设备上，而不是仅充当路由器的设备上。
{% endimportant %}

在使用此扫描器之前，您必须在 OpenWrt 上安装 ubus RPC 软件包（18.06.x 之前的版本不需要 `uhttpd-mod-ubus` 软件包）：

```bash
apk update
apk add rpcd-mod-file uhttpd-mod-ubus
```

添加一个新的系统用户 `hass`（或者用您喜欢的任何其他方式操作）：

- 在 `/etc/passwd` 中添加一行：`hass:x:10001:10001:hass:/var:/bin/false`
- 在 `/etc/shadow` 中添加一行：`hass:x:0:0:99999:7:::`

然后为 `hass` 用户设置密码：

```bash
passwd hass
```

编辑 `/etc/config/rpcd` 并添加以下行：

```yaml
config login
        option username 'hass'
        option password '$p$hass'
        list read hass
        list read unauthenticated
        list write hass
```

然后，在 `/usr/share/rpcd/acl.d/hass.json` 为用户 `hass` 创建一个 ACL 文件：

```json
{
  "hass": {
    "description": "Access role for OpenWrt ubus integration",
    "read": {
      "ubus": {
        "hostapd.*": ["get_clients"],
        "uci": ["get"],
        "dhcp": ["ipv4leases"],
        "file": ["read"]
      },
      "uci": ["dhcp"],
      "file": {
        "/tmp/dhcp.leases": ["read"]
      }
    },
    "write": {}
  }
}
```

_检查您的租约文件路径：_ `/tmp/dhcp.leases` 是 OpenWrt 中 dnsmasq 的默认路径。如果您使用自定义配置，请在设备上运行 `uci get dhcp.@dnsmasq[0].leasefile`。如果它返回不同的路径，则必须更新上面的 `hass.json` 文件以匹配该路径，否则客户端设备名称将无法正确解析。如果您的设备上已禁用 dnsmasq，则可以忽略此步骤。

重启服务。

```bash
# /etc/init.d/rpcd restart && /etc/init.d/uhttpd restart
```

检查 `file` 命名空间是否已注册到 RPC 服务器。

```bash
# ubus list | grep file
file
```

{% tip %}
如果尚未执行此操作，请将 ACL 文件路径添加到 `/etc/sysupgrade.conf`，以便在更新/升级 OpenWrt 固件后该文件仍然保留。

```bash
# echo "/usr/share/rpcd/acl.d/hass.json" >> /etc/sysupgrade.conf
```
{% endtip %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 OpenWrt 设备的 IP 地址，例如 `192.168.1.1`。
Username:
  description: 您在 OpenWrt 设备上创建的账户的用户名。请使用专用的 `hass` 用户而不是 `root`，以遵循最小权限原则。
Password:
  description: 上述用户的密码。
Uses an SSL certificate:
  description: 通过 HTTPS 而不是 HTTP 连接到您的 OpenWrt 设备。默认关闭。
Verify SSL certificate:
  description: 当您通过 HTTPS 连接时，检查 OpenWrt 设备的 SSL 证书。OpenWrt 默认使用自签名证书，因此您可能需要关闭此选项。默认开启。
DHCP software:
  description: "您的 OpenWrt 设备上使用的 DHCP 软件：`dnsmasq`、`odhcpd` 或 `none`。如果设备上未使用这两种服务，请使用 `none`，例如，当它是桥接接入点时。"
{% endconfiguration_basic %}

如果您配置了多台 OpenWrt 设备，请为每台设备分别添加一次该集成。

如果您之前在 YAML 中设置过此集成，Home Assistant 会自动导入该配置。然后您可以从 {% term "`configuration.yaml`" %} 文件中删除 `ubus` 条目。

## 跟踪人员

该集成为它在您的 OpenWrt 设备上看到的每个客户端设备创建一个设备跟踪器实体。这些实体默认处于禁用状态。

要使用其中一个设备跟踪人员：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **OpenWrt (ubus)**。
2. 选择您要跟踪的设备，然后[启用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)其设备跟踪器实体。
3. 前往 {% my people title="**设置** > **人员**" %}，选择该人员，并通过 **选择要跟踪的设备** 添加该设备跟踪器实体。
4. 选择 **保存**。

## 故障排除

如果您发现它从未创建 `known_devices.yaml`，或者您需要有关 Home Assistant 与 OpenWrt 之间通信链路的更多信息，请按照以下步骤抓取数据包流，以深入了解正在发生的情况。

### 提高日志级别

1. 在您的 Home Assistant 设备上，停止 Home Assistant
2. 调整 {% term "`configuration.yaml`" %}，为 `device_tracker` 集成记录更多详细信息。

    ```yaml
    logger:
      default: warn
      logs:
        homeassistant.components.device_tracker: debug
    ```

3. 在另一个窗口中，观察日志。

    - 如果使用基于 {% term "Home Assistant Supervisor" %} 的安装方式，例如 {% term "Home Assistant Operating System" %}，请通过 [SSH 附加组件](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app) 登录并运行以下命令：

      ```bash
      ha core logs --follow | grep device_tracker
      ```

    - 如果未使用 {% term "Home Assistant Supervisor" %}，请在配置目录中跟踪日志文件：

      ```bash
      tail -f home-assistant.log  | grep device_tracker
      ```

4. 如果您看到如下所示的 Python 堆栈跟踪，请检查您的配置中的用户名/密码是否正确。

    ```txt
    17-04-28 10:43:30 INFO (MainThread) [homeassistant.loader] Loaded device_tracker from homeassistant.components.device_tracker
    17-04-28 10:43:30 INFO (MainThread) [homeassistant.loader] Loaded device_tracker.ubus from homeassistant.components.device_tracker.ubus
    17-04-28 10:43:30 INFO (MainThread) [homeassistant.setup] Setting up device_tracker
    17-04-28 10:43:31 INFO (MainThread) [homeassistant.components.device_tracker] Setting up device_tracker.ubus
    17-04-28 10:43:31 ERROR (MainThread) [homeassistant.components.device_tracker] Error setting up platform ubus
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/__init__.py", line 152, in async_setup_platform
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 36, in get_scanner
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 58, in __init__
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 156, in _get_session_id
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 147, in _req_json_rpc
    17-04-28 10:43:31 INFO (MainThread) [homeassistant.core] Bus:Handling <Event service_registered[L]: domain=device_tracker, service=see>
    17-04-28 10:43:31 INFO (MainThread) [homeassistant.core] Bus:Handling <Event component_loaded[L]: component=device_tracker>
    ```

5. 如果您看到类似以下的行以与配置中的检查间隔相对应的时间间隔（默认为 12 秒）重复出现，则说明 Home Assistant 正在正确轮询路由器，您需要查看路由器返回的内容。

    ```txt
    17-04-28 10:50:34 INFO (Thread-7) [homeassistant.components.device_tracker.ubus] Checking ARP
    ```

### 使用 TCPDump 检查数据包

_这些步骤要求您的 Home Assistant 设备上已安装 `tcpdump`，并且您拥有诸如 [Wireshark](https://www.wireshark.org) 之类的工具来查看数据包。它还假设 Home Assistant 是通过 HTTP 而不是 HTTPS 与您的路由器通信的。_

1. 在您的 Home Assistant 设备上，停止 Home Assistant
2. 在 Home Assistant 设备上的另一个 shell 中，启动 tcpdump

    ```bash
    sudo tcpdump -nnvXSs 0 -w /var/tmp/dt.out 'host <router_ip> and port 80'
    ```

     - 在此示例中，我们只查找进出端口 80 的流量，并将数据包流写入 `/var/tmp/dt.out`

3. 启动 Home Assistant
4. 几秒钟后，您应该会看到类似 `Got xx` 的行，其中 `xx` 是一个递增的数字。这表明它已捕获到与我们的过滤器匹配的数据包。当您看到此数字递增几次（>20）后，可以按 `Ctrl-C` 取消捕获。
5. 将 `/var/tmp/dt.out` 传输到您运行 Wireshark 的机器上，然后将其拖放到 Wireshark 窗口中，或使用 File/Open 打开捕获文件。
6. 在打开的窗口中，找到第一行显示 `POST /ubus` 的内容。右键单击此行，选择 Follow，然后选择 HTTP Stream，以仅查看此连接的 HTTP 流。
7. 第一个 `POST` 将显示 Home Assistant 登录 ubus 并接收返回的会话标识符。它看起来类似于这样：

    ```txt
    POST /ubus HTTP/1.1
    Host: 10.68.0.1
    Accept: */*
    User-Agent: python-requests/2.13.0
    Connection: keep-alive
    Accept-Encoding: gzip, deflate
    Content-Length: 161

    {"jsonrpc": "2.0", "params": ["00000000000000000000000000000000", "session", "login", {"password": "<password>", "username": "root"}], "method": "call", "id": 1}

    HTTP/1.1 200 OK
    Content-Type: application/json
    Transfer-Encoding: chunked
    Connection: keep-alive

    {"jsonrpc":"2.0","id":1,"result":[0,{"ubus_rpc_session":"8b4e1632389fcfd09e96a792e01c332c","timeout":300,"expires":300,"acls":{"access-group":{"unauthenticated":["read"],"user":["read"]},"ubus":{"*":["*"],"session":["access","login"]},"uci":{"*":["read"]}},"data":{"username":"root"}}]}
    ```

8. 在上面的响应中，显示 `"result":[0,` 的部分表明 ubus 成功接受了登录。如果这不是 `0`，请在线搜索您收到的数字对应的 ubus 状态，并解决它所揭示的任何问题。
9. 否则，回到 Wireshark 主窗口，点击过滤器栏右侧显示 `tcp.stream eq 0` 处的 `x`。向下滚动，直到找到下一个 `POST /ubus` 行，然后再次查看 HTTP 流。此请求是 Home Assistant 实际请求信息，看起来类似于以下内容：

    ```txt
    POST /ubus HTTP/1.1
    Host: 10.68.0.1
    Accept: */*
    User-Agent: python-requests/2.13.0
    Connection: keep-alive
    Accept-Encoding: gzip, deflate
    Content-Length: 114

    {"jsonrpc": "2.0", "params": ["8b4e1632389fcfd09e96a792e01c332c", "hostapd.*", "", {}], "method": "list", "id": 1}

    HTTP/1.1 200 OK
    Content-Type: application/json
    Transfer-Encoding: chunked
    Connection: keep-alive

    {"jsonrpc":"2.0","id":1,"result":{}}
    ```

10. 在这种情况下，我们实际上收到了一个没有数据的有效响应。该请求表明我们正在从 `hostapd.*`（即路由器上的接入点）查找 ARP 信息。在我的环境中，我没有使用路由器上的 AP，因此它正确地返回了空数据。根据这些信息，我知道我无法使用此集成进行设备跟踪或在线状态检测。

### 清理

完成故障排除后，请记住重置您的日志配置，并删除任何包含敏感信息的捕获文件。
