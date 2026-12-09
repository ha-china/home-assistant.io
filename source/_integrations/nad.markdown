---
description: 将 NAD 功放接收机集成到 Home Assistant 的说明。
ha_release: 0.36
ha_domain: nad
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**NAD** {% term integration %} 集成允许您通过 RS232、TCP 和 Telnet 从 Home Assistant 控制 [NAD 功放接收机](https://nadelectronics.com/)。

RS232 接口仅在 NAD T748v2 上测试过，但应该也适用于其他 NAD 功放接收机。
Telnet 接口已在 NAD T787 和 NAD C658 上测试过。

## 配置

要将 NAD 功放接收机添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry for RS232 configuration
media_player:
  - platform: nad
    serial_port: /dev/ttyUSB0
```

```yaml
# Example configuration.yaml entry for Telnet configuration
media_player:
  - platform: nad
    type: Telnet
    host: "IP_ADDRESS"
```

```yaml
# Example configuration.yaml entry for TCP configuration
media_player:
  - platform: nad
    type: TCP
    host: "IP_ADDRESS"
```

{% configuration %}
type:
  description: 通信类型。有效类型为 `RS232`、`Telnet` 或 `TCP`
  required: false
  default: RS232
  type: string
serial_port:
  description: 串口。（仅适用于 `RS232` 类型）
  required: false
  default: /dev/ttyUSB0
  type: string
host:
  description: 功放的 IP 地址。（适用于 `TCP` 和 `Telnet` 类型）
  required: false
  type: string
port:
  description: 设备的端口号。（仅适用于 `Telnet` 类型）
  required: false
  default: 53
  type: integer
name:
  description: 设备名称。
  required: false
  default: NAD Receiver
  type: string
min_volume:
  description: 滑块使用的最小音量（dB）。
  required: false
  default: -92
  type: integer
max_volume:
  description: 滑块使用的最大音量（dB）。
  required: false
  default: -20
  type: integer
sources:
  description: "将功放接收机的音源标识符映射为在 Home Assistant 中显示的名称。标识符可以是 `1` 到 `12` 之间的整数，也可以是您的功放接收机报告的文本，例如 `OPT 1`、`OPT 2` 或 `COAX 1`。文本标识符不能只包含数字，也不能以空格开头或结尾。适用于 `RS232` 和 `Telnet` 连接。"
  required: false
  type: map
volume_step:
  description: 按下音量增大/减小时希望增加的音量（dB）。（仅适用于 `TCP` 类型）
  required: false
  default: 4
  type: integer
{% endconfiguration %}

`min_volume` 和 `max_volume` 选项用于防止您在滑块上误操作，以免音量从 -92dB 直接跳到 +20dB 而损坏扬声器。您仍然可以使用加号和减号按钮强制设置高于或低于所设值的音量。

{% important %}
在 Linux 上，运行 Home Assistant 的用户需要 `dialout` 权限才能访问串口。
可以通过执行 `sudo usermod -a -G dialout <username>` 将该权限添加给用户。
请注意，该用户可能需要注销并重新登录才能激活这些权限。
{% endimportant %}

完整配置示例：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: nad
    serial_port: /dev/ttyUSB0
    name: "NAD Receiver"
    min_volume: -60
    max_volume: -20
    sources:
      1: "Kodi"
      2: "TV"
```

### 命名音源

如果您的 NAD 功放接收机使用命名音源而不是数字标识符，请使用您的功放接收机所要求的确切拼写、大小写和空格：

```yaml
# Example configuration.yaml entry for named sources
media_player:
  - platform: nad
    serial_port: /dev/ttyUSB0
    name: "NAD C390DD"
    sources:
      "OPT 1": "Kodi"
      "OPT 2": "TV"
      "COAX 1": "Nintendo"
```

数字音源标识符必须是不带引号的 YAML 整数，例如 `2`，而不是像 `"2"` 这样的字符串。如果使用带引号的数字，Home Assistant 会拒绝并报错 "use an integer YAML key for numeric sources"。

### 查找您的音源标识符

对于 RS232 和 Telnet 连接，您可以使用调试日志来查找功放接收机报告的音源标识符。请先使用您的连接设置配置 NAD 集成。在查找标识符期间可以省略 `sources`。

1. 在您的 `configuration.yaml` 文件中添加以下内容。如果已有 `logger:` 部分，请将这些条目合并到其 `logs:` 映射中，而不是再添加一个 `logger:` 部分。保留您其他的日志设置。

   ```yaml
   logger:
     logs:
       homeassistant.components.nad: debug
       nad_receiver: debug
   ```

2. [重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用日志设置。
3. 打开您的功放接收机。前往 {% my logs title="**Settings** > **System** > **Logs**" %} 并选择 **Home Assistant Core**。启用 **Show raw logs** 以查看完整的日志输出。
4. 使用功放接收机的遥控器或前面板切换输入源。等待 Home Assistant 的下一次轮询，然后查找类似这样的消息：

   ```text
   [nad_receiver] sent: 'Main.Source?' reply: 'Main.Source=OPT 1'
   ```

5. 将回复中 `Main.Source=` 之后的值用作 `sources` 映射中的键。以本例为例，使用 `"OPT 1"` 并选择一个显示名称，例如 `"TV"`。如果回复是 `Main.Source=2`，则使用不带引号的整数 `2`。对您想要配置的每个输入源重复此操作。
6. 更新 `sources` 后，删除临时的调试条目或将其恢复为之前的日志级别。重启 Home Assistant 以应用音源映射和日志更改。
