---
description: 在 Home Assistant 中设置 Wake on LAN 集成的说明。
ha_release: 0.49
ha_domain: wake_on_lan
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Wake on LAN** {% term integration %} 集成可以向支持 [Wake on LAN](https://en.wikipedia.org/wiki/Wake-on-LAN) 的设备发送_魔术数据包_（magic packet），从而将其唤醒。

目前 Home Assistant 支持以下设备类型：

- 通过 UI 启用的[按钮（button）](#button)
- 通过 YAML 配置启用的[开关（switch）](#switch)

{% tip %}
如果不想使用 YAML 来实现开关，可以考虑使用[模板开关辅助元素（template switch helper）](/home-assistant/integrations/template/#switch)。使用 Wake on LAN 按钮作为打开动作，使用 [ping](/home-assistant/integrations/ping) 传感器获取状态，并使用第三个服务作为关闭动作。
{% endtip %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Mac address:
  description: "要发送唤醒命令的 MAC 地址。例如，`00:01:02:03:04:05`。"
SecureOn password:
  description: "要附加到魔术数据包的 SecureOn 密码。例如，`00:aa:22:bb:33:cc`。"
Broadcast address:
  description: 要发送魔术数据包的主机 IP 地址。
Broadcast port:
  description: 要发送魔术数据包的端口。
{% endconfiguration_basic %}

## 集成服务

如果只想使用[发送魔术数据包](/home-assistant/actions/wake_on_lan.send_magic_packet/)动作，而不使用按钮或开关，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
wake_on_lan:
```

{% include integrations/actions.md %}

## 按钮

`wake_on_lan`（WOL）按钮 {% term integration %} 集成允许您打开支持 [WOL](https://en.wikipedia.org/wiki/Wake-on-LAN) 的计算机。

WOL 按钮只能打开您的计算机。
它会向配置中指定的 MAC 地址发送魔术数据包。作为按钮，它是无状态的。这意味着它无法监控支持 WOL 的计算机是否真正收到了唤醒信号并已启动。

## 开关

`wake_on_lan`（WOL）开关 {% term integration %} 集成允许您打开支持 [WOL](https://en.wikipedia.org/wiki/Wake-on-LAN) 的计算机。

WOL 开关只能打开您的计算机并监控状态。目前没有通用的方法可以远程关闭计算机。`turn_off` 变量的作用是，当您弄清楚如何远程关闭计算机后，可以用它来调用脚本。有关如何实现这一点，请参阅下文的建议。

要求二进制程序 `ping` 位于您的 `$PATH` 中。

要在您的安装中启用此开关，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
switch:
  - platform: wake_on_lan
    mac: MAC_ADDRESS
```

{% configuration %}
mac:
  description: "要发送唤醒命令的 MAC 地址，例如 `00:01:02:03:04:05`。"
  required: true
  type: string
name:
  description: 开关的名称。
  required: false
  default: Wake on LAN
  type: string
host:
  description: 用于检查设备状态（开/关）的 IP 地址或主机名。如果未提供此项，则根据最后一次执行的操作来假定开关的状态。
  required: false
  type: string
turn_off:
  description: 定义开关关闭时要运行的[动作](/home-assistant/getting-started/automation/)。
  required: false
  type: string
broadcast_address:
  description: 要发送魔术数据包的主机 IP 地址。
  required: false
  default: 255.255.255.255
  type: string
broadcast_port:
  description: 要发送魔术数据包的端口。
  required: false
  type: integer
{% endconfiguration %}

### 示例

以下是一些关于如何使用 **turn_off** 变量的实际示例。

#### 挂起 Linux

以下建议的方案用于让 `turn_off` 脚本挂起一台 Linux 计算机（**目标机**），该命令由运行在另一台 Linux 计算机（**服务器**）上的 Home Assistant 发出。

1. 在**服务器**上，以 Home Assistant 运行所用的用户账户登录。在本例中为 `hass`。
2. 在**服务器**上，在 `/config` 中创建一个 `.ssh` 目录。这是为了避免出现阻止 SSH 命令执行的 255 错误所必需的。
3. 在**服务器**上，通过运行 `ssh-keygen` 创建 SSH 密钥。所有问题都直接按回车即可。
4. 在**目标机**上，创建一个 Home Assistant 可以通过 ssh 登录的新账户：`sudo adduser hass`。除密码外的所有问题都直接按回车即可。建议使用与服务器上相同的用户名。如果这样做，在下面的 SSH 命令中可以省略 `hass@`。
5. 在**服务器**上，使用 `ssh-copy-id hass@TARGET` 传输您的公钥，其中 TARGET 是目标机的名称或 IP 地址。输入您在第 4 步中创建的密码。
6. 在**服务器**上，通过 `ssh TARGET` 验证您可以在不输入密码的情况下连接到目标机。
7. 在**目标机**上，我们需要让 `hass` 用户能够执行挂起/关闭目标计算机所需的程序。这里以 `pm-suspend` 为例，如果要关闭计算机则使用 `poweroff`。首先，获取完整路径：`which pm-suspend`。在我的系统上，路径为 `/usr/sbin/pm-suspend`。
8. 在**目标机**上，使用具有 sudo 权限的账户（通常是您的主账户）运行 `sudo visudo`。在文件末尾添加这一行：`hass ALL=NOPASSWD:/usr/sbin/pm-suspend`，如果用户名不同，请将 `hass` 替换为您在目标机上的用户名；如果命令不同，请将 `/usr/sbin/pm-suspend` 替换为您选择的命令。
9. 在**服务器**上，在配置中添加以下内容，并将 TARGET 替换为目标机的名称：
```yaml
switch:
  - platform: wake_on_lan
    name: "TARGET"
    mac: XX:XX:XX:XX:XX:XX
    turn_off:
      action: shell_command.turn_off_TARGET

shell_command:
  turn_off_TARGET: "ssh hass@TARGET sudo pm-suspend"
```

## 辅助元素按钮与自动化

使用 `wake_on_lan` 平台定义的开关在 UI 中会同时显示“开”和“关”两个可点击的动作。如果您不打算使用 `turn_off` 功能，那么使用虚拟按钮和自动化会更简洁、更不易混淆。它只会有一个动作。

1. 首先，定义一个新的辅助元素按钮。
    - 前往 **{% my helpers title="Settings > Devices & services > Helpers" %}**，选择 **+ Create helper** 按钮。选择 **Button** 并为其命名。名为“Wake PC”的按钮将显示如下：

    ![image](https://github.com/home-assistant/home-assistant.io/assets/252209/10e468a0-45c8-4ee7-b69d-596db3845b14)

2. 然后，创建一个新的自动化。前往 **{% my automations title="Settings > Automations & scenes" %}**，选择 **+ Create Automation**。
    - 触发器类型为 `State`，实体为您创建的按钮。
    - 继续以本例来说，触发器 YAML 如下所示：

      ```yaml
      trigger: state
      entity_id:
        - input_button.wake_pc
      ```

3. 对于动作，选择 **Perform action**，然后选择 **Wake on LAN: Send magic packet**。
4. 输入目标 MAC 地址。
    - 除非您已将设备配置为监听其他端口，否则不要更改广播端口。
    - 继续以本例来说，动作 YAML 如下所示：

      ```yaml
      action: wake_on_lan.send_magic_packet
      data:
        broadcast_port: 9
        mac: 00:11:22:33:44:55
      ```

5. 保存自动化。现在，当您在 UI 中按下辅助元素按钮的 `PRESS` 时，Home Assistant 将向配置的 MAC 地址发送唤醒数据包。
