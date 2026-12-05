---
description: 在 Home Assistant 中设置 Pilight 的说明。
ha_release: 0.26
ha_domain: pilight
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[Pilight](https://www.pilight.org/) 是一个模块化的开源解决方案，用于与 433 MHz 设备通信，可运行在多种小型计算机上。许多常见的[协议](https://manual.pilight.org/protocols/)已经可用。

这个 pilight 集线器通过套接字连接到 [pilight-daemon](https://manual.pilight.org/programs/daemon.html)，以接收和发送代码。因此，Home Assistant 不必运行在负责射频（RF）通信的计算机上。

接收到的且受支持的 RF 代码会被发送到 Home Assistant 的事件总线上，因此可以直接被其他集成（例如自动化）使用。此外，还提供了一个发送动作来发送 RF 代码。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)
- [灯](#light)

## 配置

要将 pilight 集成到 Home Assistant 中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下部分。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
pilight:
```

{% configuration %}
host:
  description: 运行 pilight-daemon 的计算机的 IP 地址，例如 192.168.1.32。
  required: false
  default: 127.0.0.1
  type: string
port:
  description: "要连接的网络端口，另请参见：(https://manual.pilight.org/development/socket/)。"
  required: false
  default: 5001
  type: integer
send_delay:
  description: 如果您在尝试同时切换多个开关时遇到传输问题，可以将发送延迟定义为秒的小数形式。当您使用 [pilight USB Nano](https://github.com/pilight/pilight-usb-nano) 作为硬件并同时打开或关闭一组多个开关时，可能会发生这种情况。经过测试的值在 0.3 到 0.8 秒之间，具体取决于硬件。
  required: false
  default: 0.0
  type: float
whitelist:
  description: 您可以定义一个白名单，以防止太多不需要的 RF 代码（例如邻居的气象站）被发送到您的 Home Assistant 事件总线上。所有定义的子部分都必须匹配。如果子部分中的某一项为真，则该子部分即匹配。
  required: false
  type: string
{% endconfiguration %}

在此示例中，只有使用 daycom 或 Intertechno 协议接收到的 RF 代码才会被发送到事件总线上，且仅当设备 ID 为 42 时。有关更多可能的设置，请查看 pilight [API](https://manual.pilight.org/development/) 的接收器部分。

完整的配置示例如下所示：

```yaml
# Example configuration.yaml entry
pilight:
  host: 127.0.0.1
  port: 5000
  send_delay: 0.4
  whitelist:  # optional
    protocol:
      - daycom
      - intertechno
    id:
      - 42
```

## 二进制传感器

`pilight` 二进制传感器平台实现了 [pilight 集线器](#configuration)的二进制传感器功能。Pilight 二进制传感器配置有两种类型：一种是普通传感器，它周期性地发送开和关状态；另一种是触发传感器，它仅在事件发生时发送一个触发信号（例如许多廉价的 PIR 运动探测器）。

要在您的安装中启用 Pilight 二进制传感器，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: pilight
    variable: "state"
```

{% configuration %}
variable:
  description: 数据流中定义传感器值的变量名。
  required: true
  type: string
payload:
  description: >
    消息有效负载标识符。
    只有当所有标识符都匹配时，才会设置传感器值。
  required: true
  type: string
name:
  description: 传感器的名称。
  required: false
  type: string
payload_on:
  description: "变量 `on` 的值。集成会将其识别为逻辑 '1'。"
  required: false
  type: [string, float, integer]
payload_off:
  description: "变量 `off` 的值。集成会将其识别为逻辑 '0'。"
  required: false
  type: [string, float, integer]
disarm_after_trigger:
  description: 将传感器配置为触发类型。
  required: false
  type: boolean
  default: false
reset_delay_sec:
  description: >
    当 `disarm_after_trigger` 设置为 true 时，
    传感器解除警戒前的秒数。
  required: false
  type: integer
  default: 30
{% endconfiguration %}

### 完整示例

完整的配置示例如下所示：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: pilight
    name: "Motion"
    variable: "state"
    payload:
      unitcode: 371399
    payload_on: "closed"
    disarm_after_trigger: true
    reset_delay_sec: 30
```

## 传感器

这个用于 433 MHz 设备的 `pilight` 传感器平台使用消息有效负载中的一个值作为传感器值。可以设置唯一标识符（例如 _uuid_）来区分多个 pilight 设备。要使用 pilight 传感器，必须先设置 pilight Home Assistant 集线器。

要通过 pilight 使用您的传感器，请确保它是[受支持的](https://manual.pilight.org/protocols/index.html)，并在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: pilight
    variable: temperature
    payload:
      uuid: "0000-b8-27-eb-f447d3"
```

{% configuration %}
variable:
  description: 数据流中定义传感器值的变量名。
  required: true
  type: string
payload:
  description: 消息有效负载标识符。只有当所有标识符都匹配时，才会设置传感器值。
  required: true
  type: string
name:
  description: 传感器的名称。
  required: false
  default: Pilight Sensor
  type: string
unit_of_measurement:
  description: 定义传感器的测量单位（如果有）。
  required: false
  type: string
{% endconfiguration %}

### 示例：气象站

本节展示了一个如何使用气象站数值的实际示例。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: pilight
    name: "Temperature"
    variable: "temperature"
    payload:
      uuid: 0000-b8-27-eb-f1f72e
    unit_of_measurement: "°C"
  - platform: pilight
    name: "Humidity"
    variable: "humidity"
    payload:
      uuid: 0000-b8-27-eb-f1f72e
    unit_of_measurement: "%"
  - platform: pilight
    name: "Battery"
    variable: "battery"
    payload:
      uuid: 0000-b8-27-eb-f1f72e
    unit_of_measurement: "%"
```

## 开关

`pilight` 开关平台使用 [pilight](https://www.pilight.org/) 发出 433 MHz 命令，以打开或关闭 433 MHz 设备。必须先设置 Pilight Home Assistant 集线器。

此外，还可以定义触发此开关打开和关闭的 RF 命令。这使您也可以使用随 433 MHz 开关附带的遥控器，而不会混淆 Home Assistant 的状态。您甚至可以定义多个开/关命令，即多个 RF 遥控器来切换此开关。

为了确保 Home Assistant 真正知道设备的实际状态，建议使用您的任何 433 MHz 设备都不知道其代码的 RF 遥控器。这样，您可以使用遥控器触发此开关向设备发送正确的 RF 代码。

要定义 Pilight 开关，请在您的 {% term "`configuration.yaml`" %} 中添加以下行：

```yaml
# Example configuration.yaml entry
switch:
  - platform: pilight
    switches:
      Bed light:
        on_code:
          protocol: intertechno_old
          'on': 1
        off_code:
          protocol: intertechno_old
          'off': 1
```

{% configuration %}
switches:
  description: 包含所有命令开关的列表。
  required: true
  type: string
  keys:
    entry:
      description: 命令开关的名称。可以有多个条目。
      required: true
      type: list
      keys:
        on_code:
          description: 打开设备的代码。
          required: true
          type: list
        off_code:
          description: 关闭设备的代码。
          required: true
          type: list
        on_code_receive:
          description: 如果给出此命令，当 pilight 接收到它时，将打开开关。
          required: false
          type: list
        off_code_receive:
          description: 如果给出此命令，当 pilight 接收到它时，将关闭开关。
          required: false
          type: list
{% endconfiguration %}

不同代码（`on_code` 和 `off_code`）的变量：

- **protocol**（*必填*）：要使用的协议，例如 `intertechno_old` 或 `daycom`。
- **systemcode**（*可选*）：设备的系统代码。
- **unit**（*可选*）：要使用的单元（等同于 `pilight-send --unit`）。
- **unitcode**（*可选*）：要使用的单元代码（等同于 `pilight-send --unitcode`）。
- **id**（*可选*）：设备的 ID
- **state**（*可选*）：`'on'` 或 `'off'` 必须放在单引号中才能被正确解析。
- **'off'**（*可选*）：`1` 或 `0`
- **'on'**（*可选*）：`1` 或 `0`

有关可能的代码条目，请查看 [pilight API](https://manual.pilight.org/development/)。[pilight-send](https://manual.pilight.org/programs/send.html) 允许的所有命令都可以使用。这意味着，如果某个协议使用了不同的参数，您应该能够用该特定协议所需的正确变量替换上述变量。例如，使用 `elro_800_switch` 或 `mumbi` 协议时，您必须将变量 `unit` 替换为 `unitcode`，否则会出现错误。

不同接收代码（`on_code_receive` 和 `off_code_receive`）的变量：

- **echo**（*可选*）如果希望在接收到给定代码时发送开/关代码，则设置为 `true`。

如果您已将发送器与接收器直接配对，这会很有用，可以防止信号被发送两次。

### 示例

```yaml
switch:
  - platform: pilight
    switches:
      Bed light:
        on_code:
          protocol: intertechno_old
          unit: 3
          id: 4
          'on': 1
        off_code:
          protocol: intertechno_old
          unit: 3
          id: 4
          'off': 1
        on_code_receive:
          protocol: daycom
          systemcode: 14462
          unit: 6
          id: 34
          state: "on"
        off_code_receive:
          protocol: daycom
          systemcode: 14462
          unit: 6
          id: 34
          state: "off"
```

## 灯

Pilight 调光器设备可以具有不同的亮度值，可以用作灯。
调光器和开关的配置参数相同，但调光器支持最小和最大调光级别。

`dimlevel_min` 和 `dimlevel_max` 设置的范围为 `0` 到 `15`，这是 pilight 使用的范围。Home Assistant 执行的任何调光（很可能在 `0` 到 `100` 的范围内）都将转换为 Pilight 中可用配置范围的百分比。

{% configuration %}
lights:
  description: 包含所有命令灯的列表。
  required: true
  type: string
  keys:
    entry:
      description: 命令灯的名称，与开关的名称相同。可以有多个条目。
      required: true
      type: list
{% endconfiguration %}

### 示例

```yaml
light:
  - platform: pilight
    lights:
      test2:
        dimlevel_min: 2
        dimlevel_max: 14
        on_code:
          protocol: kaku_dimmer
          id: 23298822
          unit: 10
          'on': 1
        off_code:
          protocol: kaku_dimmer
          id: 23298822
          unit: 10
          'off': 1
        on_code_receive:
          protocol: kaku_dimmer
          id: 23298822
          unit: 10
          state: "on"
        off_code_receive:
          protocol: kaku_dimmer
          id: 23298822
          unit: 10
          state: "off"
```

## 故障排除

- 已测试的 RF 收发器硬件列表可在[此处](https://manual.pilight.org/electronics/)找到。在购买之前这可能很有用。
- 当 pilight 已知该协议时，发送命令很简单，但接收命令可能相当困难。由于发送硬件或 RF 接收器中的时序不同，代码可能无法被正确识别。如果发生这种情况，请按照以下步骤操作：

1. 从源代码[安装](https://manual.pilight.org/installation.html) pilight（不用担心，这非常简单），并在弹出菜单中仅激活您期望的协议。这可以减少误报。
2. 通过运行 `pilight-debug` 检查您的设备 + RF 接收器的实际时序。记住 `pulslen` 参数。
3. 进入 pilight 源代码的 `libs/pilight/protocols/433.92` 子文件夹，并打开您协议的 .c 文件。搜索 `MIN_PULSE_LENGTH`、`MAX_PULSE_LENGTH ` 和 `AVG_PULSE_LENGTH`。将脉冲长度更改为与您测量的值相匹配。重新运行 `$ sudo ./setup.sh` 重新编译并安装 pilight。
