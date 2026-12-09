---
description: 在 Home Assistant 中设置 MQTT 的说明。
featured: true
ha_release: pre 0.7
ha_domain: mqtt
---

MQTT（即 MQ Telemetry Transport）是一种基于 TCP/IP 的机器对机器或“物联网”连接协议。它允许极其轻量级的发布/订阅消息传输。

{% include integrations/config_flow.md %}

MQTT 设备和实体可以通过 [MQTT 发现](#mqtt-discovery) 设置，或通过 YAML [手动添加](#manual-configured-mqtt-items)，也可以通过[子条目](#adding-an-mqtt-device-via-a-subentry)添加。

<a name="configuration-via-mqtt-discovery"></a><a name="configuration-via-yaml"></a><a name="configuration-via-subentries"></a>下表显示了每个 MQTT 平台支持的配置方式。选择一个平台可查看其配置选项。

| 平台 | [YAML](#manual-configured-mqtt-items) | [发现](#mqtt-discovery) | [子条目](#adding-an-mqtt-device-via-a-subentry) |
| :--- | :---: | :---: | :---: |
| [警报控制面板](/home-assistant/integrations/alarm_control_panel.mqtt/) | ✅ | ✅ | ✅ |
| [二进制传感器](/home-assistant/integrations/binary_sensor.mqtt/) | ✅ | ✅ | ✅ |
| [按钮](/home-assistant/integrations/button.mqtt/) | ✅ | ✅ | ✅ |
| [摄像头](/home-assistant/integrations/camera.mqtt/) | ✅ | ✅ | ❌ |
| [温控（HVAC）](/home-assistant/integrations/climate.mqtt/) | ✅ | ✅ | ✅ |
| [卷帘](/home-assistant/integrations/cover.mqtt/) | ✅ | ✅ | ✅ |
| [日期](/home-assistant/integrations/date.mqtt/) | ✅ | ✅ | ✅ |
| [日期/时间](/home-assistant/integrations/datetime.mqtt/) | ✅ | ✅ | ✅ |
| [设备追踪器](/home-assistant/integrations/device_tracker.mqtt/) | ✅ | ✅ | ❌ |
| [设备触发器](/home-assistant/integrations/device_trigger.mqtt/) | ❌ | ✅ | ❌ |
| [事件](/home-assistant/integrations/event.mqtt/) | ✅ | ✅ | ❌ |
| [风扇](/home-assistant/integrations/fan.mqtt/) | ✅ | ✅ | ✅ |
| [加湿器](/home-assistant/integrations/humidifier.mqtt/) | ✅ | ✅ | ❌ |
| [图像](/home-assistant/integrations/image.mqtt/) | ✅ | ✅ | ✅ |
| [红外](/home-assistant/integrations/infrared.mqtt/) | ✅ | ✅ | ❌ |
| [割草机](/home-assistant/integrations/lawn_mower.mqtt/) | ✅ | ✅ | ❌ |
| [灯](/home-assistant/integrations/light.mqtt/) | ✅ | ✅ | ✅ |
| [锁](/home-assistant/integrations/lock.mqtt/) | ✅ | ✅ | ✅ |
| [通知](/home-assistant/integrations/notify.mqtt/) | ✅ | ✅ | ✅ |
| [数字](/home-assistant/integrations/number.mqtt/) | ✅ | ✅ | ✅ |
| [场景](/home-assistant/integrations/scene.mqtt/) | ✅ | ✅ | ❌ |
| [选择](/home-assistant/integrations/select.mqtt/) | ✅ | ✅ | ✅ |
| [传感器](/home-assistant/integrations/sensor.mqtt/) | ✅ | ✅ | ✅ |
| [警报器](/home-assistant/integrations/siren.mqtt/) | ✅ | ✅ | ✅ |
| [开关](/home-assistant/integrations/switch.mqtt/) | ✅ | ✅ | ✅ |
| [标签扫描器](/home-assistant/integrations/tag.mqtt/) | ❌ | ✅ | ❌ |
| [文本](/home-assistant/integrations/text.mqtt/) | ✅ | ✅ | ✅ |
| [时间](/home-assistant/integrations/time.mqtt/) | ✅ | ✅ | ✅ |
| [更新](/home-assistant/integrations/update.mqtt/) | ✅ | ✅ | ❌ |
| [吸尘器](/home-assistant/integrations/vacuum.mqtt/) | ✅ | ✅ | ❌ |
| [阀门](/home-assistant/integrations/valve.mqtt/) | ✅ | ✅ | ✅ |
| [热水器](/home-assistant/integrations/water_heater.mqtt/) | ✅ | ✅ | ✅ |

<a name="adding-an-mqtt-device-via-a-subentry"></a>要通过子条目添加 MQTT 设备，请按照以下步骤操作：

1. 前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择 MQTT 集成。
3. 通过 {% my integrations title="**Settings** > **Devices & services**" %} 添加子条目，选择 {% icon "mdi:dots-vertical" %}，然后选择 **添加 MQTT 设备**。

可以为该子条目添加一个设备上下文和一个或多个实体。

要让 MQTT 和 Home Assistant 正常工作，第一步是选择一个代理（broker）。

最简单的方法是安装适用于 Home Assistant 的官方 Mosquitto Broker 应用（以前称为 Mosquitto Broker 附加组件）。你可以在设置 MQTT 集成时选择自动设置和配置此应用。Home Assistant 会自动生成并分配一个安全的用户名和密码，无需进一步操作。如果你已经提前自行设置了这个应用，这也同样有效。
你可以使用 [Mosquitto 应用配置](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto) 为你的 MQTT 设备和服务设置额外的登录凭据。

{% important %}
当 MQTT 使用官方 Mosquitto MQTT 代理应用设置时，代理的凭据会自动生成并保密。如果需要重新安装官方 Mosquitto MQTT 代理，请确保保存一份应用用户选项的副本，例如额外的登录凭据。重新安装应用后，MQTT 集成会自动更新重新安装的代理的新密码，然后自动重新连接。
{% endimportant %}

 或者，你也可以使用自己配置的其他 MQTT 代理，并确保它与 Home Assistant 兼容。

## 设置代理

虽然可以使用公共 MQTT 代理，但最简单且最私密的方式是运行自己的代理。

推荐的设置方法是使用 [Mosquitto MQTT 代理应用](https://github.com/home-assistant/hassio-addons/blob/master/mosquitto/DOCS.md)。

{% warning %}
不支持 ActiveMQ MQTT 代理和 RabbitMQ MQTT 插件，请改用像 Mosquitto 这样已知可正常工作的代理。
ActiveMQ MQTT 代理存在[至少两个](https://issues.apache.org/jira/browse/AMQ-6360)[问题](https://issues.apache.org/jira/browse/AMQ-6575)，会破坏 MQTT 消息保留功能。
{% endwarning %}

## 代理配置

MQTT 代理设置在首次设置 MQTT 集成时进行配置，之后如有需要可以更改。

添加 MQTT 集成，然后提供代理的主机名（或 IP 地址）和端口，以及（如果需要）Home Assistant 应使用的用户名和密码。要稍后更改设置，请按照以下步骤操作：

1. 前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择 MQTT 集成。
3. 通过 {% my integrations title="**Settings** > **Devices & services**" %} 重新配置 MQTT 代理设置，选择 {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。

MQTT 子条目也可以重新配置。可以添加更多实体，或从子条目中移除实体。每个 MQTT 子条目包含一个 MQTT 设备。MQTT 设备必须至少有一个实体。

{% important %}
如果你遇到类似 `Failed to connect due to exception: [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed` 的错误消息，请检查折叠部分 `Other settings`，并将 [代理证书验证](/home-assistant/integrations/mqtt/#broker-certificate-validation) 设置为 `Auto`。
{% endimportant %}

### 其他代理配置设置

其他代理配置选项包括设置自定义客户端 ID、配置用于身份验证的客户端证书和密钥，以及启用对代理证书的 TLS 验证以确保连接安全。要访问这些设置，请打开 MQTT 代理设置，并展开 **Other settings**。

#### 替代客户端 ID

你可以设置自定义的 MQTT 客户端 ID，这有助于调试。请注意，客户端 ID 必须是唯一的。如果希望 Home Assistant 生成唯一 ID，请保持此设置的默认值。

#### 保活（Keep alive）

此客户端发送保活消息之间的时间间隔（以秒为单位）。默认为 60 秒。保活设置应至少为 15 秒。

#### 代理证书验证

要启用与代理的安全连接，应验证代理证书。如果你的代理使用受信任的证书，请选择 **Auto**。这会根据内置的证书颁发机构（CA）证书来验证代理证书。如果使用自签名证书，请选择 **Custom**。可以上传自定义的 PEM 或 DER 编码的 CA 证书。选择 **Next** 以显示上传 CA 证书的控件。
你也可以不上传 CA 证书，而是在 **Custom CA certificate file path** 中输入 PEM 编码的 CA 证书文件的路径，例如 `/ssl/mqtt_ca.crt`。你不能同时上传 CA 证书和输入文件路径。
如果服务器证书与主机名不匹配，验证将失败。要允许在不验证主机名的情况下建立连接，请打开 **Ignore broker certificate validation** 开关。

#### MQTT 协议

Home Assistant 要求你的代理支持 MQTT 协议版本 `5`。大多数 MQTT 代理（如官方的“Mosquitto broker”应用）都支持 MQTT 协议版本 `5`。

#### 保护连接

使用安全的代理连接时，可以使用客户端证书进行身份验证。要设置客户端证书和私钥，请打开 **Use a client certificate** 选项，然后选择 **Next** 以显示文件上传控件。客户端证书和对应的私钥必须一起上传。客户端证书和私钥都必须是 PEM 或 DER 编码的。如果私钥使用密码加密，请确保在上传客户端证书和密钥文件时提供正确的密码。

你也可以不上传客户端证书和私钥，而是从文件中加载它们。在 **Client certificate file path** 和 **Private key file path** 中输入路径，例如 `/ssl/mqtt_client.crt` 和 `/ssl/mqtt_client.key`。从文件中加载证书可以更方便地续期，因为你只需要替换文件。请注意以下几点：

- 文件必须是 PEM 编码的，并且私钥文件不得使用密码加密。
- 文件路径必须是绝对路径，例如 `/ssl/mqtt_client.crt`。
- 对于每个证书或密钥，要么上传文件，要么输入文件路径，不能两者都用。
- 客户端证书和私钥必须一起上传，或者一起从文件中加载。
- 客户端证书和私钥文件仅在 **Use a client certificate** 打开时使用。CA 证书文件仅在 **Broker certificate validation** 设置为 **Custom** 时使用。
- 文件在设置 MQTT 时加载。续期后的证书会在 MQTT 重新加载或 Home Assistant 重启后使用。如果在设置 MQTT 时无法加载文件（例如文件正在续期中），Home Assistant 会重试设置 MQTT。

要了解如何创建客户端证书并设置 Mosquitto 代理以要求使用客户端证书，请参阅[设置客户端证书身份验证](#setting-up-client-certificate-authentication)。

#### 客户端证书过期

Home Assistant 会在设置 MQTT 时以及之后每天检查已加载的客户端证书的过期时间。如果客户端证书将在 30 天内过期，或者对于有效期较短的证书，在其有效期的最后三分之一内过期，则会创建一个[修复问题](/home-assistant/integrations/repairs/)：

- 如果客户端证书是上传的，请通过重新配置 MQTT 代理设置来上传续期后的客户端证书和私钥。
- 如果客户端证书是从文件加载的，并且续期后的证书已安装在该文件中，修复方案会提供重新加载 MQTT 的选项，以便使用续期后的证书。
- 如果客户端证书是从文件加载的，但尚未安装续期后的证书，请用续期后的文件替换客户端证书和私钥文件。
- 如果已安装的客户端证书、私钥或 CA 证书文件无法加载，或者客户端证书和私钥不匹配，修复方案会告诉你哪个文件有问题。MQTT 会继续使用已加载的证书，但在文件修复之前，重启后可能无法正常启动。这些文件每天检查一次。要在修复后立即检查，请重新加载 MQTT 集成。

由于检查每天运行一次，有效期少于 3 天的证书可能会在创建修复问题之前过期。如果你使用这种短有效期的证书，请在每次续期后重新加载 MQTT 集成，例如通过自动化来实现。

#### 使用 WebSockets 作为传输方式

如果你的 MQTT 代理支持，你可以选择 `websockets` 作为传输方式。当你选择 `websockets` 并选择 **Next** 后，你将能够添加 WebSockets 路径（默认为 `/`）和 WebSockets 标头（可选）。目标 WebSockets URI `ws://{broker}:{port}{ws_path}` 由 `broker`、`port` 和 `ws_path`（WebSocket 路径）设置构建。
要配置 WebSocket 的标头，请提供一个有效的 JSON 字典字符串。例如，`{ "Authorization": "token" , "x-header": "some header"}`。默认传输方式为 `tcp`。WebSockets 传输可以使用 TLS 保护，并可选择使用用户凭据或客户端证书。

{% note %}
已配置的客户端证书只有在启用了代理证书验证时才会生效。
{% endnote %}

### 设置客户端证书身份验证

使用客户端证书身份验证时，MQTT 代理只接受出示由代理信任的证书颁发机构（CA）签名的证书的客户端。公共证书颁发机构（如 Let's Encrypt）不颁发客户端证书。你需要创建自己的 CA，并用它为代理签名一个证书，为 Home Assistant 签名一个证书。

以下步骤使用 [OpenSSL](https://www.openssl.org/)。你可以在自己的电脑上运行这些命令，也可以使用[Terminal & SSH 应用](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_ssh)在 Home Assistant 系统上运行。

#### 创建证书

1. 创建 CA 证书及其私钥。CA 证书有效期为 10 年。

   ```bash
   openssl req -x509 -newkey rsa:4096 -sha256 -days 3650 -nodes \
     -keyout mqtt_ca.key -out mqtt_ca.crt -subj "/CN=MQTT CA"
   ```

   请将 `mqtt_ca.key` 保存在安全的地方，不要将其复制到你的 MQTT 代理或 Home Assistant。你需要用它来为续期的证书签名。

2. 创建 MQTT 代理的证书。该证书必须包含 Home Assistant 用于连接代理的主机名。当你使用 Mosquitto 代理应用时，Home Assistant 会连接到 `core-mosquitto`。如果其他客户端使用 TLS 连接到代理，请将代理的其他主机名或 IP 地址添加到 `subjectAltName` 中，例如 `DNS:homeassistant.local,IP:192.168.1.10`。

   ```bash
   openssl req -newkey rsa:2048 -nodes -keyout mqtt_server.key \
     -out mqtt_server.csr -subj "/CN=core-mosquitto"
   printf "subjectAltName=DNS:core-mosquitto\nextendedKeyUsage=serverAuth\n" > mqtt_server.ext
   openssl x509 -req -in mqtt_server.csr -CA mqtt_ca.crt -CAkey mqtt_ca.key \
     -CAcreateserial -sha256 -days 365 -extfile mqtt_server.ext -out mqtt_server.crt
   ```

3. 为 Home Assistant 创建客户端证书。私钥未加密，因此 Home Assistant 可以从文件中加载它。

   ```bash
   openssl req -newkey rsa:2048 -nodes -keyout mqtt_client.key \
     -out mqtt_client.csr -subj "/CN=homeassistant"
   printf "extendedKeyUsage=clientAuth\n" > mqtt_client.ext
   openssl x509 -req -in mqtt_client.csr -CA mqtt_ca.crt -CAkey mqtt_ca.key \
     -CAcreateserial -sha256 -days 365 -extfile mqtt_client.ext -out mqtt_client.crt
   ```

4. 将 `mqtt_ca.crt`、`mqtt_server.crt`、`mqtt_server.key`、`mqtt_client.crt` 和 `mqtt_client.key` 复制到 Home Assistant 系统的 `ssl` 文件夹中，例如使用 [Samba share 应用](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_samba)。

#### 设置 Mosquitto 代理应用

1. 打开 [Mosquitto 代理应用配置](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto)，并前往 **Configuration** 选项卡。
2. 设置以下选项：

   ```yaml
   certfile: mqtt_server.crt
   keyfile: mqtt_server.key
   cafile: mqtt_ca.crt
   require_certificate: true
   ```

3. 保存配置并重启应用。

启用 `require_certificate` 后，在加密端口（默认为 `8883`，WebSockets 为 `8884`）上连接的客户端必须出示由你的 CA 签名的客户端证书，并且还必须使用用户名和密码登录。端口 `1883` 和 `1884` 上的未加密连接不受影响。要停止在网络上暴露这些未加密端口，请在应用配置的 **Network** 部分中移除这些端口。Home Assistant 和其他应用仍然可以在内部连接到未加密端口。

#### 设置独立的 Mosquitto 代理

如果你自己运行 Mosquitto，请将 `mqtt_ca.crt`、`mqtt_server.crt` 和 `mqtt_server.key` 复制到你的代理，例如复制到 `/etc/mosquitto/certs/`，并在你的 Mosquitto 配置中添加一个 TLS 监听器：

```text
listener 8883
cafile /etc/mosquitto/certs/mqtt_ca.crt
certfile /etc/mosquitto/certs/mqtt_server.crt
keyfile /etc/mosquitto/certs/mqtt_server.key
require_certificate true
use_identity_as_username true
```

使用 `use_identity_as_username` 时，Mosquitto 会使用客户端证书的通用名称（CN）（在本例中为 `homeassistant`）作为用户名，无需密码。请确保代理的证书包含 Home Assistant 用于连接代理的主机名。重启 Mosquitto 以应用更改。

#### 设置 Home Assistant

1. 前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择 MQTT 集成。
3. 选择 {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。
4. 将 **Port** 设置为 `8883`。当你使用 Mosquitto 代理应用时，保持 **Broker** 为 `core-mosquitto`，并保留用户名和密码。
5. 展开 **Other settings**，并设置以下内容：
   - **Broker certificate validation**：**Custom**
   - **Custom CA certificate file path**：`/ssl/mqtt_ca.crt`
   - **Use a client certificate**：开启
   - **Client certificate file path**：`/ssl/mqtt_client.crt`
   - **Private key file path**：`/ssl/mqtt_client.key`
6. 选择 **Submit**。

#### 续期客户端证书

本例中的客户端证书有效期为一年。在它过期之前，通过重复[创建证书](#creating-the-certificates)的步骤 3，使用相同的 CA 创建续期后的客户端证书。然后替换 `ssl` 文件夹中的 `mqtt_client.crt` 和 `mqtt_client.key`。当已加载的证书在 30 天内过期时，Home Assistant 会检测到续期后的证书，并且[修复问题](#client-certificate-expiry)会提供重新加载 MQTT 的选项。你也可以自己重新加载 MQTT 集成，以便立即使用续期后的证书。代理的证书也必须以相同的方式续期：重复步骤 2，替换代理上的 `mqtt_server.crt` 和 `mqtt_server.key`，然后重启代理。

## 配置 MQTT 选项
要更改选项，请按照以下步骤操作：

1. 前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择 MQTT 集成。
3. 选择 **配置**，然后选择 **重新配置 MQTT**。
4. 要打开 MQTT 选项页面，请选择 **下一步**。

### 更改 MQTT 发现选项

可以通过以下步骤更改 MQTT 发现选项：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 MQTT 集成并选择它。
3. 要打开 MQTT 发现选项页面，请选择 **Configure MQTT Options** 按钮。

### 发现选项

MQTT 发现默认处于启用状态。发现功能可以关闭。发现主题的前缀（默认为 `homeassistant`）也可以在此处更改。
另请参阅 [MQTT 发现部分](#mqtt-discovery)

### 上线和遗嘱消息

Home Assistant 的 MQTT 集成支持所谓的上线（Birth）和遗嘱（Last Will and Testament，LWT）消息。前者用于在服务启动后发送一条消息，后者用于向其他客户端通知某个客户端已断开连接。请注意，无论是在正常断开连接（例如 Home Assistant 关闭）还是在异常断开连接（例如 Home Assistant 崩溃或失去网络连接）的情况下，都会发送 LWT 消息。

如果一个已禁用的实体在 30 秒后被启用并添加，MQTT 集成将会重新加载，并导致所有已发现的 MQTT 实体被卸载。
当 MQTT 启动时，所有现有的 MQTT 设备、实体、标签和设备触发器都将不可用，直到发现消息被接收并处理。暴露 MQTT 发现的设备或服务应订阅上线消息，并将其作为发送[发现载荷](#discovery-payload)的触发器。为避免 MQTT 代理上的高 IO 负载，建议在发送发现载荷时添加一些随机延迟。

替代方法：

- 保留（Retain）[发现载荷](#discovery-payload)：这会将发现载荷存储在 MQTT 代理上，并在 MQTT 集成订阅 MQTT 发现时立即提供给它。当实体数量很多时，这可能会导致高 IO 负载。
- 定期重新发送发现载荷：这可能会导致一些延迟，或者在 MQTT 发现消息很多时产生大量 IO。

默认情况下，Home Assistant 会向 `homeassistant/status` 发送 `online` 和 `offline`。

MQTT 上线和遗嘱消息可以在 UI 中自定义或禁用。为此，请在 UI 中的集成页面上选择 **配置**，然后选择 **重新配置 MQTT**，再选择 **下一步**。

## 测试你的配置

`mosquitto` 代理软件包附带命令行工具（通常作为 `*-clients` 软件包），用于发送和接收 MQTT 消息。要向运行在 `localhost` 上的代理发送测试消息，可以使用 [`mosquitto_pub`](https://mosquitto.org/man/mosquitto_pub-1.html)，请查看以下示例：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/switch/1/on -m "Switch is ON"
```

另一种手动发送 MQTT 消息的方法是使用前端中的 **MQTT** 集成。选择左侧菜单中的 **设置**，选择 **设备与服务**，然后在 **Mosquitto broker** 卡片上选择 **配置**。在 **发布数据包** 下方的 **主题** 字段中输入类似以下示例的内容，然后选择 **发布**。

1. 前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择 Mosquitto broker 集成，然后选择 **配置**。
3. 在 **发布数据包** 下方的 **主题** 字段中输入类似以下示例的内容。选择 **发布**。

```bash
   homeassistant/switch/1/power
```

并在载荷（Payload）字段中输入

```bash
   ON
```

在 **监听主题** 字段中，输入 `#` 可以查看所有内容，或输入 `homeassistant/switch/#` 以仅跟踪已发布的主题，然后选择 **开始监听**。消息应显示为类似下面的文本：

```bash
Message 23 received on homeassistant/switch/1/power/stat/POWER at 12:16 PM:
ON
QoS: 0 - Retain: false
Message 22 received on homeassistant/switch/1/power/stat/RESULT at 12:16 PM:
{
    "POWER": "ON"
}
QoS: 0 - Retain: false
```

要读取发送到运行在 localhost 上的代理的主题 `homeassistant` 上的所有消息：

```bash
mosquitto_sub -h 127.0.0.1 -v -t "homeassistant/#"
```

## MQTT 实体的命名

对于每个已配置的 MQTT 实体，Home Assistant 会自动分配一个唯一的 `entity_id`。如果配置了 `unique_id` 选项，则可以在创建后更改 `entity_id`，并且更改会存储在实体注册表中。`entity_id` 是在条目首次加载时生成的。

如果设置了 `default_entity_id` 选项，则将使用它来生成 `entity_id`。
例如，如果我们配置了一个 `sensor`，并将 `default_entity_id` 设置为 `sensor.test`，那么 Home Assistant 将尝试将 `sensor.test` 分配为 `entity_id`。如果 `sensor.test` 已经存在，Home Assistant 将附加一个后缀以使其唯一，例如 `sensor.test_2`。

这意味着属于某个设备的任何 MQTT 实体[其 `friendly_name` 属性会自动加上设备名称作为前缀](https://contributors.home-assistant.io/core/entities/naming/#use-has_entity_name)

未命名的 `binary_sensor`、`button`、`number` 和 `sensor` 实体现在将根据其设备类型命名，而不是被命名为“MQTT binary sensor”等类似名称。
允许将 MQTT 实体的名称设置为 `None`（在 YAML 中使用 `null`），以将其标记为设备的主要功能。

请注意，每个 MQTT 实体上的 `has_entity_name` 属性都将设置为 `True`。更多详情[可在此处找到](https://contributors.home-assistant.io/core/entities/naming/#use-has_entity_name)。

## MQTT 设备配置

MQTT 实体、设备触发器和标签可以链接到[设备注册表](https://contributors.home-assistant.io/core/integrations/device-registry/)中的设备。使用 YAML 和 MQTT 发现时，设备信息通过 `device` 映射设置，在发现消息中可以缩写为 `dev`。使用子条目时，设备信息在 UI 中设置。

- 必须设置 `identifiers` 或 `connections` 中的至少一个来标识设备。
- 对于实体，只有当实体具有 `unique_id` 时才会使用设备信息。
- 使用相同 `identifiers` 或 `connections` 的实体、设备触发器和标签会链接到同一设备。当设备被共享时，只需为其他条目设置共享的 `identifiers` 或 `connections` 即可。建议始终包含设备 `name`。
- 当实体的设备信息更改为另一个设备时，例如通过发现更新或更改的 YAML 配置，该实体会被移动到新设备。当没有其他实体、设备触发器或标签使用先前的设备时，该设备会被移除。子设备无法移动到另一个父设备，请参阅[子设备](#child-devices)。

设备信息的设置方式取决于配置方法。

### 子设备

一个物理设备可以拆分为多个子设备，例如插线板的各个插座，或多通道开关的各个通道。子设备是其父设备的一部分，并拥有自己的名称和实体。子设备使用其父设备的区域，除非为其分配了其他区域，并且会与其父设备一起被移除。

使用 YAML 和单组件发现时，子设备通过 `child_device` 映射设置，在发现消息中可以缩写为 `cdev`。此时 `device` 映射描述的是父设备。使用设备发现时，子设备及其组件列在 `child_devices`（`cdevs`）中，请参阅[使用设备发现的设备配置](#device-configuration-with-device-discovery)。

- 子设备只能设置 `identifiers` 和 `name`。`identifiers` 是必需的。其他设备信息（如 `manufacturer`）属于父设备。
- 子设备要求实体具有 `unique_id`。
- 设备触发器、标签和子条目不支持子设备。
- 子设备不能用作另一个设备的 `via_device`。

当实体的 `child_device` 被添加、更改或移除时，实体会以相同的方式移动到新设备，并且不再使用的子设备会被移除。当已发现的条目被移除时，只要父设备还有子设备，它就会被保留，并在其最后一个子设备之后（当没有其他条目使用它时）被移除。

当现有 MQTT 设备的 `identifiers` 被用于子设备时，现有设备会被转换为子设备。它会保留其设备 ID，因此使用该设备的自动化仍能正常工作。如果现有设备仍作为常规设备使用，则转换会失败。此时具有该子设备的实体不会被添加，并会记录一条错误。在发现更新的情况下，更新会被取消，实体保留其当前配置和设备，并记录一条警告。在这种情况下，请更新使用该设备的所有条目的配置，并重新加载 MQTT 集成。

子设备无法移动到另一个父设备。当子设备的父设备发生更改时，会发生与转换失败时相同的情况。要将子设备移动到另一个父设备，请在 Home Assistant 中移除该子设备，并重新加载 MQTT 集成。然后子设备会与其新的父设备一起再次添加，并保留其设备 ID。使用单组件发现时，移除子设备还可能清除其实体的发现载荷。发布者随后必须重新发送它们。

### 在 YAML 中配置设备

在属于该设备的每个实体的配置中添加一个 `device` 映射。在下面的示例中，两个传感器都链接到同一设备：

```yaml
mqtt:
  - sensor:
      name: "Temperature"
      unique_id: "bedroom_temperature"
      state_topic: "home/bedroom/temperature"
      device:
        identifiers: "bedroom01"
        name: "Bedroom"
        manufacturer: "Bla electronics"
        model: "xya"
  - sensor:
      name: "Humidity"
      unique_id: "bedroom_humidity"
      state_topic: "home/bedroom/humidity"
      device:
        identifiers: "bedroom01"
        name: "Bedroom"
```

要将实体链接到[子设备](#child-devices)，请在 `device` 映射中添加一个 `child_device` 映射。在下面的示例中，开关链接到子设备 `Outlet 1`，它是插线板的一部分。功率传感器则链接到插线板本身：

```yaml
mqtt:
  - switch:
      name: "Switch"
      unique_id: "power_strip_outlet_1_switch"
      command_topic: "power_strip/outlet_1/set"
      device:
        identifiers: "power_strip"
        name: "Power strip"
        manufacturer: "Bla electronics"
        child_device:
          identifiers: "power_strip_outlet_1"
          name: "Outlet 1"
  - sensor:
      name: "Power"
      unique_id: "power_strip_power"
      state_topic: "power_strip/power"
      device_class: power
      unit_of_measurement: "W"
      device:
        identifiers: "power_strip"
        name: "Power strip"
```

### 使用设备发现的设备配置

使用[设备发现](#device-discovery-payload)时，`device`（`dev`）映射是必需的，并且在发现载荷的根级别设置一次。它适用于载荷中的所有组件，并且不能按组件覆盖。实体组件必须具有 `unique_id`。

[子设备](#child-devices)列在 `child_devices` 中，可以缩写为 `cdevs`。每个子设备都有 `identifiers`、一个可选的 `name`，以及其自己的 `components`（`cmps`），这些组件链接到该子设备。设备的组件列在发现载荷根级别的 `components` 中，当列出了子设备时，该字段是可选的。在发现载荷根级别的 `device` 映射中不允许使用 `child_device` 映射。

- 只有实体组件可以属于子设备，设备触发器和标签不可以。
- 组件 ID 在设备及其子设备之间必须唯一，因为它们标识每个组件。
- 子设备的 `identifiers` 必须唯一，并且必须与设备的 `identifiers` 不同。
- 发现载荷根级别的共享选项（如 `origin` 和 `availability` 选项）也适用于子设备的组件。

在下面的示例中，每个开关都链接到插线板的一个子设备，而功率传感器则链接到插线板本身：

```json
{
  "dev": {
    "ids": "power_strip",
    "name": "Power strip",
    "mf": "Bla electronics"
  },
  "o": {
    "name": "bla2mqtt"
  },
  "cdevs": [
    {
      "ids": "power_strip_outlet_1",
      "name": "Outlet 1",
      "cmps": {
        "outlet_1": {
          "p": "switch",
          "name": "Switch",
          "uniq_id": "power_strip_outlet_1_switch",
          "cmd_t": "power_strip/outlet_1/set"
        }
      }
    },
    {
      "ids": "power_strip_outlet_2",
      "name": "Outlet 2",
      "cmps": {
        "outlet_2": {
          "p": "switch",
          "name": "Switch",
          "uniq_id": "power_strip_outlet_2_switch",
          "cmd_t": "power_strip/outlet_2/set"
        }
      }
    }
  ],
  "cmps": {
    "power": {
      "p": "sensor",
      "name": "Power",
      "uniq_id": "power_strip_power",
      "stat_t": "power_strip/power",
      "dev_cla": "power",
      "unit_of_meas": "W"
    }
  }
}
```

通过将组件移动到具有相同组件 ID 的另一个 `components` 映射，可以在设备与其子设备之间或在子设备之间移动组件。要移除子设备的组件，请仅发送带有其 `platform` 选项的组件，与其他组件的处理方式相同。

### 使用单组件发现的设备配置

使用[单组件发现](#single-component-discovery-payload)时，`device`（`dev`）映射会添加到属于该设备的每个组件的发现载荷中。对于设备触发器，`device` 映射是必需的。设备触发器和标签不需要 `unique_id`。

要将实体链接到[子设备](#child-devices)，请在 `device` 映射中添加一个 `child_device`（`cdev`）映射，方式与在 YAML 中相同。在下面的示例中，开关链接到子设备 `Outlet 1`，它是插线板的一部分。

发现主题：`homeassistant/switch/power_strip_outlet_1/config`

```json
{
  "name": "Switch",
  "uniq_id": "power_strip_outlet_1_switch",
  "cmd_t": "power_strip/outlet_1/set",
  "dev": {
    "ids": "power_strip",
    "name": "Power strip",
    "mf": "Bla electronics",
    "cdev": {
      "ids": "power_strip_outlet_1",
      "name": "Outlet 1"
    }
  },
  "o": {
    "name": "bla2mqtt"
  }
}
```

功率传感器链接到插线板本身，因为其 `device` 映射没有 `child_device` 映射。

发现主题：`homeassistant/sensor/power_strip_power/config`

```json
{
  "name": "Power",
  "uniq_id": "power_strip_power",
  "stat_t": "power_strip/power",
  "dev_cla": "power",
  "unit_of_meas": "W",
  "dev": {
    "ids": "power_strip",
    "name": "Power strip"
  },
  "o": {
    "name": "bla2mqtt"
  }
}
```

`device` 映射中的选项可以缩写，请参阅[设备注册表配置支持的缩写](#supported-abbreviations-in-mqtt-discovery-messages)。

### 使用子条目的设备配置

每个[子条目](#configuration-via-subentries)包含一个 MQTT 设备。设备详细信息在添加或重新配置子条目时在 UI 中设置。子条目不支持子设备。

### 设备配置选项

{% configuration mqtt.device %}
device:
  description: 关于设备的信息，用于将 MQTT 实体、设备触发器或标签关联到[设备注册表](https://contributors.home-assistant.io/core/integrations/device-registry/)。必须设置 `identifiers` 或 `connections` 中的至少一个来标识设备。
  required: false
  type: map
  keys:
    configuration_url:
      description: 用于管理此设备配置的网页链接。可以是 `http://`、`https://` 或内部 `homeassistant://` URL。
      required: false
      type: string
    connections:
      description: '设备与外部世界的连接列表，以元组列表 `[connection_type, connection_identifier]` 的形式表示。例如，网络接口的 MAC 地址：`"connections": [["mac", "02:5b:26:a8:dc:12"]]`。'
      required: false
      type: list
    hw_version:
      description: 设备的硬件版本。
      required: false
      type: string
    identifiers:
      description: 唯一标识设备的 ID 列表。例如，序列号。
      required: false
      type: [string, list]
    manufacturer:
      description: 设备的制造商。
      required: false
      type: string
    model:
      description: 设备的型号。
      required: false
      type: string
    model_id:
      description: 设备的型号标识符。
      required: false
      type: string
    name:
      description: 设备的名称。
      required: false
      type: string
    serial_number:
      description: 设备的序列号。
      required: false
      type: string
    child_device:
      description: 实体所链接设备的[子设备](#child-devices)。需要 `unique_id`。设备触发器和标签不支持。使用设备发现时，子设备改为列在 `child_devices` 中，请参阅[使用设备发现的设备配置](#device-configuration-with-device-discovery)。
      required: false
      type: map
      keys:
        identifiers:
          description: 唯一标识子设备的 ID 列表。
          required: true
          type: [string, list]
        name:
          description: 子设备的名称。
          required: false
          type: string
    suggested_area:
      description: 如果设备尚未属于某个区域，则建议一个区域。
      required: false
      type: string
    sw_version:
      description: 设备的固件版本。
      required: false
      type: string
    via_device:
      description: 在此设备与 Home Assistant 之间路由消息的设备的标识符，例如集线器或网桥。这用于在 Home Assistant 中显示设备拓扑。对于物理设备的一部分，请改用[子设备](#child-devices)。子设备不能用作 `via_device`。
      required: false
      type: string
{% endconfiguration %}

## 实体分组
如果 MQTT 实体代表一组其他实体，可以通过在实体组的 `group` 配置选项中设置成员实体的唯一 ID 列表，使成员实体在 UI 中可见：

{% configuration_basic %}
group:
  description: 成员实体的唯一 ID 列表。如果该实体代表一个组实体，请设置此项。请注意，成员实体必须已经配置好，在组实体加载时它们才会在 UI 中可见。
{% endconfiguration_basic %}

## MQTT 发现

MQTT 设备的发现功能使您只需在 Home Assistant 端进行最少的配置即可使用 MQTT 设备。配置在设备本身以及设备使用的主题上完成。类似于 [HTTP 二进制传感器](/home-assistant/integrations/http/#binary-sensor) 和 [HTTP 传感器](/home-assistant/integrations/http/#sensor)。为防止设备重新连接时出现多个相同的条目，需要一个唯一标识符。设备端需要两个部分：配置主题和设备配置（作为有效载荷）。

MQTT 发现默认启用，执行发现的订阅默认在服务质量（QoS）级别 0 上进行。发现主题的默认前缀为 `homeassistant`。
要禁用发现，或更改发现的 QoS 或前缀，请参阅 [MQTT 选项部分](#configure-mqtt-options)。

{% note %}
支持 MQTT 发现的 MQTT 组件的文档[可在此处找到](/home-assistant/integrations/mqtt/#configuration-via-mqtt-discovery)。
{% endnote %}

### 发现消息

MQTT 发现支持两种类型的发现消息：

- [设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)，允许您在单条发现消息中包含多个组件
- [单组件发现](/home-assistant/integrations/mqtt/#single-component-discovery-payload)，即为每个组件发布单独的发现消息

如果您使用的设备包含多个组件，建议使用 MQTT 设备发现。它可以减少发送的消息数量，并且只需发送一次设备信息。

#### 发现主题

发现主题需要遵循特定的格式：

```text
<discovery_prefix>/<component>/[<node_id>/]<object_id>/config
```

- `<discovery_prefix>`：发现前缀默认为 `homeassistant`，该前缀可以[更改](#discovery-options)。
- `<component>`：受支持的 MQTT 集成之一，例如 `binary_sensor`，在设备发现的情况下则为 `device`。
- `<node_id>`：（*可选*）：提供该主题的节点的 ID，Home Assistant 不使用它，但可用于组织 MQTT 主题结构。节点的 ID 只能由字符类 `[a-zA-Z0-9_-]`（字母数字、下划线和连字符）中的字符组成。
- `<object_id>`：设备的 ID。这允许为每个设备使用单独的主题。设备的 ID 只能由字符类 `[a-zA-Z0-9_-]`（字母数字、下划线和连字符）中的字符组成。

> **注意：** 主题中的 `<object_id>` 不会影响生成的 `entity_id`；如果您需要控制 `entity_id`，请使用 `default_entity_id`。
`<node_id>` 是可选的，客户端可以使用一个通配符主题（如 `<discovery_prefix>/+/<node_id>/+/set`）来订阅自己的（命令）主题。

对于具有 `unique_id` 的实体，最佳实践是将 `<object_id>` 设置为 `unique_id` 并省略 `<node_id>`。

#### 设备发现有效载荷

设备可以发送一个发现有效载荷来公开设备的所有组件。
发现主题中的 `<component>` 部分必须设置为 `device`。

作为替代方案，设备也可以[为每个要设置的组件发送单独的发现有效载荷](/home-assistant/integrations/mqtt/#single-component-discovery-payload)。

JSON 消息根级别的共享选项必须包括：

- `device` 映射（缩写为 `dev`），请参阅 [MQTT 设备配置](#device-configuration-with-device-discovery)
- `origin` 映射（缩写为 `o`）

这些映射是必需的，不能在实体/组件级别被覆盖。

组件列在 `components` 映射中（缩写为 `cmps`）。[子设备](#child-devices)的组件列在 `child_devices` 列表中（缩写为 `cdevs`），请参阅[使用设备发现的设备配置](#device-configuration-with-device-discovery)。两者中至少必须设置一个。

支持的共享选项包括：

- `availability` [选项](/home-assistant/integrations/mqtt/#using-availability-topics)。
- `origin`（必需）[选项](/home-assistant/integrations/mqtt/#adding-information-about-the-origin-of-a-discovery-message)
- `command_topic`
- `state_topic`
- `qos`
- `encoding`

组件特定的选项作为映射放置在 `components` 键（缩写为 `cmps`）下，例如：

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "cmps": {
    "some_unique_component_id1": {
      "p": "sensor",
      "device_class":"temperature",
      "unit_of_measurement":"°C",
      "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
      "unique_id":"temp01ae_t"
    },
    "some_unique_id2": {
      "p": "sensor",
      "device_class":"humidity",
      "unit_of_measurement":"%",
      "value_template":"{% raw %}{{ value_json.humidity}}{% endraw %}",
      "unique_id":"temp01ae_h"
    }
  },
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

{% note %}
要了解每个缩写的含义，请参阅 [MQTT 发现消息中支持的缩写列表](/home-assistant/integrations/mqtt/#supported-abbreviations-in-mqtt-discovery-messages)。
{% endnote %}

`components`（`cmps`）键下的组件 ID（包括子设备的组件 ID）用作发现标识的一部分，并且在有效载荷内必须唯一。每个添加的组件配置都需要一个 `platform`（`p`）配置选项来标识组件平台。基于实体的组件还需要一个 `unique_id`。

要移除组件，请向发现主题发布一个空的（保留的）字符串有效载荷。这将移除设备的所有组件（包括已禁用的实体），并清除已发布的发现有效载荷。如果没有其他引用，它还将移除设备条目。在 Home Assistant 中移除设备也会清除已发布的设备发现有效载荷。

在 Home Assistant 中移除子设备时，只会移除该子设备及其实体，如果父设备没有其他组件或子设备，则父设备也会被移除。已发布的设备发现有效载荷不会被清除，因此当收到新的设备发现有效载荷时，子设备及其组件会被再次添加。为防止这种情况，请从设备发现有效载荷中移除该子设备。

可以发布一个空配置作为更新，以从设备发现中移除单个组件。请注意，仍然需要添加 `platform`（`p`）选项。

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "cmps": {
    "some_unique_component_id1": {
      "p": "sensor",
      "device_class":"temperature",
      "unit_of_measurement":"°C",
      "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
      "unique_id":"temp01ae_t"
    },
    "some_unique_id2": {
      "p": "sensor"
    }
  },
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

这将显式移除湿度传感器及其条目。

移除组件后，您应该发送另一个更新，在配置中省略已移除的组件。这确保 Home Assistant 拥有最新的设备配置。例如：

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "cmps": {
    "some_unique_component_id1": {
      "p": "sensor",
      "device_class":"temperature",
      "unit_of_measurement":"°C",
      "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
      "unique_id":"temp01ae_t"
    }
  },
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

要移除通过设备发现发现的单个组件，请使用其设备发现主题。向其旧的单组件发现主题发布空有效载荷（例如在[迁移到设备发现](#migration-from-single-component-to-device-discovery)之后）不会将其移除。

当通过设备发现发现的实体从 Home Assistant 中移除时，设备发现有效载荷不会被清除，因为那会移除设备的所有组件。当收到仍包含该组件的设备发现有效载荷时，该实体会被再次添加。为防止这种情况，请改为禁用该实体，或如上所述从设备发现有效载荷中移除该组件。

<div class='note warning'>

设备发现有效载荷中的组件配置部分必须设置 `platform`（`p`）选项为 `component` 的名称，并且必须至少有一个组件特定的配置选项。实体组件必须设置 `unique_id` 选项并具有 `device` 上下文。组件 ID 在设备及其子设备之间必须唯一。

</div>

##### 从单组件发现迁移到设备发现

为了实现从单组件发现到设备发现的平滑迁移：

1. 确保所有实体都有 `unique_id` 和 `device` 上下文。
2. 将 `object_id` 移入发现有效载荷中（如果可用），或使用唯一 ID 或组件。
3. 考虑将之前的 `node_id` 用作设备发现主题的新 `object_id`。
4. 确保 `unique_id` 匹配，并且 `device` 上下文具有正确的标识符。
5. 向所有现有的单组件发现主题发送以下有效载荷：`{"migrate_discovery": true }`。这将卸载已发现的项目，但其设置将被保留。
6. 将发现主题切换为设备发现主题，并包含所有组件配置。
7. 使用空有效载荷清理单组件发现消息。这会清除代理处的保留消息，但不会移除已迁移的组件。

在迁移步骤期间，将记录 INFO 消息以告知您迁移的进度。

{% important %}
在应用到生产系统之前，请考虑在非生产环境中测试迁移过程。
{% endimportant %}

#### 使用设备自动化和传感器的发现迁移示例

**步骤 1：原始的单组件发现配置：**

单组件发现主题：`homeassistant/device_automation/0AFFD2/bla1/config`
发现 ID：`0AFFD2 bla1` *（`0AFFD2` 和 `bla1` 均来自发现主题）*
单组件发现有效载荷：

```json
{
  "device": {
    "identifiers": ["0AFFD2"],
    "name": "Test device"
  },
  "o": {
    "name": "foobar"
  },
  "automation_type": "trigger",
  "payload": "short_press",
  "topic": "foobar/triggers/button1",
  "type": "button_short_press",
  "subtype": "button_1"
}
```

单组件发现主题：`homeassistant/sensor/0AFFD2/bla2/config`
发现 ID：`0AFFD2 bla2` *（`0AFFD2` 和 `bla2` 均来自发现主题）*
单组件发现有效载荷：

```json
{
  "device": {
    "identifiers": ["0AFFD2"],
    "name": "Test device"
  },
  "o": {
    "name": "foobar"
  },
  "state_topic": "foobar/sensor/sensor1",
  "unique_id": "bla_sensor001"
}
```

**步骤 2：通过向两个发现主题发布消息来启动迁移：**

当这些单组件发现有效载荷被处理后，我们想要启动向设备发现的迁移，我们需要发布 ...

```json
{"migrate_discovery": true }
```

... 到两个发现主题 ...

- `homeassistant/device_automation/0AFFD2/bla1/config`
- `homeassistant/sensor/0AFFD2/bla2/config`

{% important %}
检查日志以确保此步骤正确执行。
{% endimportant %}

**步骤 3：发布新的设备发现配置：**

设备发现主题：`homeassistant/device/0AFFD2/config`
发现 ID：`0AFFD2 bla` *（`0AFFD2` 来自发现主题，`bla`：发现有效载荷中 `cmps` 下的键）*
设备发现有效载荷：

```json
{
  "device": {
    "identifiers": [
      "0AFFD2"
    ]
  },
  "o": {
    "name": "foobar"
  },
  "cmps": {
    "bla1": {
      "p": "device_automation",
      "automation_type": "trigger",
      "payload": "short_press",
      "topic": "foobar/triggers/button1",
      "type": "button_short_press",
      "subtype": "button_1"
    },
    "bla2": {
      "p": "sensor",
      "state_topic": "foobar/sensor/sensor1",
      "unique_id": "bla_sensor001"
    }
  }
}
```

{% important %}
检查日志以确保迁移成功。
{% endimportant %}

**步骤 4：迁移成功后进行清理：**

在日志显示迁移成功后，可以通过向单组件发现主题发布空有效载荷来安全地清理它们。这不会移除已迁移的组件。
日志应指示发现迁移是否成功。

**可选：回滚迁移：**

要回滚，请发布 ...

```json
{"migrate_discovery": true }
```

到设备发现主题。
之后，重新发布单组件发现有效载荷。
最后，通过发布空有效载荷清理设备发现有效载荷。

每一步都请检查日志。

#### 单组件发现有效载荷

使用单组件发现消息时，发现主题中的 `<component>` 部分必须是受支持的 MQTT 平台之一。

有效载荷中的选项仅用于设置一个特定的组件。如果设备包含多个组件，建议改用[设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)。

MQTT 实体可以共享设备配置，这意味着一个实体可以包含完整的设备配置，而其他实体只需设置共享的 `identifiers` 或 `connections` 即可链接到该设备。建议还包含设备 `name`。请参阅 [MQTT 设备配置](#device-configuration-with-single-component-discovery)。

发现有效载荷示例：

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "device_class":"temperature",
  "unit_of_measurement":"°C",
  "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
  "unique_id":"temp01ae_t",
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

要移除组件，请向发现主题发布一个空字符串。这将移除该组件并清除已发布的发现有效载荷。如果没有其他引用，它还将移除设备条目。

更多示例请[参见](/home-assistant/integrations/mqtt/#discovery-examples-with-component-discovery)。

#### 发现有效载荷

有效载荷必须是序列化的 JSON 字典，并且在添加新设备时，将像检查 {% term "`configuration.yaml`" %} 文件中的条目一样进行检查，不同之处在于允许存在未知的配置键但会被忽略。这意味着缺失的变量将使用集成的默认值填充。所有*必需*的配置变量都必须存在于有效载荷中。允许未知文档键的原因是为了保持一定的向后兼容性，生成 MQTT 发现消息的软件因此可以与较旧的 Home Assistant 版本一起使用，旧版本只会忽略新功能。

发现有效载荷可以设置保留标志发送。在这种情况下，发现消息将存储在 MQTT 代理处，并在 MQTT 集成启动时自动处理。这种方法无需重新发送。不过，更好的方法是让生成 MQTT 发现消息的软件在 MQTT 集成发送[出生消息](#birth-and-last-will-messages)时发送发现有效载荷。

在已接收到有效有效载荷的主题上的后续消息将被视为配置更新，而带有空有效载荷的配置更新将导致之前发现的设备被删除。

可以在有效载荷中定义一个基础主题 `~`，以便在多次使用相同主题基础时节省内存。
在以 `_topic` 结尾的配置变量的值中，如果 `~` 出现在值的开头或结尾，它将被替换为基础主题。

当从内存受限的设备发送发现消息时，发现有效载荷中的配置变量名称可以缩写以节省内存。

建议通过在发现有效载荷中包含 `origin` 选项（缩写为 `o`）来添加有关 MQTT 实体来源的信息。对于设备发现，此信息是必需的。当项目被发现或更新时，来源详细信息将记录在核心事件日志中。添加来源信息有助于故障排除，并提供有关 Home Assistant 设置中 MQTT 消息来源的宝贵上下文。

注意：这些选项也支持缩写，如下表所示。

{% configuration_basic %}
name:
  description: 作为所发现的 MQTT 项目来源的应用程序的名称。（必需）
sw_version:
  description: 提供所发现的 MQTT 项目的应用程序的软件版本。
support_url:
  description: 提供所发现的 MQTT 项目的应用程序的支持 URL。
{% endconfiguration_basic %}

#### MQTT 发现消息中支持的缩写

{% details "Supported abbreviations" %}

```txt
    'act_t':               'action_topic',
    'act_tpl':             'action_template',
    'atype':               'automation_type',
    'aux_cmd_t':           'aux_command_topic',
    'aux_stat_t':          'aux_state_topic',
    'aux_stat_tpl':        'aux_state_template',
    'av_tones':            'available_tones',
    'avty':                'availability',
    'avty_mode':           'availability_mode',
    'avty_t':              'availability_topic',
    'avty_tpl':            'availability_template',
    'away_mode_cmd_t':     'away_mode_command_topic',
    'away_mode_stat_t':    'away_mode_state_topic',
    'away_mode_stat_tpl':  'away_mode_state_template',
    'b_tpl':               'blue_template',
    'bri_cmd_t':           'brightness_command_topic',
    'bri_cmd_tpl':         'brightness_command_template',
    'bri_scl':             'brightness_scale',
    'bri_stat_t':          'brightness_state_topic',
    'bri_tpl':             'brightness_template',
    'bri_val_tpl':         'brightness_value_template',
    'cdevs':               'child_devices',
    'clsd_tilt_pos':       'closed_tilt_positions',
    'clr_temp_cmd_tpl':    'color_temp_command_template',
    'clr_temp_cmd_t':      'color_temp_command_topic',
    'clr_temp_k':           'color_temp_kelvin',
    'clr_temp_stat_t':     'color_temp_state_topic',
    'clr_temp_tpl':        'color_temp_template',
    'clr_temp_val_tpl':    'color_temp_value_template',
    'clrm_stat_t':         'color_mode_state_topic',
    'clrm_val_tpl':        'color_mode_value_template',
    'cmd_off_tpl':         'command_off_template',
    'cmd_on_tpl':          'command_on_template',
    'cmd_t':               'command_topic',
    'cmd_tpl':             'command_template',
    'cmps':                'components',
    'cod_arm_req':         'code_arm_required',
    'cod_dis_req':         'code_disarm_required',
    'cod_trig_req':        'code_trigger_required',
    'cont_type':           'content_type',
    'curr_temp_t':         'current_temperature_topic',
    'curr_temp_tpl':       'current_temperature_template',
    'def_ent_id':          'default_entity_id',
    'dev':                 'device',
    'dev_cla':             'device_class',
    'dir_cmd_t':           'direction_command_topic',
    'dir_cmd_tpl':         'direction_command_template',
    'dir_stat_t':          'direction_state_topic',
    'dir_val_tpl':         'direction_value_template',
    'dsp_prc':             'display_precision',
    'e':                   'encoding',
    'en':                  'enabled_by_default',
    'ent_cat':             'entity_category',
    'ent_pic':             'entity_picture',
    'evt_typ':             'event_types',
    'exp_aft':             'expire_after',
    'fanspd_lst':          'fan_speed_list',
    'flsh':                'flash',
    'flsh_tlng':           'flash_time_long',
    'flsh_tsht':           'flash_time_short',
    'fx_cmd_t':            'effect_command_topic',
    'fx_cmd_tpl':          'effect_command_template',
    'fx_list':             'effect_list',
    'fx_stat_t':           'effect_state_topic',
    'fx_tpl':              'effect_template',
    'fx_val_tpl':          'effect_value_template',
    'fan_mode_cmd_t':      'fan_mode_command_topic',
    'fan_mode_cmd_tpl':    'fan_mode_command_template',
    'fan_mode_stat_t':     'fan_mode_state_topic',
    'fan_mode_stat_tpl':   'fan_mode_state_template',
    'frc_upd':             'force_update',
    'g_tpl':               'green_template',
    'grp':                 'group',
    'hs_cmd_t':            'hs_command_topic',
    'hs_cmd_tpl':          'hs_command_template',
    'hs_stat_t':           'hs_state_topic',
    'hs_val_tpl':          'hs_value_template',
    'ic':                  'icon',
    'img_e':               'image_encoding',
    'img_t':               'image_topic',
    'init':                'initial',
    'hum_cmd_t':           'target_humidity_command_topic',
    'hum_cmd_tpl':         'target_humidity_command_template',
    'hum_stat_t':          'target_humidity_state_topic',
    'hum_state_tpl':       'target_humidity_state_template',
    'json_attr':           'json_attributes',
    'json_attr_t':         'json_attributes_topic',
    'json_attr_tpl':       'json_attributes_template',
    'l_ver_t':             'latest_version_topic',
    'l_ver_tpl':           'latest_version_template',
    'lrst_t':              'last_reset_topic',
    'lrst_val_tpl':        'last_reset_value_template',
    'max':                 'max',
    'max_hum':             'max_humidity',
    'max_k':               'max_kelvin',
    'max_mirs':            'max_mireds',
    'max_temp':            'max_temp',
    'migr_discvry':        'migrate_discovery',
    'min':                 'min',
    'min_hum':             'min_humidity',
    'min_k':               'min_kelvin',
    'min_mirs':            'min_mireds',
    'min_temp':            'min_temp',
    'mode':                'mode',
    'mode_cmd_t':          'mode_command_topic',
    'mode_cmd_tpl':        'mode_command_template',
    'mode_stat_t':         'mode_state_topic',
    'mode_stat_tpl':       'mode_state_template',
    'modes':               'modes',
    'msg_exp_int':         'message_expiry_interval',
    'name':                'name',
    'o':                   'origin',
    'off_dly':             'off_delay',
    'on_cmd_type':         'on_command_type',
    'open_tilt_pos':       'open_tilt_position',
    'ops':                 'options',
    'opt':                 'optimistic',
    'osc_cmd_t':           'oscillation_command_topic',
    'osc_cmd_tpl':         'oscillation_command_template',
    'osc_stat_t':          'oscillation_state_topic',
    'osc_val_tpl':         'oscillation_value_template',
    'p':                   'platform',
    'pct_cmd_t':           'percentage_command_topic',
    'pct_cmd_tpl':         'percentage_command_template',
    'pct_stat_t':          'percentage_state_topic',
    'pct_val_tpl':         'percentage_value_template',
    'pl':                  'payload',
    'pl_arm_away':         'payload_arm_away',
    'pl_arm_custom_b':     'payload_arm_custom_bypass',
    'pl_arm_home':         'payload_arm_home',
    'pl_arm_nite':         'payload_arm_night',
    'pl_arm_vacation':     'payload_arm_vacation',
    'pl_avail':            'payload_available',
    'pl_cln_sp':           'payload_clean_spot',
    'pl_cls':              'payload_close',
    'pl_dir_fwd':          'payload_direction_forward',
    'pl_dir_rev':          'payload_direction_reverse',
    'pl_disarm':           'payload_disarm',
    'pl_home':             'payload_home',
    'pl_inst':             'payload_install',
    'pl_loc':              'payload_locate',
    'pl_lock':             'payload_lock',
    'pl_not_avail':        'payload_not_available',
    'pl_not_home':         'payload_not_home',
    'pl_off':              'payload_off',
    'pl_on':               'payload_on',
    'pl_open':             'payload_open',
    'pl_osc_off':          'payload_oscillation_off',
    'pl_osc_on':           'payload_oscillation_on',
    'pl_paus':             'payload_pause',
    'pl_prs':              'payload_press',
    'pl_ret':              'payload_return_to_base',
    'pl_rst':              'payload_reset',
    'pl_rst_hum':          'payload_reset_humidity',
    'pl_rst_mode':         'payload_reset_mode',
    'pl_rst_pct':          'payload_reset_percentage',
    'pl_rst_pr_mode':      'payload_reset_preset_mode',
    'pl_stop':             'payload_stop',
    'pl_stop_tilt':        'payload_stop_tilt',
    'pl_stpa':             'payload_start_pause',
    'pl_strt':             'payload_start',
    'pl_toff':             'payload_turn_off',
    'pl_ton':              'payload_turn_on',
    'pl_trig':             'payload_trigger',
    'pl_unlk':             'payload_unlock',
    'pos':                 'reports_position',
    'pos_clsd':            'position_closed',
    'pos_open':            'position_open',
    'pr_mode_cmd_t':       'preset_mode_command_topic',
    'pr_mode_cmd_tpl':     'preset_mode_command_template',
    'pr_mode_stat_t':      'preset_mode_state_topic',
    'pr_mode_val_tpl':     'preset_mode_value_template',
    'pr_modes':            'preset_modes',
    'ptrn':                'pattern',
    'r_tpl':               'red_template',
    'rel_s':               'release_summary',
    'rel_u':               'release_url',
    'ret':                 'retain',
    'rgb_cmd_t':           'rgb_command_topic',
    'rgb_cmd_tpl':         'rgb_command_template',
    'rgb_stat_t':          'rgb_state_topic',
    'rgb_val_tpl':         'rgb_value_template',
    'rgbw_cmd_t':          'rgbw_command_topic',
    'rgbw_cmd_tpl':        'rgbw_command_template',
    'rgbw_stat_t':         'rgbw_state_topic',
    'rgbw_val_tpl':        'rgbw_value_template',
    'rgbww_cmd_t':         'rgbww_command_topic',
    'rgbww_cmd_tpl':       'rgbww_command_template',
    'rgbww_stat_t':        'rgbww_state_topic',
    'rgbww_val_tpl':       'rgbww_value_template',
    'send_cmd_t':          'send_command_topic',
    'send_if_off':         'send_if_off',
    'set_fan_spd_t':       'set_fan_speed_topic',
    'set_pos_t':           'set_position_topic',
    'set_pos_tpl':         'set_position_template',
    'pos_t':               'position_topic',
    'pos_tpl':             'position_template',
    'spd_rng_min':         'speed_range_min',
    'spd_rng_max':         'speed_range_max',
    'src_type':            'source_type',
    'stat_cla':            'state_class',
    'stat_closing':        'state_closing',
    'stat_clsd':           'state_closed',
    'stat_jam':            'state_jammed',
    'stat_locked':         'state_locked',
    'stat_locking':        'state_locking',
    'stat_off':            'state_off',
    'stat_on':             'state_on',
    'stat_open':           'state_open',
    'stat_opening':        'state_opening',
    'stat_stopped':        'state_stopped',
    'stat_unlocked':       'state_unlocked',
    'stat_unlocking':      'state_unlocking',
    'stat_t':              'state_topic',
    'stat_tpl':            'state_template',
    'stat_val_tpl':        'state_value_template',
    'step':                'step',
    'stop_cmd_t':          'stop_command_topic',
    'stop_cmd_tpl':        'stop_command_template',
    'stype':               'subtype',
    'sug_dsp_prc':         'suggested_display_precision',
    'sup_clrm':            'supported_color_modes',
    'sup_dur':             'support_duration',
    'sup_vol':             'support_volume_set',
    'sup_feat':            'supported_features',
    'swing_mode_cmd_t':    'swing_mode_command_topic',
    'swing_mode_cmd_tpl':  'swing_mode_command_template',
    'swing_mode_stat_t':   'swing_mode_state_topic',
    'swing_mode_stat_tpl': 'swing_mode_state_template',
    't':                   'topic',
    'temp_cmd_t':          'temperature_command_topic',
    'temp_cmd_tpl':        'temperature_command_template',
    'temp_hi_cmd_t':       'temperature_high_command_topic',
    'temp_hi_cmd_tpl':     'temperature_high_command_template',
    'temp_hi_stat_t':      'temperature_high_state_topic',
    'temp_hi_stat_tpl':    'temperature_high_state_template',
    'temp_lo_cmd_t':       'temperature_low_command_topic',
    'temp_lo_cmd_tpl':     'temperature_low_command_template',
    'temp_lo_stat_t':      'temperature_low_state_topic',
    'temp_lo_stat_tpl':    'temperature_low_state_template',
    'temp_stat_t':         'temperature_state_topic',
    'temp_stat_tpl':       'temperature_state_template',
    'temp_unit':           'temperature_unit',
    'tilt_cmd_t':          'tilt_command_topic',
    'tilt_cmd_tpl':        'tilt_command_template',
    'tilt_end_ang':        'tilt_end_angle',
    'tilt_max':            'tilt_max',
    'tilt_min':            'tilt_min',
    'tilt_opt':            'tilt_optimistic',
    'tilt_status_t':       'tilt_status_topic',
    'tilt_status_tpl':     'tilt_status_template',
    'tilt_strt_ang':       'tilt_start_angle',
    'tit':                 'title',
    'trns':                'transition',
    'tz':                  'timezone',
    'uniq_id':             'unique_id',
    'unit_of_meas':        'unit_of_measurement',
    'url_t':               'url_topic',
    'url_tpl':             'url_template',
    'val_tpl':             'value_template',
    'vis':                 'visible_by_default',
    'whit_cmd_t':          'white_command_topic',
    'whit_scl':            'white_scale',
    'xy_cmd_t':            'xy_command_topic',
    'xy_cmd_tpl':          'xy_command_template',
    'xy_stat_t':           'xy_state_topic',
    'xy_val_tpl':          'xy_value_template',
```

{% enddetails %}
{% details "Supported abbreviations for device registry configuration" %}

```txt
    'cu':                  'configuration_url',
    'cns':                 'connections',
    'ids':                 'identifiers',
    'name':                'name',
    'mf':                  'manufacturer',
    'mdl':                 'model',
    'mdl_id':              'model_id',
    'hw':                  'hw_version',
    'sw':                  'sw_version',
    'sa':                  'suggested_area',
    'sn':                  'serial_number',
    'cdev':                'child_device',
```

{% enddetails %}

{% details "Supported abbreviations for origin info" %}

```txt
    'name':                'name',
    'sw':                  'sw_version',
    'url':                 'support_url',
```

{% enddetails %}

### 发现消息和可用性
当设置了 MQTT 发现，并且设备或服务发送了发现消息时，MQTT 实体、标签或设备自动化会在收到消息后立即被设置。当 Home Assistant 正在重启时，具有唯一 ID 的已发现 MQTT 条目在收到新的发现消息之前将不可用。没有唯一 ID 的 MQTT 条目在启动时不会被添加。因此，使用 MQTT 发现的设备或服务必须确保在 **MQTT** 集成（重新）启动后提供配置消息。有两种常用方法可以确保已发现的条目在启动时被设置：

1. 使用 Birth 和 Will 消息来触发设置
2. 使用保留消息

最后，发布您的设备或服务的可用性状态是一种最佳实践。

#### 使用 Birth 和 Will 消息来触发发现

当 **MQTT** 集成启动时，默认会在 `homeassistant/status` 发布一条 birth 消息。连接到共享 `mqtt` 代理的设备或服务可以订阅此主题，并使用 `online` 消息来触发发现消息。另请参阅 [birth 和 last will 消息](/home-assistant/integrations/mqtt/#birth-and-last-will-messages) 部分。在配置发布之后，状态主题将需要更新，因此需要重新发布。

#### 使用保留的配置消息

对于设备或服务，另一种方法是发布带有 `retain` 标志的发现消息。这将确保当 **MQTT** 集成连接到代理时，发现消息会被重放。在配置发布之后，状态主题将需要更新。

#### 使用保留的状态消息

在配置被处理之后，状态更新也需要重新发布。这也可以通过发布“保留”消息来完成。一旦收到配置（或从保留消息中重放），设置过程将订阅所有状态主题。如果某个状态主题上有保留消息可用，该消息将被重放，以便恢复该主题的状态。

{% warning %}
使用保留消息的一个缺点是这些消息会保留在代理上，即使设备或服务停止工作也是如此。即使系统或代理重启之后，它们仍会被保留。保留消息可能会产生不断重新出现的幽灵实体。
<br><br>
尤其是当您有很多实体时，（不需要的）发现消息可能会导致过高的系统负载。因此，请谨慎使用发现消息。
{% endwarning %}

#### 使用消息过期间隔（Message Expiry Interval）选项

为防止“保留”消息被永久保存，发布者可以设置消息过期间隔选项。这将告诉代理在有限的时间内保留消息。Home Assistant 可以通过 `message_expiry_interval` 配置选项为 MQTT 设备设置消息过期间隔。这将为发布用于控制设备的命令负载设置消息过期间隔。

### 使用可用性主题

设备或服务可以通过发布 Birth 消息并在代理上设置 Will 消息来宣告其可用性。当设备或服务与代理失去连接时，代理将发布 Will 消息。这使 **MQTT** 集成能够将实体标记为不可用。

平台特定的可用性设置仅适用于 `mqtt` 实体平台。

{% details "Platform specific availability settings" %}

{% configuration %}
availability:
  description: 订阅用于接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的负载。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的负载。
      required: false
      type: string
      default: offline
    topic:
      description: 订阅用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 订阅用于接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
payload_available:
  description: 表示可用状态的负载。
  required: false
  type: string
  default: online
payload_not_available:
  description: 表示不可用状态的负载。
  required: false
  type: string
  default: offline
{% endconfiguration %}

{% enddetails %}

### 使用组件发现的发现示例

#### 运动检测（二进制传感器）

一个可以用[二进制传感器](/home-assistant/integrations/binary_sensor.mqtt/)表示的花园运动检测设备，会将其配置作为 JSON 负载发送到配置主题。在向 `config` 发送第一条消息之后，发送到状态主题的 MQTT 消息将更新 Home Assistant 中的状态。

- 配置主题：`homeassistant/binary_sensor/garden/config`
- 状态主题：`homeassistant/binary_sensor/garden/state`
- 带有派生设备名称的配置负载：

```json
{
   "name":null,
   "device_class":"motion",
   "state_topic":"homeassistant/binary_sensor/garden/state",
   "unique_id":"motion01ad",
   "device":{
      "identifiers":[
         "01ad"
      ],
      "name":"Garden"
   }
}
```

- Retain：添加了 -r 开关以在代理中保留配置主题。如果没有这个，Home Assistant 重启后传感器将不可用。

添加一个 `unique_id` 以允许对实体进行更改，以及一个 `device` 映射以便将设备的所有传感器分组在一起，这也是一个好主意。如果我们想为实体继承设备名称，可以将 "name" 设置为 `null`。如果我们设置了实体名称，`friendly_name` 将是设备名称和实体名称的组合。如果省略 `name` 并且设置了 `device_class`，则实体名称部分将从 `device_class` 派生。

- 未设置名称且使用派生的 `device_class` 名称的配置负载示例：

```json
{
   "name":null,
   "device_class":"motion",
   "state_topic":"homeassistant/binary_sensor/garden/state",
   "unique_id":"motion01ad",
   "device":{
      "identifiers":[
         "01ad"
      ],
      "name":"Garden"
   }
}
```

如果未设置名称，MQTT 将设置一个默认名称（[请参阅 MQTT 平台文档](#mqtt-discovery)）。

要手动创建一个新传感器并将名称设置为 `null` 以派生设备名称 "Garden"：

```bash
mosquitto_pub -r -h 127.0.0.1 -p 1883 -t "homeassistant/binary_sensor/garden/config" -m '{"name": null, "device_class": "motion", "state_topic": "homeassistant/binary_sensor/garden/state", "unique_id": "motion01ad", "device": {"identifiers": ["01ad"], "name": "Garden" }}'
```

更新状态：

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "homeassistant/binary_sensor/garden/state" -m ON
```

通过发送空消息删除传感器。

 ```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "homeassistant/binary_sensor/garden/config" -m ''
```

For more details, refer to the [MQTT testing section](/home-assistant/integrations/mqtt/#testing-your-setup).

#### Sensors

Setting up a sensor with multiple measurement values requires multiple consecutive configuration topic submissions.

- Configuration topic no1: `homeassistant/sensor/sensorBedroomT/config`
- Configuration payload no1:

```json
{
   "device_class":"temperature",
   "state_topic":"homeassistant/sensor/sensorBedroom/state",
   "unit_of_measurement":"°C",
   "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
   "unique_id":"temp01ae",
   "device":{
      "identifiers":[
          "bedroom01ae"
      ],
      "name":"Bedroom",
      "manufacturer": "Example sensors Ltd.",
      "model": "Example Sensor",
      "model_id": "K9",
      "serial_number": "12AE3010545",
      "hw_version": "1.01a",
      "sw_version": "2024.1.0",
      "configuration_url": "https://example.com/sensor_portal/config"
   }
}

```

- Configuration topic no2: `homeassistant/sensor/sensorBedroomH/config`
- Configuration payload no2:

```json
{
   "device_class":"humidity",
   "state_topic":"homeassistant/sensor/sensorBedroom/state",
   "unit_of_measurement":"%",
   "value_template":"{% raw %}{{ value_json.humidity}}{% endraw %}",
   "unique_id":"hum01ae",
   "device":{
      "identifiers":[
         "bedroom01ae"
      ]
   }
}
```

The [`identifiers` or `connections`](#mqtt-device-configuration) device option allows you to set up multiple entities that share the same device.

{% note %}
If a device configuration is shared, then it is not needed to add all device details to the other entity configs. It is enough to add shared identifiers or connections to the device mapping for the other entity config payloads.
{% endnote %}

A common state payload that can be parsed with the `value_template` in the sensor configs:

```json
{
   "temperature":23.20,
   "humidity":43.70
}
```

#### Entities with command topics

Setting up a light or switch is similar but requires a `command_topic` as mentioned in the [MQTT switch documentation](/home-assistant/integrations/switch.mqtt/).

- Configuration topic: `homeassistant/switch/irrigation/config`
- State topic: `homeassistant/switch/irrigation/state`
- Command topic: `homeassistant/switch/irrigation/set`
- Payload:

```json
{
   "name":"Irrigation",
   "command_topic":"homeassistant/switch/irrigation/set",
   "state_topic":"homeassistant/switch/irrigation/state",
   "unique_id":"irr01ad",
   "device":{
      "identifiers":[
         "garden01ad"
      ],
      "name":"Garden"
   }
}
```

- Retain: The -r switch is added to retain the configuration topic in the broker. Without this, the sensor will not be available after Home Assistant restarts.

```bash
mosquitto_pub -r -h 127.0.0.1 -p 1883 -t "homeassistant/switch/irrigation/config" \
  -m '{"name": "Irrigation", "command_topic": "homeassistant/switch/irrigation/set", "state_topic": "homeassistant/switch/irrigation/state", "unique_id": "irr01ad", "device": {"identifiers": ["garden01ad"], "name": "Garden" }}'
```

Set the state:

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "homeassistant/switch/irrigation/set" -m ON
```

#### Using abbreviations and base topic

Setting up a switch using topic prefix and abbreviated configuration variable names to reduce payload length.

- Configuration topic: `homeassistant/switch/irrigation/config`
- Command topic: `homeassistant/switch/irrigation/set`
- State topic: `homeassistant/switch/irrigation/state`
- Configuration payload:

```json
{
   "~":"homeassistant/switch/irrigation",
   "name":"garden",
   "cmd_t":"~/set",
   "stat_t":"~/state"
}
```

{% note %}
To see what each abbreviation stands for, refer to the [list of supported abbreviations in MQTT discovery messages](/home-assistant/integrations/mqtt/#supported-abbreviations-in-mqtt-discovery-messages).
{% endnote %}

#### Another example using abbreviations topic name and base topic

Setting up a [light that takes JSON payloads](/home-assistant/integrations/light.mqtt/#json-schema), with abbreviated configuration variable names:

- Configuration topic: `homeassistant/light/kitchen/config`
- Command topic: `homeassistant/light/kitchen/set`
- State topic: `homeassistant/light/kitchen/state`
- Example state payload: `{"state": "ON", "brightness": 255}`
- Configuration payload:

  ```json
  {
    "~": "homeassistant/light/kitchen",
    "name": "Kitchen",
    "uniq_id": "kitchen_light",
    "cmd_t": "~/set",
    "stat_t": "~/state",
    "schema": "json",
    "brightness": true
  }
  ```

#### Example with using abbreviated Device and Origin info in discovery messages

  ```json
  {
    "~": "homeassistant/light/kitchen",
    "name": null,
    "uniq_id": "kitchen_light",
    "cmd_t": "~/set",
    "stat_t": "~/state",
    "schema": "json",
    "dev": {
      "ids": "ea334450945afc",
      "name": "Kitchen",
      "mf": "Bla electronics",
      "mdl": "xya",
      "mdl_id": "ABC123",
      "sw": "1.0",
      "sn": "ea334450945afc",
      "hw": "1.0rev2"
    },
    "o": {
      "name":"bla2mqtt",
      "sw": "2.1",
      "url": "https://bla2mqtt.example.com/support"
    }
  }
  ```

### Support by third-party tools

The following software has built-in support for MQTT discovery:

- [anpr2mqtt](https://anpr2mqtt.rhizomatics.org.uk)
- [ArduinoHA](https://github.com/dawidchyrzynski/arduino-home-assistant)
- [Arilux AL-LC0X LED controllers](https://github.com/smrtnt/Arilux_AL-LC0X)
- [ble2mqtt](https://github.com/devbis/ble2mqtt)
- [diematic_server](https://github.com/IgnacioHR/diematic_server)
- [digitalstrom-mqtt](https://github.com/gaetancollaud/digitalstrom-mqtt)
- [ebusd](https://github.com/john30/ebusd)
- [ecowitt2mqtt](https://github.com/bachya/ecowitt2mqtt)
- [EMS-ESP32 (and EMS-ESP)](https://github.com/emsesp/EMS-ESP32)
- [ESPHome](https://esphome.io)
- [ESPurna](https://github.com/xoseperez/espurna)
- [go-iotdevice](https://github.com/koestler/go-iotdevice)
- [HASS.Agent](https://github.com/LAB02-Research/HASS.Agent)
- [IOTLink](https://iotlink.gitlab.io) (starting with 2.0.0)
- [MiFlora MQTT Daemon](https://github.com/ThomDietrich/miflora-mqtt-daemon)
- [MyElectricalData](https://github.com/MyElectricalData/myelectricaldata_import#english)
- [MqDockerUp](https://github.com/MichelFR/MqDockerUp)
- [Nuki Hub](https://github.com/technyon/nuki_hub)
- [Nuki Smart Lock 3.0 Pro](https://support.nuki.io/hc/articles/12947926779409-MQTT-support), [more info](https://developer.nuki.io/t/mqtt-api-specification-v1-3/17626)
- [OpenMQTTGateway](https://github.com/1technophile/OpenMQTTGateway)
- [OTGateway](https://github.com/Laxilef/OTGateway)
- [rethink](https://github.com/anszom/rethink)
- [room-assistant](https://github.com/mKeRix/room-assistant) (starting with 1.1.0)
- [SmartHome](https://github.com/roncoa/SmartHome)
- [SpeedTest-CLI MQTT](https://github.com/adorobis/speedtest-CLI2mqtt)
- [SwitchBot-MQTT-BLE-ESP32](https://github.com/devWaves/SwitchBot-MQTT-BLE-ESP32)
- [Tasmota](https://github.com/arendst/Tasmota) (starting with 5.11.1e, development halted)
- [TeddyCloud](https://github.com/toniebox-reverse-engineering/teddycloud)
- [Teleinfo MQTT](https://fmartinou.github.io/teleinfo2mqtt) (starting with 3.0.0)
- [Tydom2MQTT](https://tydom2mqtt.github.io/tydom2mqtt/)
- [Updates2MQTT](https://updates2mqtt.rhizomatics.org.uk)
- [What's up Docker?](https://getwud.app/) (starting with 3.5.0)
- [WyzeSense2MQTT](https://github.com/raetha/wyzesense2mqtt)
- [Xiaomi DaFang Hacks](https://github.com/EliasKotlyar/Xiaomi-Dafang-Hacks)
- [Zehnder Comfoair RS232 MQTT](https://github.com/adorobis/hacomfoairmqtt)
- [Zigbee2MQTT](https://github.com/koenkk/zigbee2mqtt)

The following software also supports consuming MQTT discovery information that is intended for Home Assistant.
Compatibility and features will vary, and not all devices may work.

- [Domoticz](https://wiki.domoticz.com/MQTT#Add_hardware_.22MQTT_Auto_Discovery_Client_Gateway.22)
- [openHAB](https://www.openhab.org/addons/bindings/mqtt.homeassistant/)

## Manual configured MQTT items

Support to allow [adding manual items as a subentry via a config flow](#configuration), is work in progress. Not all entity platforms are supported yet.

For most integrations, it is also possible to manually set up MQTT items in {% term "`configuration.yaml`" %}. Read more [about configuration in YAML](/home-assistant/docs/configuration/yaml).

MQTT supports two styles for configuring items in YAML. All configuration items are placed directly under the `mqtt` integration key. Note that you cannot mix these styles. Use the *YAML configuration listed per item* style when in doubt.

### YAML configuration listed per item

This method expects all items to be in a YAML list. Each item has a `{domain}` key and the item config is placed directly under the domain key. This method is considered as best practice. In all the examples we use this format.

```yaml
mqtt:
  - {domain}:
      name: ""
      ...
  - {domain}:
      name: ""
      ...
```

### YAML configuration keyed and bundled by `{domain}`

All items are grouped per `{domain}` and where all configs are listed.

```yaml
mqtt:
  {domain}:
    - name: ""
      ...
    - name: ""
      ...
```

If you have many manually configured items, you might want to consider [splitting up the configuration](/home-assistant/docs/configuration/splitting_configuration/).

{% note %}
Documentation on the MQTT components that support YAML [can be found here](/home-assistant/integrations/mqtt/#configuration-via-yaml).
{% endnote %}

## Entity state updates

Entities receive state updates via MQTT subscriptions. The payloads received on the state topics are processed to determine whether there is a significant change. If a change is detected, the entity will be updated.

Note that MQTT device payloads often contain information for updating multiple entities that subscribe to the same topics. For example, a light status update might include information about link quality. This data can update a link quality sensor but is not used to update the light itself. MQTT filters out entity state updates when there are no changes.

### The last reported state attribute

Because MQTT state updates are often repeated frequently, even when no actual changes exist, it is up to the MQTT subscriber to determine whether a status update was received. If the latest update is missed, it might take some time before the next one arrives. If a retained payload exists at the broker, that value will be replayed first, but it will be an update of a previous last state.

MQTT devices often continuously generate numerous state updates. MQTT does not update `last_reported` to avoid impacting system stability unless `force_update` is set. Alternatively, an MQTT sensor can be created to measure the last update.

{% include integrations/triggers.md %}

## Using Templates

The MQTT integration supports templating. Read more [about using templates with the MQTT integration](/home-assistant/docs/templating/where-to-use/#mqtt).

### Examples

#### REST API

Using the [REST API](https://contributors.home-assistant.io/core/internals/rest-api/) to send a message to a given topic.

```bash
$ curl -X POST \
    -H "Authorization: Bearer ABCDEFGH" \
    -H "Content-Type: application/json" \
    -d '{"payload": "Test message from HA", "topic": "home/notification"}' \
    http://IP_ADDRESS:8123/api/services/mqtt/publish
```

#### Automations

Use as [`script`](/home-assistant/integrations/script/) in automations.

```yaml
automation:
  alias: "Send me a message when I get home"
  triggers:
    - trigger: state
      entity_id: device_tracker.me
      to: "home"
  actions:
    - action: script.notify_mqtt
      data:
        target: "me"
        message: "I'm home"

script:
  notify_mqtt:
    sequence:
      - action: mqtt.publish
        data:
          payload: "{{ message }}"
          topic: "home/{{ target }}"
          retain: true
```

{% include integrations/actions.md %}

## Logging

The [logger](/home-assistant/integrations/logger/) integration allows the logging of received MQTT messages.

```yaml
# Example configuration.yaml entry
logger:
  default: warning
  logs:
    homeassistant.components.mqtt: debug
```

## 事件 `event_mqtt_reloaded`

当手动配置的 MQTT 实体被重新加载、实体因此可能已发生更改时，将触发事件 `event_mqtt_reloaded`。

此事件没有其他附加数据。

## 移除集成

{% include integrations/remove_device_service_steps.md %}

注意：此操作不会移除 [MQTT 代理](#setting-up-a-broker) 或其数据。如果您想完全移除 MQTT：

1. 检查您的 {% term "`configuration.yaml`" %} 和其他 YAML 文件中与 MQTT 相关的配置并将其移除
2. 检查您的自动化和脚本中是否存在任何 MQTT 依赖项
3. 在进行这些更改之前，请考虑备份您的配置
