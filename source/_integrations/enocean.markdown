---
description: 将 EnOcean 设备连接到 Home Assistant
ha_release: 0.21
ha_domain: enocean
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[EnOcean](https://en.wikipedia.org/wiki/EnOcean) 标准被众多不同的厂商所支持。市场上有许多不同种类的开关和传感器，它们通常采用能量采集技术获取电力，因此无需电池。

EnOcean 集成为其中一些设备提供了支持。您需要一个类似 [USB300](https://www.enocean.com/product/usb-300/) 的控制器才能使其工作。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor) - 墙壁开关
- [传感器](#sensor) - 电表、温度传感器、湿度传感器和窗户把手
- [灯](#light) - 调光器
- [开关](#switch)

然而，由于消息类型繁多，并非所有设备都无需修改代码即可工作。
以下设备已确认开箱即用：

- Eltako FUD61 调光器
- Eltako FT55 无电池墙壁开关
- Jung ENOA590WW 无电池墙壁开关
- Omnio WS-CH-102-L-rw 无电池墙壁开关
- Permundo PSC234（开关和功率监测器）
- EnOcean STM-330 温度传感器
- 来自 Somfy 的 Hoppe SecuSignal 窗户把手

如果您拥有的设备不在此列表中，请检查您的设备是否可以使用列出的某个 [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/)（EEP）进行通信。如果可以，它很可能可以工作。可用的配置文件通常列在设备手册中的某处。

尚未实现对 tech-in 消息的支持。

{% include integrations/config_flow.md %}

尽管集线器采用基于 UI 的配置，但实体仍然使用 YAML 进行配置（参见后续章节）。

## 二进制传感器

这通常可以是那些无电池墙壁开关之一。
已测试的有：

- 使用 EnOcean PTM 215 模块的 Eltako FT55
- 使用 EnOcean PTM210 DB 模块的 [TRIO2SYS 墙壁开关](https://www.trio2sys.fr/index.php/produits-enocean-sans-fil-sans-pile-interoperable/emetteur-sans-fils-sans-pile-interoperable-enocean)
- Omnio WS-CH-102

支持以下 [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/)：

- F6-02-01（灯光和百叶窗控制 - 应用样式 1）
- F6-02-02（灯光和百叶窗控制 - 应用样式 2）

要使用您的 EnOcean 设备，您首先必须设置您的 EnOcean 集线器，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: enocean
    id: [0x01,0x90,0x84,0x3C]
```

{% configuration %}
id:
  description: 设备的 ID。这是写在调光器上的 4 字节长的数字。
  required: true
  type: list
name:
  description: 开关在前端中的标识符。
  required: false
  type: string
  default: EnOcean binary sensor
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/binary_sensor/#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: device_class
{% endconfiguration %}

EnOcean 二进制传感器没有状态，它们只生成 'button_pressed' 事件。事件数据包含以下字段：

- **id**：设备的 ID（参见配置）。
- **pushed**：`1` 表示按钮按下，`0` 表示按钮释放。
- **which**：使用单键时始终为 `0`。使用双键开关时为 `0` 或 `1`。
- **onoff**：`0` 或 `1`，对应按键的某一侧。

## 自动化示例

用于开关灯的自动化示例：

```yaml
# Example automation to turn lights on/off on button release
automation:
  - alias: "Hall light switches"
    triggers:
      - trigger: event
        event_type: button_pressed
        event_data:
          id: [0xYY, 0xYY, 0xYY, 0xYY]
          pushed: 0
    actions:
      - action: "{% if trigger.event.data.onoff %} light.turn_on {% else %} light.turn_off {%endif %}"
        target:
          entity_id: "{% if trigger.event.data.which == 1 %} light.hall_left {% else %} light.hall_right {%endif %}"
```

您可以通过前往 {% my tools_events title="**Settings** > **Tools** > **Events**" %} 并监听 "button_pressed" 事件来找到 `event_data` 的 `id`。然后按下设备上的一个按钮，您应该会看到一个事件。

## 灯

EnOcean 灯可以有多种形式。目前只测试了一种类型：Eltako FUD61 调光器。

要使用您的 EnOcean 设备，您首先必须设置您的 EnOcean 集线器，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
light:
  - platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    sender_id: [0xFF,0xC6,0xEA,0x04]
```

{% configuration %}
id:
  description: 设备的 ID。这是写在调光器上的 4 字节长的数字。
  required: true
  type: list
sender_id:
  description: 设备的发送者 ID（Sender ID）。这是一个 4 字节长的数字。
  required: true
  type: list
name:
  description: 灯在前端中的标识符。
  required: false
  default: EnOcean Light
  type: string
{% endconfiguration %}

## 传感器

EnOcean 传感器平台目前支持以下设备类型：

- [功率传感器](#power-sensor)
- [湿度传感器](#humidity-sensor)
- [温度传感器](#temperature-sensor)
- [窗户把手](#window-handle)

要使用您的 EnOcean 设备，您首先必须设置您的 EnOcean 集线器，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - name: Television
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
```

{% configuration %}
id:
  description: 设备的 ID。这是您设备的 4 字节长标识符。
  required: true
  type: list
name:
  description: 传感器在前端中的标识符。
  required: false
  type: string
  default: EnOcean sensor
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/binary_sensor/)，改变前端显示的设备状态和图标。
  required: false
  type: device_class
  default: powersensor
{% endconfiguration %}

### 功率传感器

已使用 Permundo PSC234 开关进行测试，但任何发送 EEP **A5-12-01** 消息的设备都可以工作。

将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - name: Television
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: powersensor
```

### 湿度传感器

支持以下 [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/)：

- 任何在 **DB2.7** 到 **DB2.0** 位置包含湿度值的配置文件
- **A5-04-01** - 温度和湿度传感器，范围 0°C 至 +40°C 和 0% 至 100%
- **A5-04-02** - 温度和湿度传感器，范围 -20°C 至 +60°C 和 0% 至 100%
- **A5-10-10** 至 **A5-10-14** - 房间操作面板

将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - name: Bathroom
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: humidity
```

### 温度传感器

此传感器已使用通用的 STM-330 传感器进行测试，该传感器用于大多数室内温度传感器设备中。

支持以下 [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/)：

- 任何在 DB1.7 到 DB1.0 位置包含 8 位温度值的配置文件。不支持 10 位。
- **A5-02-01** 至 **A5-02-1B** - 具有各种温度范围的温度传感器
- **A5-10-01** 至 **A5-10-14** - 房间操作面板
- **A5-04-01** - 温度和湿度传感器，范围 0°C 至 +40°C 和 0% 至 100%
- **A5-04-02** - 温度和湿度传感器，范围 -20°C 至 +60°C 和 0% 至 100%
- **A5-10-03** - 温度传感器，设定点控制
- **A5-10-10** - 温度和湿度传感器及设定点
- **A5-10-12** - 温度和湿度传感器、设定点及占用控制

请查看您的温度传感器的手册，以确定它使用的 EEP。
如果您不知道，可以做一个有根据的猜测并检查报告的值。在范围边界处验证温度最容易，所以也许可以把传感器放进冰箱一段时间。

将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - name: Living Room
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: temperature
```

温度传感器支持以下额外的配置属性。

{% configuration %}
min_temp:
  description: 您的传感器支持的最低温度（°C）。
  required: false
  type: integer
  default: 0
max_temp:
  description: 您的传感器支持的最高温度（°C）。
  required: false
  type: integer
  default: 40
range_from:
  description: 您的传感器为 `min_temp` 报告的范围值。
  required: false
  type: integer
  default: 255
range_to:
  description: 您的传感器为 `max_temp` 报告的范围值。
  required: false
  type: integer
  default: 0
{% endconfiguration %}

请注意，_range_from_ 和 _range_to_ 的默认配置值并非笔误，对于大多数传感器来说，范围是反向的。
然而，一些 EEP 具有不同的、反转的范围，从 0 到 250。这包括以下 EEP：

- **A5-04-01**
- **A5-04-02**
- **A5-10-10** 至 **A5-10-14**
- **A5-20-01** - 电池供电执行器（双向）

为这些传感器调整 {% term "`configuration.yaml`" %}：

```yaml
# Example configuration.yaml entry for EEP A5-10-10
sensor:
  - name: Living Room
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: temperature
    range_from: 0
    range_to: 250
```

### 窗户把手

到目前为止，来自 Somfy 的 Hoppe SecuSignal 窗户把手已成功测试。但是，任何遵循 EnOcean RPS 电报规范 F6 10 00（Hoppe AG）的机械窗户把手都受支持。

要配置窗户把手，请将以下代码添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
# Example configuration.yaml entry for window handle EEP F6-10-00
sensor:
  - name: Living Room Window Handle
    platform: enocean
    id: [0xDE,0xAD,0xBE,0xEF]
    device_class: windowhandle
```

该配置没有任何可选参数。

窗户把手传感器可以具有以下状态：

- **closed**：窗户把手处于关闭位置（通常朝下，即 6 点钟方向）
- **open**：窗户把手处于打开位置（通常朝左或朝右，即 3 点钟或 9 点钟方向）
- **tilt**：窗户把手处于倾斜位置（通常朝上，即 12 点钟方向）

## 开关

EnOcean 开关可以有多种形式。目前只测试了少数几种类型：Permundo PSC234 和 Nod On SIN-2-1-01。

要使用您的 EnOcean 设备，您首先必须设置您的 EnOcean 集线器，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: enocean
    id: [0x01,0x90,0x84,0x3C]
```

{% configuration %}
id:
  description: 设备的 ID。这是一个 4 字节长的数字。
  required: true
  type: list
name:
  description: 开关的标识符。
  required: false
  default: EnOcean Switch
  type: string
channel:
  description: 要切换的输出通道的通道号（通常为 0 或 1）。
  required: false
  default: 0
  type: integer
{% endconfiguration %}

```yaml
# Example entries for a switch with 2 outputs (channels), e.g., the Nod On SIN-2-1-01
switch nodon01_0:
  - platform: enocean
    id: [0x05,0x04,0x03,0x02]
    name: enocean_nodon01_0
    channel: 0

switch nodon01_1:
  - platform: enocean
    id: [0x05,0x04,0x03,0x02]
    name: enocean_nodon01_1
    channel: 1
```

## 移除集成

首先，从您的 {% term "`configuration.yaml`" %} 文件中移除 EnOcean 条目：

- `binary_sensor:`、`light:`、`sensor:` 和 `switch:` 下带有 `platform: enocean` 的条目。
- `enocean:` 条目（如果您仍有在从 UI 设置集成之前创建的条目）。如果保留它，Home Assistant 会在下次启动时重新设置该集成。

然后，按照以下步骤移除集成：

{% include integrations/remove_device_service.md %}

最后，重启 Home Assistant 以应用对 {% term "`configuration.yaml`" %} 文件的更改，除非您在上一步中已经重启过。
