---
description: 将 RFLink 网关集成到 Home Assistant 的说明。
ha_release: 0.38
ha_domain: rflink
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**RFLink** {% term integration %} 支持使用 [RFLink 网关固件](https://www.rflink.nl/download.php) 的设备，例如 [Nodo RFLink Gateway](https://www.nodo-shop.nl/21-rflink-)。RFLink Gateway 是一款 Arduino Mega 固件，可使用廉价的硬件（Arduino + 收发器）与众多 RF 无线设备进行双向通信。

此 {% term integration %} 已在以下硬件/软件上进行测试：

- Nodo RFLink Gateway V1.4/RFLink R46

### 设备支持

433 MHz 频段被众多厂商使用。他们大多使用自己的协议/标准，通过该频段与灯光开关、窗帘、气象站、报警器以及各种其他传感器等设备进行通信。

RFLink Gateway 使用各种低成本硬件支持多种 RF 频率。[其网站](https://www.rflink.nl) 提供了适用于 433MHz、868MHz 和 2.4 GHz 的各种 RF 发射器、接收器和收发器模块的详细信息。

{% note %}
R44 之后的版本增加了对 IKEA Ansluta、Philips Living Colors Gen1 和 MySensors 设备的支持。
{% endnote %}

RFLink 支持的设备的完整列表可在[这里](https://www.rflink.nl/devlist.php)找到。

尽管 RFLink 支持许多设备，但并非所有设备都经过测试/实现。如果您有 RFLink 支持但此集成不支持的设备，请考虑自行测试并添加支持。

## 配置

要在您的安装中启用 RFLink，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
```

{% configuration %}
port:
  description: RFLink USB/串口设备的路径，或 TCP 模式下的 TCP 端口。
  required: true
  type: string
host:
  description: 切换到 TCP 模式，连接到主机而不是 USB/串口。
  required: false
  type: string
wait_for_ack:
  description: 在发送新命令之前等待 RFLink 确认已发送的命令（较慢但更可靠）。
  required: false
  default: true
  type: boolean
ignore_devices:
  description: 要忽略的设备 ID 列表。支持通配符（`*`、`?`）。
  required: false
  type: [list, string]
reconnect_interval:
  description: 重新连接尝试之间的时间间隔（秒）。
  required: false
  default: 10
  type: integer
tcp_keepalive_idle_timer:
  description: 自上次看到数据包后到发送 TCP KEEPALIVE 之前等待的时间（秒）。值为 0 将禁用此功能。
  required: false
  default: 3600
  type: integer
{% endconfiguration %}

### 完整示例

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  ignore_devices:
    - newkaku_000001_01
    - digitech_*
```

### TCP 模式

TCP 模式允许您通过 TCP/IP 网络连接到 RFLink 设备。当将 RFLink 设备放置在 Home Assistant 服务器旁边不理想或不方便时（例如：信号接收差），这会很有用。

以下命令可用于在另一台主机（Linux）上通过 TCP 暴露 USB/串口接口。参数之间用空格分隔，所有参数的更多信息可例如在 [Debian manpages](https://manpages.debian.org/stretch/socat/socat.1.en.html) 上找到。

- `/dev/ttyACM0,b57600,rawer` 指定设备位置、`b57600` 57600 波特率，`rawer` 使 socat 忽略通过端口发送的控制序列（例如，它使 socat 以“最原始形式”传递所有信息，而不是捕获诸如会关闭 socat 的 control-C 等控制字符）。
- `TCP-LISTEN:1234,reuseaddr,range=192.168.0.0/16` 在 IPV4 上监听指定端口（1234，可根据需要更改），`reuseaddr` 选项背后的细节[相当复杂](https://stackoverflow.com/a/3233022/1049701)，但它允许客户端（Home Assistant）在连接断开时更快地重新连接。一个重要的安全选项是 `range=192.168.0.0/16`，它指定 socat 应只接受来自特定 IP 地址范围的连接——/16 子网掩码指定了从 192.168.0.0 到 192.168.255.255 的范围。请根据您的局域网需要进行更改。

```bash
socat /dev/ttyACM0,b57600,rawer TCP-LISTEN:1234,reuseaddr,range=192.168.0.0/16
```

其他通过 TCP 暴露串口接口的方法也是可行的（例如：ESP8266 或使用 Arduino Wifi 扩展板）。本质上，串口数据流应直接映射到 TCP 数据流。

已在运行于 NodeMCU（ESP8266 Wifi 模块）上的 Wifi 串口桥接器 [esp-link V2.2.3](https://github.com/jeelabs/esp-link/releases/tag/v2.2.3) 上进行测试，ESP8266 的 TXD0（引脚 D10）和 RXD0（引脚 D9）分别连接到 Arduino MEGA 2560 的 RX（引脚 2）和 TX（引脚 3）。

{% tip %}
由于逻辑电平不同，在 3.3V 的 NodeMCU 和 5V 的 Arduino MEGA 2560 引脚之间需要一个电平转换器。BSS138 双向逻辑电平转换器已在串口引脚上测试通过，对于 CC2500 收发器（用于 IKEA Ansluta 和 Philips Living Colors）推荐使用此[链接](https://aliexpress.com/item/32238089139.html)的产品。
{% endtip %}

{% tip %}
重新烧录 Arduino MEGA 时，请断开 ESP8266 以避免编程困难。
{% endtip %}

```yaml
# Example configuration.yaml entry
rflink:
  host: 192.168.0.10
  port: 1234
  tcp_keepalive_idle_timer: 600
```

### 自动添加设备

要让您的设备被自动发现，您需要在配置中添加以下内容。
当按下物理遥控器上的按钮时，RFLink 会检测到信号，设备应会被自动添加到 Home Assistant。

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  light:
    automatic_add: true
  sensor:
    automatic_add: true
```

[RFLink 开关](#switch)和 [RFLink 二进制传感器](#binary-sensor)无法自动添加。

RFLink 集成无法区分二进制传感器、开关和灯。因此，默认情况下所有可开关的设备都会自动添加为灯。但是，一旦知道了开关的 ID，就可以用它将其配置为 Home Assistant 中的开关或二进制传感器类型，例如，将其添加到不同的分组或配置一个友好的名称。

### 忽略设备

RFLink 平台可以配置为在平台级别完全忽略某个设备。当您的邻居也使用 433 MHz 技术时，这会很有用。

例如：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  ignore_devices:
    - newkaku_000001_01
    - digitech_*
    - kaku_1_*
```

此配置将忽略 ID 为 `000001` 的 `newkaku` 设备的按钮 `1`、`digitech` 协议的所有设备，以及码轮 ID 为 `1` 的 `kaku` 协议设备的所有开关。

### 反转窗帘

可以通过在 {% term "`configuration.yaml`" %} 中添加选项将设备配置为以反转模式工作：

```yaml
# Example configuration.yaml entry for inverted RTS cover
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  cover:
    devices:
      # Rfloader created remote control which is used by Home Assistant
      RTS_0a0a0a_1:
        name: "Blind office"
        aliases:
          - rts_0f1f2f_01 # ID of the remote control (Somfy smove in this case)
        type: inverted
```

此配置使用 `0a0a0a` 控制反转的卷帘（发送 UP 关闭、发送 Down 打开），并监听由 `0f1f2f` 遥控器发送的命令。

### 设备识别错误

如果您发现某个设备被以不同的方式识别，例如协议不同、ON/OFF 被互换，或被识别为两个 ON 命令，可以使用 RFLink Rev 46（2017 年 3 月 11 日）中的 RFLink “RF 信号学习”机制来解决。[更多详情请点击此链接。](https://www.rflink.nl/faq.php#RFFind)

### 技术概述

- `rflink` Python 模块是一个 asyncio 传输/协议，设置为对 RFLink 网关接收到的每个（有效/受支持的）数据包触发回调。
- 此集成使用该回调将“rflink 数据包事件”分发到 [Home Assistant 的事件总线](/home-assistant/docs/configuration/events/)上，实体/平台实现可以订阅这些事件。
- 平台实现负责为未见过的传入数据包 ID 创建新设备（如果已启用）。
- 设备实体负责匹配数据包 ID、解释数据包内容并基于其执行动作。通用的实体逻辑维护在此主组件中。

### 调试日志

出于调试目的或在调查问题时获取上下文，您可以使用以下配置片段为 RFLink 启用调试日志：

```yaml
# Example configuration.yaml entry
logger:
  default: error
  logs:
    rflink: debug
    homeassistant.components.rflink: debug
```

这将为您提供类似如下所示的输出：

```bash
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] received data: 20;00;Nod
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] received data: o RadioFrequencyLink - R
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] received data: FLink Gateway V1.1 - R45
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] received data: ;
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] got packet: 20;00;Nodo RadioFrequencyLink - RFLink Gateway V1.1 - R45;
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] decoded packet: {'firmware': 'RFLink Gateway', 'revision': '45', 'node': 'gateway', 'protocol': 'unknown', 'hardware': 'Nodo RadioFrequencyLink', 'version': '1.1'}
17-03-07 20:12:05 DEBUG (MainThread) [rflink.protocol] got event: {'version': '1.1', 'firmware': 'RFLink Gateway', 'revision': '45', 'hardware': 'Nodo RadioFrequencyLink', 'id': 'rflink'}
17-03-07 20:12:05 DEBUG (MainThread) [homeassistant.components.rflink] event of type unknown: {'version': '1.1', 'firmware': 'RFLink Gateway', 'revision': '45', 'hardware': 'Nodo RadioFrequencyLink', 'id': 'rflink'}
```

## 二进制传感器

RFLink 集成无法区分 `binary_sensor`、`switch` 和 `light`。因此，默认情况下所有可开关的设备都会自动添加为 `light`。

RFLink 的 binary_sensor/switch/light ID 由以下部分组成：协议、id、开关/通道。例如：`newkaku_0000c6c2_1`。

一旦知道了二进制传感器的 ID，就可以用它将其配置为 Home Assistant 中的二进制传感器类型，例如，将其隐藏或配置一个友好的名称。

将设备配置为二进制传感器：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  binary_sensor:
    devices:
      pt2262_00174754_0: {}
```

{% configuration %}
devices:
  description: 二进制传感器列表。
  required: false
  type: list
  keys:
    rflink_ids:
      description: 设备的 RFLink ID
      required: true
      type: map
      keys:
        name:
          description: 设备的名称。
          required: false
          default: RFLink ID
          type: string
        aliases:
          description: 此设备已知的其他 RFLink ID。
          required: false
          type: list
        device_class:
          description: 设置[设备的类别](/home-assistant/integrations/binary_sensor/#device-class)，改变前端显示的设备状态和图标。
          required: false
          type: string
        off_delay:
          description: 对于只发送“On”状态更新的传感器，此变量设置一个延迟，之后传感器状态将被更新回“Off”。
          required: false
          type: integer
        force_update:
          description: 即使值未改变也发送更新事件。对于只发送 `On` 的传感器很有用。
          required: false
          type: boolean
          default: false
{% endconfiguration %}

### 传感器状态

最初，二进制传感器的状态是未知的。当接收到传感器更新时，状态即为已知，并将显示在前端。

### 二进制传感器的设备支持

参见[设备支持](#device-support)

### 其他配置示例

多个具有自定义名称、设备类别并设置 off_delay 的传感器

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  binary_sensor:
    devices:
      pt2262_00174754_0:
        name: PIR Entrance
        device_class: motion
        off_delay: 5
      pt2262_00174758_0:
        name: PIR Living Room
        device_class: motion
        off_delay: 5
```

## 窗帘

配置 RFLink 集线器后，窗帘将被自动发现并添加。Somfy RTS 设备除外。

### 设置 Somfy RTS 设备

您必须使用随附的 RFlinkLoader（仅限 Windows）手动添加 Somfy RTS。

按下原始 Somfy 遥控器上的 Learn 按钮，并在 3 秒内输入以下代码。您的窗帘会短暂地上下移动：

```text
10;RTS;02FFFF;0412;3;PAIR;
```

您的窗帘将再次上下移动。这表示您的 RFLink 现在已与您的 RTS 电机配对。要检查这一点，请再次输入以下代码并查看是否有记录。

```text
10;RTSSHOW;
```

```text
RTS Record: 0 Address: FFFFFF RC: FFFF
RTS Record: 1 Address: FFFFFF RC: FFFF
RTS Record: 2 Address: FFFFFF RC: FFFF
RTS Record: 3 Address: 02FFFF RC: 0018
RTS Record: 4 Address: FFFFFF RC: FFFF
RTS Record: 5 Address: FFFFFF RC: FFFF
RTS Record: 6 Address: FFFFFF RC: FFFF
RTS Record: 7 Address: FFFFFF RC: FFFF
RTS Record: 8 Address: FFFFFF RC: FFFF
RTS Record: 9 Address: FFFFFF RC: FFFF
RTS Record: 10 Address: FFFFFF RC: FFFF
RTS Record: 11 Address: FFFFFF RC: FFFF
RTS Record: 12 Address: FFFFFF RC: FFFF
RTS Record: 13 Address: FFFFFF RC: FFFF
RTS Record: 14 Address: FFFFFF RC: FFFF
RTS Record: 15 Address: FFFFFF RC: FFFF
```

配置好 RFLink Somfy RTS 后，您必须像添加任何其他 RFlink 设备一样，将窗帘添加到 {% term "`configuration.yaml`" %} 文件中。

RFLink 窗帘 ID 由以下部分组成：协议、id 和网关。例如：`RTS_0100F2_0`。

一旦知道了窗帘的 ID，就可以用它来在 Home Assistant 中配置窗帘，例如，将其添加到不同的分组或设置一个友好的名称。

将设备配置为窗帘：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  cover:
    devices:
      RTS_0100F2_0: {}
      bofumotor_455201_0f: {}
```

{% configuration %}
device_defaults:
  description: 设备的默认值。
  required: false
  type: map
  keys:
    fire_event:
      description: 为 RFLink 窗帘设备设置默认的 `fire_event`。
      required: false
      default: false
      type: boolean
    signal_repetitions:
      description: 为 RFLink 窗帘设备设置默认的 `signal_repetitions`。
      required: false
      default: 1
      type: integer
devices:
  description: 窗帘列表。
  required: false
  type: list
  keys:
    rflink_ids:
      description: 设备的 RFLink ID
      required: true
      type: map
      keys:
        name:
          description: 设备的名称。
          required: false
          default: RFLink ID
          type: string
        aliases:
          description: 此设备已知的其他 RFLink ID。
          required: false
          type: [list, string]
        fire_event:
          description: 如果此设备被打开或关闭，则触发 `button_pressed` 事件。
          required: false
          default: false
          type: boolean
        signal_repetitions:
          description: 每个 RFLink 命令应重复的次数。
          required: false
          type: integer
        group:
          description: 允许灯响应分组命令（ALLON/ALLOFF）。
          required: false
          default: true
          type: boolean
        group_aliases:
          description: 仅响应分组命令的 `aliases`。
          required: false
          type: [list, string]
        no_group_aliases:
          description: 不响应分组命令的 `aliases`。
          required: false
          type: [list, string]
        type:
          description: 是否反转（`inverted`）发送到 RFLink 设备的开/关命令（`standard`）的选项。
          required: false
          type: string
{% endconfiguration %}

### 设置 KAKU ASUN-650 设备

在 RFLink 中，ON 和 DOWN 命令用于关闭窗帘，OFF 和 UP 命令用于打开窗帘。而 KAKU (COCO) ASUN-650 的工作方式正好相反，它使用 ON 命令打开窗帘，使用 OFF 命令关闭窗帘。

RFLink 窗帘设备有一个名为 `type` 的属性，它接受 2 个值：

- `standard`：不反转发送到 RFLink 设备的开/关命令。
- `inverted`：反转发送到 RFLink 设备的开/关命令。

以下配置示例展示了如何使用 `type` 属性：

```yaml
# Example configuration.yaml entry that shows how to
# use the type property.
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  cover:
    devices:
      newkaku_xxxxxxxx_x:
        name: kaku_inverted_by_type
        type: inverted
      newkaku_xxxxxxxx_y:
        name: kaku_not_inverted_by_type
        type: standard
      newkaku_xxxxxxxx_z:
        name: kaku_inverted_by_default
      nonkaku_yyyyyyyy_x:
        name: non_kaku_inverted_by_type
        type: inverted
      nonkaku_yyyyyyyy_y:
        name: non_kaku_not_inverted_by_type
        type: standard
      nonkaku_yyyyyyyy_z:
        name: non_kaku_not_inverted_by_default
```

上面的配置表明 `type` 属性可以省略。当 ID 以 `newkaku` 开头时，集成会确保开和关命令被反转。当 ID 不以 `newkaku` 开头时，开和关命令不会被反转。

### 设置非 RTS 窗帘

为 **light** 域配置 `automatic_add`（是的，light 域）。
```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  light:
    automatic_add: true
```

当您按下遥控器按钮时，一个新灯将出现在 {% my entities title="实体列表" %} 中。

您也可以启用 rflink 日志并查找 device_id，例如：`dooya_v4_654321_0f` 或 `brelmotor_3b35c7_47`。

```yaml
# Example configuration.yaml entry
logger:
  logs:
    rflink: debug
    homeassistant.components.rflink: debug
```

一旦知道了 `device_id`，就可以移除 light 域的配置，并将该设备配置为窗帘：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  cover:
    devices:
      dooya_v4_654321_0f:
        name: "Room blinds"
```

### 窗帘的设备支持
请参阅[设备支持](#device-support)。

## 更多配置示例

多个带有自定义名称和别名的卷帘

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  cover:
    devices:
      RTS_0A8720_0:
        name: enanos
        aliases:
          - rts_31e53f_01
          - rts_32e53f_01
      RTS_30E542_0:
        name: comedor
        aliases:
          - rts_33e53f_01
          - rts_fa872e_01
      RTS_33E542_0:
        name: dormitorio
        aliases:
          - rts_30e53f_01
          - rts_32e53f_01
      RTS_32E542_0:
        name: habitaciones
        fire_event: true
```

## 灯

配置 RFLink 集线器后，灯将被自动发现并添加。

RFLink binary_sensor/switch/light 的 ID 由以下部分组成：协议、id、switch/channel。例如：`newkaku_0000c6c2_1`。

一旦知道了灯的 ID，就可以用它来在 Home Assistant 中配置该灯，例如将其添加到其他分组或设置一个友好的名称。

将设备配置为灯：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  light:
    devices:
      NewKaku_02a48800_0: {}
      newkaku_0000c6c2_1: {}
      Ansluta_ce30_0: {}
      Maclean_0d82_01: {}
```

{% configuration %}
device_defaults:
  description: The defaults for the devices.
  required: false
  type: map
  keys:
    fire_event:
      description: Set default `fire_event` for RFLink switch devices (see below).
      required: false
      default: false
      type: boolean
    signal_repetitions:
      description: Set default `signal_repetitions` for RFLink switch devices (see below).
      required: false
      default: 1
      type: integer
automatic_add:
  description: Automatically add new/unconfigured devices to Home Assistant if detected.
  required: false
  default: true
  type: boolean
devices:
  description: A list of lights.
  required: false
  type: list
  keys:
    rflink_ids:
      description: RFLink ID of the device
      required: true
      type: map
      keys:
        name:
          description: Name of the device.
          required: false
          default: RFLink ID
          type: string
        type:
          description: "Override automatically detected type of the light device, can be: switchable, dimmable, hybrid or toggle. See [Light Types](#light-types) below."
          required: false
          default: switchable
          type: string
        aliases:
          description: Alternative RFLink IDs this device is known by.
          required: false
          type: [list, string]
        group_aliases:
          description: "`aliases` which only respond to group commands."
          required: false
          type: [list, string]
        no_group_aliases:
          description: "`aliases` which do not respond to group commands."
          required: false
          type: [list, string]
        fire_event:
          description: Fire a `button_pressed` event when this device is turned on or off.
          required: false
          default: false
          type: boolean
        signal_repetitions:
          description: Repeat every RFLink command this number of times.
          required: false
          default: 1
          type: integer
        group:
          description: Allow light to respond to group commands (ALLON/ALLOFF).
          required: false
          default: true
          type: boolean
{% endconfiguration %}

### 灯的状态

灯的状态最初是未知的。当灯被打开或关闭（通过前端或遥控器）后，状态即为已知，并会显示在前端中。

有时一个灯由多个遥控器控制，每个遥控器都在灯中编程了自己的代码。为了在通过其他遥控器切换时也能跟踪状态，请将相应的遥控器代码添加为 `aliases`：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  light:
    devices:
      newkaku_0000c6c2_1:
        aliases:
          - newkaku_000000001_2
          - kaku_000001_a
```

来自任何别名 ID 的任何 `on`/`off` 命令都会更新灯的当前状态。但是，通过前端发送命令时只使用主 ID。

### 灯的类型

灯设备有多种形式。有些只能开关，有些则支持调光。可调光设备可能并不总是能很好地响应重复的 `on` 命令，因为它们会进入脉动状态，直到再次按下 `on`（例如 KlikAanKlikUit）。RFLink 集成支持三种类型的灯，以便在各种情况下都能正常工作：

- _Hybrid_（混合）：此类型先发送 `dim` 命令，然后发送 `on` 命令；以及 `off` 命令。这会使可调光设备以请求的调光级别打开，而开/关设备则被打开。一个注意事项是此类型与信号重复不兼容，因为多个 `on` 信号会导致调光器进入迪斯科模式。
- _Switchable_（可开关）：仅发送 `on` 和 `off` 命令的设备类型。它既适用于开/关型开关，也适用于可调光型开关。但是，可调光设备在信号重复时可能会出现问题（见上文）。
- _Dimmable_（可调光）：仅发送 `dim` 和 `off` 命令。这不适用于开/关型设备，因为它们不理解 `dim` 命令。对于调光器，这不会导致信号重复的问题。
- _Toggle_（切换）：仅发送 `on` 命令来打开或关闭设备的设备类型。某些开关（例如 Livolo 灯开关）使用相同的 'on' 命令来开灯和关灯。如果灯是开着的并且发送了 'on'，灯将关闭；如果灯是关着的并且发送了 'on'，灯将打开。如果设备状态未知，默认情况下会假定它是关闭的。

默认情况下，新灯被分配 `switchable` 类型。支持调光的协议被分配 `hybrid` 类型。目前只有 `newkaku` 协议被检测为可调光。请参阅设备支持以使您的调光器获得支持。

### 隐藏/忽略灯

当 RFLink 网关在空中截获无线命令时，灯会被自动添加。为避免前端杂乱，可使用以下任一方法：

- 禁用自动添加未配置的新传感器（将 `automatic_add` 设置为 `false`）。
- 使用[自定义](/home-assistant/docs/configuration/customizing-entities/#hiding-an-entity)隐藏不需要的设备
- [在平台级别忽略设备](#ignoring-devices)

### 灯的设备支持

请参阅[设备支持](#device-support)

### 更多配置示例

多个带有 `signal_repetitions` 和自定义名称的灯

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  light:
    device_defaults:
      fire_event: true
      signal_repetitions: 2
    automatic_add: true
    devices:
      NewKaku_02a48800_0:
        name: Kitchen
        type: hybrid
      newkaku_0000c6c2_1:
        name: Living room
        aliases:
          - newkaku_000000001_2
          - kaku_000001_a
      Ansluta_ce30_0:
        name: Kitchen Under Counter Lights
      Maclean_0d82_01:
        name: Bedroom Lamp
```

## 传感器

配置 RFLink 集线器后，传感器将被自动发现并添加。

RFLink 传感器 ID 由以下部分组成：协议、ID 和类型（可选）。例如：`alectov1_0334_temp`。有些传感器会发出多种类型的数据，每种数据都会被创建为独立的传感器。

一旦知道了传感器的 ID，就可以用它来在 Home Assistant 中配置该传感器，例如将其添加到其他分组或设置一个友好的名称。

将设备配置为传感器：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  sensor:
    devices:
      alectov1_0334_temp: {}
```

{% configuration %}
automatic_add:
  description: Automatically add new/unconfigured devices to Home Assistant if detected.
  required: false
  default: true
  type: boolean
devices:
  description: A list of sensors.
  required: false
  type: list
  keys:
    rflink_ids:
      description: RFLink ID of the device
      required: true
      type: map
      keys:
        name:
          description: Name of the device.
          required: false
          default: RFLink ID
          type: string
        sensor_type:
          description: Override automatically detected type of sensor. For list of [values](#sensor-types) see below.
          required: true
          type: string
        unit_of_measurement:
          description: Override automatically detected unit of sensor.
          required: false
          type: string
        aliases:
          description: "Alternative RFLink IDs this device is known by."
          required: false
          type: [list, string]
{% endconfiguration %}

### 传感器类型

传感器类型值：

- average_windspeed
- barometric_pressure
- battery
- co2_air_quality
- command
- current_phase_1
- current_phase_2
- current_phase_3
- distance
- doorbell_melody
- firmware
- hardware
- humidity
- humidity_status
- kilowatt
- light_intensity
- meter_value
- noise_level
- rain_rate
- revision
- temperature
- timestamp
- total_rain
- uv_intensity
- version
- voltage
- watt
- weather_forecast
- windchill
- winddirection
- windgusts
- windspeed
- windtemp

### 隐藏/忽略传感器

当 RFLink 网关在空中截获无线命令时，传感器会被自动添加。为避免前端杂乱，可使用以下任一方法：

- 禁用自动添加未配置的新传感器（将 `automatic_add` 设置为 `false`）。
- [在平台级别忽略设备](#ignoring-devices)

### 传感器的设备支持

请参阅[设备支持](#device-support)

### 更多配置示例

多个禁用了 `automatic_add` 并带有 `aliases` 的传感器

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  sensor:
    automatic_add: false
    devices:
      oregontemp_0d93_temp:
        sensor_type: temperature
      oregontemp_0d93_bat:
        sensor_type: battery
      tunex_c001_temp:
        sensor_type: temperature
        aliases:
          - xiron_4001_temp
      tunex_c001_hum:
        sensor_type: humidity
        aliases:
          - xiron_4001_hum
      tunex_c001_bat:
        sensor_type: battery
        aliases:
          - xiron_4001_bat
```

## 开关

RFLink 集成无法区分 `switch`、`binary_sensor` 和 `light`。因此，默认情况下所有可开关的设备都会被自动添加为 `light`。

RFLink binary_sensor/switch/light 的 ID 由以下部分组成：协议、id、switch/channel。例如：`newkaku_0000c6c2_1`。

一旦知道了开关的 ID，就可以用它来在 Home Assistant 中将其配置为开关类型，例如将其添加到其他分组或设置一个友好的名称。

将设备配置为开关：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  switch:
    devices:
      newkaku_0000c6c2_1: {}
      conrad_00785c_0a: {}
```

{% configuration %}
device_defaults:
  description: The defaults for the devices.
  required: false
  type: map
  keys:
    fire_event:
      description: Set default `fire_event` for RFLink switch devices (see below).
      required: false
      default: false
      type: boolean
    signal_repetitions:
      description: Set default `signal_repetitions` for RFLink switch devices (see below).
      required: false
      default: 1
      type: integer
devices:
  description: A list of switches.
  required: false
  type: list
  keys:
    rflink_ids:
      description: RFLink ID of the device
      required: true
      type: map
      keys:
        name:
          description: Name of the device.
          required: false
          default: RFLink ID
          type: string
        aliases:
          description: Alternative RFLink IDs this device is known by.
          required: false
          type: [list, string]
        group_aliases:
          description: "`aliases` which only respond to group commands."
          required: false
          type: [list, string]
        no_group_aliases:
          description: "`aliases` which do not respond to group commands."
          required: false
          type: [list, string]
        fire_event:
          description: Fire a `button_pressed` event if this device is turned on or off.
          required: false
          default: false
          type: boolean
        signal_repetitions:
          description: Set default `signal_repetitions` for RFLink switch devices (see below).
          required: false
          default: 1
          type: integer
        group:
          description: Allow switch to respond to group commands (ALLON/ALLOFF).
          required: false
          default: true
          type: boolean
        aliases:
          description: Alternative RFLink IDs this device is known by.
          required: false
          type: [list, string]
        group_aliases:
          description: "`aliases` which only respond to group commands."
          required: false
          type: [list, string]
        no_group_aliases:
          description: "`aliases` which do not respond to group commands."
          required: false
          type: [list, string]
{% endconfiguration %}

### 开关的状态

开关的状态最初是未知的。当开关被打开或关闭（通过前端或无线遥控器）后，状态即为已知，并会显示在前端中。

有时一个开关由多个无线遥控器控制。每个遥控器都在开关中编程了自己的代码。为了在通过其他遥控器切换时也能跟踪状态，请将相应的遥控器代码添加为 `aliases`：

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  switch:
    devices:
      newkaku_0000c6c2_1:
        name: Ceiling fan
        aliases:
          - newkaku_000000001_2
          - kaku_000001_a
```

来自任何别名 ID 的任何开/关命令都会更新开关的当前状态。但是，通过前端发送命令时只使用主 ID。

### 开关的设备支持

请参阅[设备支持](#device-support)

#### 更多配置示例

多个带有信号重复和自定义名称的开关

```yaml
# Example configuration.yaml entry
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  switch:
    device_defaults:
      fire_event: true
      signal_repetitions: 2
    devices:
      newkaku_0000c6c2_1:
        name: Ceiling fan
      conrad_00785c_0a:
        name: Motion sensor kitchen
```

## 从 _legacy_ 配置格式迁移

旧版（legacy）RFLink 配置格式已被弃用，并将在 Home Assistant 2026.12.0 中移除。被弃用的配置会产生一个修复提示，引导您前往本节。

如果您尚未更新配置，更改非常简单。

被弃用的配置由多个块组成：一个用于 `rflink` 集成，以及每个集成到 RFLink 的 _平台_（platform）各一个块，例如：

```yaml
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  ignore_devices:
    - newkaku_000001_01
    - digitech_*

binary_sensor:
  - platform: rflink
    devices:
      pt2262_00174754_0:
        name: PIR Entrance
        device_class: motion
        off_delay: 5
      pt2262_00174758_0:
        name: PIR Living Room
        device_class: motion
        off_delay: 5

cover:
  - platform: rflink
    devices:
      RTS_0a0a0a_1:
        name: "Blind office"
        aliases:
          - rts_0f1f2f_01
        type: inverted
      dooya_v4_654321_0f:
        name: "Room blinds"
      RTS_32E542_0:
        name: habitaciones
        fire_event: true
      RTS_33E542_0:
        name: dormitorio
        aliases:
          - rts_30e53f_01
          - rts_32e53f_01

light:
  - platform: rflink
    device_defaults:
      fire_event: true
      signal_repetitions: 2
    automatic_add: true
    devices:
      NewKaku_02a48800_0:
        name: Kitchen
        type: hybrid
      newkaku_0000c6c2_1:
        name: Living room
        aliases:
          - newkaku_000000001_2
          - kaku_000001_a
      Ansluta_ce30_0:
        name: Kitchen Under Counter Lights
      Maclean_0d82_01:
        name: Bedroom Lamp

sensor:
  - platform: rflink
    automatic_add: false
    devices:
      oregontemp_0d93_temp:
        sensor_type: temperature
      oregontemp_0d93_bat:
        sensor_type: battery
      tunex_c001_temp:
        sensor_type: temperature
        aliases:
          - xiron_4001_temp
      tunex_c001_hum:
        sensor_type: humidity
        aliases:
          - xiron_4001_hum
      tunex_c001_bat:
        sensor_type: battery
        aliases:
          - xiron_4001_bat

switch:
  - platform: rflink
    device_defaults:
      fire_event: true
      signal_repetitions: 2
    devices:
      newkaku_0000c6c2_1:
        name: Ceiling fan
      conrad_00785c_0a:
        name: Motion sensor kitchen
```

在新配置中，所有设备都定义在 RFLink 集成块内。

所有对 `- platform: rflink` 的引用都被移除，其余内容保持不变，只是格式相应调整（_platform_ 键现在被缩进并位于 `rflink` 块内）：

```yaml
rflink:
  port: /dev/serial/by-id/usb-id01234
  wait_for_ack: false
  ignore_devices:
    - newkaku_000001_01
    - digitech_*
  binary_sensor:
    devices:
      pt2262_00174754_0:
        name: PIR Entrance
        device_class: motion
        off_delay: 5
      pt2262_00174758_0:
        name: PIR Living Room
        device_class: motion
        off_delay: 5
  cover:
    devices:
      RTS_0a0a0a_1:
        name: "Blind office"
        aliases:
          - rts_0f1f2f_01
        type: inverted
      dooya_v4_654321_0f:
        name: "Room blinds"
      RTS_32E542_0:
        name: habitaciones
        fire_event: true
      RTS_33E542_0:
        name: dormitorio
        aliases:
          - rts_30e53f_01
          - rts_32e53f_01
  light:
    device_defaults:
      fire_event: true
      signal_repetitions: 2
    automatic_add: true
    devices:
      NewKaku_02a48800_0:
        name: Kitchen
        type: hybrid
      newkaku_0000c6c2_1:
        name: Living room
        aliases:
          - newkaku_000000001_2
          - kaku_000001_a
      Ansluta_ce30_0:
        name: Kitchen Under Counter Lights
      Maclean_0d82_01:
        name: Bedroom Lamp
  sensor:
    automatic_add: false
    devices:
      oregontemp_0d93_temp:
        sensor_type: temperature
      oregontemp_0d93_bat:
        sensor_type: battery
      tunex_c001_temp:
        sensor_type: temperature
        aliases:
          - xiron_4001_temp
      tunex_c001_hum:
        sensor_type: humidity
        aliases:
          - xiron_4001_hum
      tunex_c001_bat:
        sensor_type: battery
        aliases:
          - xiron_4001_bat
  switch:
    device_defaults:
      fire_event: true
      signal_repetitions: 2
    devices:
      newkaku_0000c6c2_1:
        name: Ceiling fan
      conrad_00785c_0a:
        name: Motion sensor kitchen
```
