---
title: "MQTT 灯"
description: "在 Home Assistant 中使用默认 schema 设置 MQTT 灯的说明。"
ha_iot_class: Configurable
ha_release: 0.8
ha_domain: mqtt
---

**MQTT 灯**（MQTT Light）{% term integration %} 允许您通过支持的消息 schema（`default`、`json` 或 `template`）之一来控制支持 MQTT 的灯。

## 灯的 MQTT schema 比较

| 功能              | [`default`](#default-schema) | [`json`](#json-schema) | [`template`](#template-schema) |
| ----------------- | ---------------------------- | ---------------------- | ------------------------------ |
| 亮度              | ✔                            | ✔                      | ✔                              |
| 颜色模式          | ✔                            | ✔                      | ✘                              |
| 色温              | ✔                            | ✔                      | ✔                              |
| 效果              | ✔                            | ✔                      | ✔                              |
| 闪烁              | ✘                            | ✔                      | ✔                              |
| HS 颜色           | ✔                            | ✔                      | ✔                              |
| 灯组              | ✘                            | ✔                      | ✘                              |
| RGB 颜色          | ✔                            | ✔                      | ✔                              |
| RGBW 颜色         | ✔                            | ✔                      | ✘                              |
| RGBWW 颜色        | ✔                            | ✔                      | ✘                              |
| 过渡              | ✘                            | ✔                      | ✔                              |
| 白色              | ✔                            | ✔                      | ✘                              |
| XY 颜色           | ✔                            | ✔                      | ✘                              |

## 默认 schema

使用默认 schema 的 `mqtt` 灯平台允许您控制支持 MQTT 的灯。它支持设置亮度、色温、效果、开/关、RGB 颜色、XY 颜色和白色。

## 默认 schema - 配置

在理想情况下，MQTT 设备会有一个状态主题（state topic）用于发布状态变化。如果这些消息以 `RETAIN` 标志发布，MQTT 灯将在订阅后立即收到状态更新，并以正确的状态启动。否则，开关的初始状态将为 `unknown`。MQTT 设备可以使用 `None` 负载将当前状态重置为 `unknown`。

当状态主题不可用时，灯将以乐观模式（optimistic mode）工作。在此模式下，灯会在每条命令后立即改变状态。否则，灯将等待来自设备的状态确认（来自 `state_topic` 的消息）。在乐观模式下，初始状态被设置为 `False` / `off`。

即使 `state_topic` 可用，也可以强制启用乐观模式。如果灯的运行不正确，可以尝试启用它。

Home Assistant 内部假定灯的状态对应于一个已定义的 `color_mode`。
使用默认 schema 且同时支持颜色和色温的 MQTT 灯，其状态将根据最后收到的有效颜色或色温来设置 `color_mode`。可选地，可以配置 `color_mode_state_topic` 来显式控制 `color_mode`。

{% include integrations/mqtt_config_methods.md item="basic light" platform="light" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      command_topic: "office/rgb1/light/switch"
```

{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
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
      description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。
  required: false
  type: string
brightness_command_topic:
  description: 用于发布更改灯亮度命令的 MQTT 主题。
  required: false
  type: string
brightness_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `brightness_command_topic` 的消息。可用变量：`value`。"
  required: false
  type: template
brightness_scale:
  description: "定义 MQTT 设备的最大亮度值（即 100%）。"
  required: false
  type: integer
  default: 255
brightness_state_topic:
  description: 用于接收亮度状态更新的 MQTT 主题。
  required: false
  type: string
brightness_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取亮度值。"
  required: false
  type: template
color_mode_state_topic:
  description: "用于接收颜色模式更新的 MQTT 主题。如果未配置此项，`color_mode` 将根据最后收到的有效颜色或色温自动设置。使用的单位是 mireds，或者如果 `color_temp_kelvin` 设置为 `true`，则为开尔文（Kelvin）。"
  required: false
  type: string
color_mode_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取颜色模式。"
  required: false
  type: template
color_temp_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `color_temp_command_topic` 的消息。可用变量：`value`。"
  required: false
  type: template
color_temp_command_topic:
  description: 用于发布更改灯色温状态命令的 MQTT 主题。默认情况下，色温命令滑块的范围为 153 到 500 mireds（微倒度），或者如果 `color_temp_kelvin` 设置为 `true`，则范围为 2000 到 6535 开尔文。
  required: false
  type: string
color_temp_kelvin:
  description: "当设置为 `true` 时，`color_temp_command_topic` 将以开尔文发布颜色模式更新，并且 `color_temp_state_topic` 将以开尔文处理状态更新。未设置时，`color_temp` 值会被转换为 mireds。"
  required: false
  type: boolean
  default: false
color_temp_state_topic:
  description: "用于接收色温状态更新的 MQTT 主题。"
  required: false
  type: string
color_temp_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取色温值。"
  required: false
  type: template
command_topic:
  description: 用于发布更改开关状态命令的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`light.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的负载的编码。设置为 `""` 可禁用对传入负载的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
effect_command_topic:
  description: "用于发布更改灯效果状态命令的 MQTT 主题。"
  required: false
  type: string
effect_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `effect_command_topic` 的消息。可用变量：`value`。"
  required: false
  type: template
effect_list:
  description: 灯支持的效果列表。
  required: false
  type: [string, list]
effect_state_topic:
  description: 用于接收效果状态更新的 MQTT 主题。
  required: false
  type: string
effect_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取效果值。"
  required: false
  type: template
group:
  description: 成员灯实体的唯一 ID 列表。如果灯实体表示一个灯组，则设置此项。
  required: false
  type: list
hs_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `hs_command_topic` 的消息。可用变量：`hue` 和 `sat`。"
  required: false
  type: template
hs_command_topic:
  description: "用于发布以 HS 格式（色相、饱和度）更改灯颜色状态命令的 MQTT 主题。
  色相范围：0° .. 360°，饱和度范围：0..100。
  注意：亮度通过 `brightness_command_topic` 单独发送。"
  required: false
  type: string
hs_state_topic:
  description: "用于接收以 HS 格式表示的颜色状态更新的 MQTT 主题。预期的负载是以逗号分隔的色相和饱和度值，例如 `359.5,100.0`。
  注意：亮度通过 `brightness_state_topic` 单独接收。"
  required: false
  type: string
hs_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 HS 值。"
  required: false
  type: template
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `json_attributes_topic` 上收到的消息中提取 JSON 字典。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典负载并将其设置为传感器属性的 MQTT 主题。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。
  required: false
  type: string
max_kelvin:
  description: 以开尔文表示的最大色温。
  required: false
  type: integer
  default: 6535
max_mireds:
  description: 以 mireds 表示的最大色温。
  required: false
  type: integer
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的预期值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
  required: false
  type: map
  keys:
    days:
      description: "发布的消息为离线订阅者排队或保留的天数。"
      required: false
      type: integer
    hours:
      description: "发布的消息为离线订阅者排队或保留的小时数。"
      required: false
      type: integer
    minutes:
      description: "发布的消息为离线订阅者排队或保留的分钟数。"
      required: false
      type: integer
    seconds:
      description: "发布的消息为离线订阅者排队或保留的秒数。"
      required: false
      type: integer
min_kelvin:
  description: 以开尔文表示的最小色温。
  required: false
  type: integer
  default: 2000
min_mireds:
  description: 以 mireds 表示的最小色温。
  required: false
  type: integer
name:
  description: 灯的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Light
on_command_type:
  description: "定义何时发送 payload_on。使用 `last`（默认值）会先发送任何样式（亮度、颜色等）主题，然后向 `command_topic` 发送 `payload_on`。使用 `first` 会先发送 `payload_on`，然后发送任何样式主题。使用 `brightness` 将只发送亮度命令，而不是发送 `payload_on` 来打开灯。"
  required: false
  type: string
optimistic:
  description: 定义开关是否在乐观模式下工作的标志。
  required: false
  type: boolean
  default: "`true` if no state topic defined, else `false`."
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
payload_off:
  description: 表示关闭状态的负载。
  required: false
  type: string
  default: "OFF"
payload_on:
  description: 表示打开状态的负载。
  required: false
  type: string
  default: "ON"
platform:
  description: 必须为 `light`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留标志。
  required: false
  type: boolean
  default: false
rgb_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `rgb_command_topic` 的消息。可用变量：`red`、`green` 和 `blue`。"
  required: false
  type: template
rgb_command_topic:
  description: "用于发布更改灯 RGB 状态命令的 MQTT 主题。"
  required: false
  type: string
rgb_state_topic:
  description: "用于接收 RGB 状态更新的 MQTT 主题。预期的负载是以逗号分隔的 RGB 值，例如 `255,0,127`。"
  required: false
  type: string
rgb_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 RGB 值。"
  required: false
  type: template
rgbw_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `rgbw_command_topic` 的消息。可用变量：`red`、`green`、`blue` 和 `white`。"
  required: false
  type: template
rgbw_command_topic:
  description: "用于发布更改灯 RGBW 状态命令的 MQTT 主题。"
  required: false
  type: string
rgbw_state_topic:
  description: "用于接收 RGBW 状态更新的 MQTT 主题。预期的负载是以逗号分隔的 RGBW 值，例如 `255,0,127,64`。"
  required: false
  type: string
rgbw_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 RGBW 值。"
  required: false
  type: template
rgbww_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `rgbww_command_topic` 的消息。可用变量：`red`、`green`、`blue`、`cold_white` 和 `warm_white`。"
  required: false
  type: template
rgbww_command_topic:
  description: "用于发布更改灯 RGBWW 状态命令的 MQTT 主题。"
  required: false
  type: string
rgbww_state_topic:
  description: "用于接收 RGBWW 状态更新的 MQTT 主题。预期的负载是以逗号分隔的 RGBWW 值，例如 `255,0,127,64,32`。"
  required: false
  type: string
rgbww_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 RGBWW 值。"
  required: false
  type: template
schema:
  description: 要使用的 schema。必须是 `basic` 或省略以选择默认 schema。
  required: false
  type: string
  default: basic
state_topic:
  description: "用于接收状态更新的 MQTT 主题。\"None\" 负载会将状态重置为 `unknown`。空负载会被忽略。默认情况下，有效的状态负载为 `OFF` 和 `ON`。接受的负载可以通过 `payload_off` 和 `payload_on` 配置选项覆盖。"
  required: false
  type: string
state_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取状态值。模板应返回由 `payload_on`（默认为 \"ON\"）和 `payload_off`（默认为 \"OFF\"）设置定义的值，或 \"None\"。"
  required: false
  type: template
unique_id:
  description: 唯一标识此灯的 ID。如果两个灯具有相同的唯一 ID，Home Assistant 将引发异常。基于设备的发现时必需。
  required: false
  type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
white_command_topic:
  description: "用于发布将灯切换到具有给定亮度的白色模式命令的 MQTT 主题。"
  required: false
  type: string
white_scale:
  description: "定义 MQTT 设备的最大白色级别（即 100%）。"
  required: false
  type: integer
  default: 255
xy_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于组合将发送到 `xy_command_topic` 的消息。可用变量：`x` 和 `y`。"
  required: false
  type: template
xy_command_topic:
  description: "用于发布更改灯 XY 状态命令的 MQTT 主题。"
  required: false
  type: string
xy_state_topic:
  description: 用于接收 XY 状态更新的 MQTT 主题。预期的负载是以逗号分隔的 X 和 Y 颜色值，例如 `0.675,0.322`。
  required: false
  type: string
xy_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 XY 值。"
  required: false
  type: template
{% endconfiguration %}
{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

{% note %}
XY 和 RGB 不能同时使用。如果两者都提供，XY 将覆盖 RGB。
{% endnote %}

## 默认模式（Default schema）- 示例

在本节中，您将找到一些关于如何使用此传感器的实际示例。

### 支持亮度和 RGB

要在您的安装中启用支持亮度和 RGB 的灯，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      name: "Office Light RGB"
      state_topic: "office/rgb1/light/status"
      command_topic: "office/rgb1/light/switch"
      brightness_state_topic: "office/rgb1/brightness/status"
      brightness_command_topic: "office/rgb1/brightness/set"
      rgb_state_topic: "office/rgb1/rgb/status"
      rgb_command_topic: "office/rgb1/rgb/set"
      state_value_template: "{{ value_json.state }}"
      brightness_value_template: "{{ value_json.brightness }}"
      rgb_value_template: "{{ value_json.rgb | join(',') }}"
      qos: 0
      payload_on: "ON"
      payload_off: "OFF"
      optimistic: false
```

### 支持亮度但不支持 RGB

要在您的安装中启用支持亮度（不支持 RGB 的版本）的灯，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      name: "Office light"
      state_topic: "office/light/status"
      command_topic: "office/light/switch"
      brightness_state_topic: 'office/light/brightness'
      brightness_command_topic: 'office/light/brightness/set'
      qos: 0
      payload_on: "ON"
      payload_off: "OFF"
      optimistic: false
```

### 支持亮度但无开启命令

要启用一盏仅发送亮度主题来开启的灯，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。在这种情况下，`command_topic` 仅用于发送关闭命令：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      name: "Brightness light"
      state_topic: "office/light/status"
      command_topic: "office/light/switch"
      payload_off: "OFF"
      brightness_state_topic: 'office/light/brightness'
      brightness_command_topic: 'office/light/brightness/set'
      on_command_type: 'brightness'
```

## 默认模式（Default schema）- 实现方案

- 一个[基础示例](https://github.com/mertenats/open-home-automation/tree/master/ha_mqtt_light)，使用 NodeMCU 开发板（ESP8266）控制其内置 LED（开/关）。
- 另一个[示例](https://github.com/mertenats/open-home-automation/tree/master/ha_mqtt_rgb_light)，用于控制 RGB LED（开/关、亮度和颜色）。
- ESPUrna 固件（ESP8285/ESP8266）的[集成指南](https://github.com/xoseperez/espurna/wiki/HomeAssistant)。

## JSON 模式（JSON schema）

带有 JSON 模式的 `mqtt` 灯平台允许您控制能够接收 [JSON](https://en.wikipedia.org/wiki/JSON) 消息的支持 MQTT 的灯。

此模式支持开/关、亮度、RGB 颜色、XY 颜色、色温、过渡以及短/长闪烁。发送到灯或从灯发出的消息类似于以下内容，不需要的字段会被省略。`color_mode` 不会出现在发送给灯的消息中。它在从灯接收的消息中是可选的，但可用于消除灯当前模式的歧义。在下面的示例中，`color_mode` 被设置为 `rgb`，而 `color_temp`、`color.c`、`color.w`、`color.x`、`color.y`、`color.h`、`color.s` 都将被 Home Assistant 忽略：

```json
{
  "brightness": 255,
  "color_mode": "rgb",
  "color_temp": 155,
  "color": {
    "r": 255,
    "g": 180,
    "b": 200,
    "c": 100,
    "w": 50,
    "x": 0.406,
    "y": 0.301,
    "h": 344.0,
    "s": 29.412
  },
  "effect": "colorloop",
  "state": "ON",
  "transition": 2,
}
```

## JSON 模式（JSON schema）- 配置

在理想情况下，MQTT 设备会有一个状态主题来发布状态变化。如果这些消息以 RETAIN 标志发布，MQTT 灯将在订阅后立即收到状态更新，并以正确的状态启动。否则，灯的初始状态将为关闭。

当状态主题不可用时，灯将以乐观（optimistic）模式工作。在此模式下，灯会在每条命令之后立即改变状态。否则，灯将等待来自设备的状态确认（来自 `state_topic` 的消息）。

即使状态主题可用，也可以强制使用乐观模式。如果灯运行不正常，可以尝试启用它。

{% include integrations/mqtt_config_methods.md item="JSON light" platform="light" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: json
      command_topic: "home/rgb1/set"
```

{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的载荷（payload）。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的载荷（payload）。
      required: false
      type: string
      default: offline
    topic:
      description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题。不得与 `availability` 一起使用。
  required: false
  type: string
brightness:
  description: 定义当支持 `rgb`、`rgbw` 或 `rgbww` 颜色模式时，灯是否支持亮度的标志。
  required: false
  type: boolean
  default: false
brightness_scale:
  description: "定义 MQTT 设备的最大亮度值（即 100%）。"
  required: false
  type: integer
  default: 255
color_temp_kelvin:
  description: "当设置为 `true` 时，`command_topic` 将以开尔文（Kelvin）为单位发布颜色模式更新，并且 `state_topic` 将以开尔文为单位处理状态更新。默认情况下，`color_temp` 值会在 mired 和开尔文之间相互转换。"
  required: false
  type: boolean
  default: false
command_topic:
  description: 用于发布更改灯状态命令的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`light.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。当设置为 `true` 时，实体立即启用并可用。当设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的载荷的编码。设置为 `""` 可禁用对传入载荷的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
effect:
  description: 定义灯是否支持效果的标志。
  required: false
  type: boolean
  default: false
effect_list:
  description: 灯支持的效果列表。
  required: false
  type: [string, list]
flash:
  description: 定义灯是否支持闪烁功能的标志。
  required: false
  type: boolean
  default: true
flash_time_long:
  description: “长”闪烁的持续时间（以秒为单位）。
  required: false
  type: integer
  default: 10
flash_time_short:
  description: “短”闪烁的持续时间（以秒为单位）。
  required: false
  type: integer
  default: 2
group:
  description: 成员灯实体的唯一 ID 列表。如果灯实体代表一个灯组，请设置此项。
  required: false
  type: list
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收的消息中提取 JSON 字典。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 订阅主题。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
max_kelvin:
  description: 以开尔文（Kelvin）为单位的最大色温。
  required: false
  type: integer
  default: 6535
max_mireds:
  description: 以 mired 为单位的最大色温。
  required: false
  type: integer
message_expiry_interval:
  description: "控制从 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
  required: false
  type: map
  keys:
    days:
      description: "为离线订阅者排队或保留已发布消息的天数。"
      required: false
      type: integer
    hours:
      description: "为离线订阅者排队或保留已发布消息的小时数。"
      required: false
      type: integer
    minutes:
      description: "为离线订阅者排队或保留已发布消息的分钟数。"
      required: false
      type: integer
    seconds:
      description: "为离线订阅者排队或保留已发布消息的秒数。"
      required: false
      type: integer
min_kelvin:
  description: 以开尔文（Kelvin）为单位的最小色温。
  required: false
  type: integer
  default: 2000
min_mireds:
  description: 以 mired 为单位的最小色温。
  required: false
  type: integer
name:
  description: 灯的名称。
  required: false
  type: string
  default: MQTT JSON Light
optimistic:
  description: 定义灯是否以乐观（optimistic）模式工作的标志。
  required: false
  type: boolean
  default: "`true` if no state topic defined, else `false`."
payload_available:
  description: 表示可用状态的载荷（payload）。
  required: false
  type: string
  default: online
payload_not_available:
  description: 表示不可用状态的载荷（payload）。
  required: false
  type: string
  default: offline
platform:
  description: 必须为 `light`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有 retain 标志。
  required: false
  type: boolean
  default: false
schema:
  description: 要使用的模式。必须为 `json` 以选择 JSON 模式。
  required: false
  type: string
  default: basic
state_topic:
  description: '用于接收 JSON 格式状态更新的 MQTT 订阅主题。JSON 载荷可能包含以下元素：`"state"`：`"ON"` 表示灯已开启，`"OFF"` 表示灯已关闭，`null` 表示状态为 `unknown`；`"color_mode"`：`supported_color_modes` 之一；`"color"`：包含颜色属性的字典*；`"brightness"`：亮度；`"color_temp"`：色温；`"effect"`：灯的效果。'
  required: false
  type: string
supported_color_modes:
  description: 灯支持的颜色模式列表。可能的颜色模式有 `onoff`、`brightness`、`color_temp`、`hs`、`xy`、`rgb`、`rgbw`、`rgbww`、`white`。请注意，如果使用 `onoff` **或** `brightness`，它们必须是列表中_唯一_的值。
  required: false
  type: list
transition:
  description: 定义灯是否支持过渡（transition）功能的标志。
  required: false
  type: boolean
  default: true
unique_id:
   description: 唯一标识此灯的 ID。如果两个灯具有相同的唯一 ID，Home Assistant 将引发异常。在与基于设备的发现一起使用时必需。
   required: false
   type: string
visible_by_default:
  description: 控制此实体是否默认可见。当设置为 false 时，该实体将被隐藏，并且不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
white_scale:
  description: "定义 MQTT 设备的最大白色级别（即 100%）。在将灯设置为白色模式时使用。"
  required: false
  type: integer
  default: 255
{% endconfiguration %}

*JSON 状态载荷中的 `color` 属性字典应根据 `color_mode` 包含以下键：

- `hs`：
  - `h`：色调（hue）值
  - `s`：饱和度（saturation）值
- `xy`：
  - `x`：X 颜色值
  - `y`：Y 颜色值
- `rgb`：
  - `r`：红色值
  - `g`：绿色值
  - `b`：蓝色值
- `rgbw`：
  - `r`：红色值
  - `g`：绿色值
  - `b`：蓝色值
  - `w`：白色值
- `rgbww`：
  - `r`：红色值
  - `g`：绿色值
  - `b`：蓝色值
  - `c`：冷白色值
  - `w`：暖白色值

有关不同颜色、颜色模式和取值范围的更多详细信息，[可在此处找到](/home-assistant/integrations/light/)。

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

{% note %}
在 `state_topic` 消息中，RGB、XY 和 HSV 不能同时使用。请确保状态 MQTT 载荷的 "color" 部分中只包含一种颜色模型。
{% endnote %}

## JSON 模式（JSON schema）- 示例
在本节中，您可以找到一些使用此传感器的实际示例。

### 亮度与 RGB 支持

要在您的安装中启用具有亮度和 RGB 支持的灯，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: json
      name: mqtt_json_light_1
      state_topic: "home/rgb1"
      command_topic: "home/rgb1/set"
      brightness: true
      supported_color_modes: ["rgb"]
```

### 亮度但无 RGB 支持

要在您的安装中启用具有亮度（但不支持颜色）的灯，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: json
      name: mqtt_json_light_1
      state_topic: "home/rgb1"
      command_topic: "home/rgb1/set"
      brightness: true
      supported_color_modes: ["brightness"]
```

### 亮度缩放

要启用使用非 8 位亮度刻度的灯，可以添加 `brightness_scale` 选项来表示“完全开启”的值：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: json
      name: mqtt_json_light_1
      state_topic: "home/light"
      command_topic: "home/light/set"
      brightness: true
      brightness_scale: 4095
      supported_color_modes: ["brightness"]
```

然后，Home Assistant 会在与设备之间收发消息时转换其 8 位数值：

```json
{
  "brightness": 4095,
  "state": "ON"
}
```

### HS 颜色

要使用以色相+饱和度作为颜色模型的灯，请在平台配置中将 `supported_color_modes` 设置为 `["hs"]`：

```yaml
mqtt:
  - light:
      schema: json
      name: mqtt_json_hs_light
      state_topic: "home/light"
      command_topic: "home/light/set"
      supported_color_modes: ["hs"]
```

Home Assistant 期望色相值在 0 到 360 的范围内，饱和度值按 0 到 100 缩放。例如，以下是一种蓝色色调：

```json
{
  "state": "ON",
  "color_mode": "hs",
  "color": {
    "h": 24.0,
    "s": 100.0
  }
}
```

### 亮度与 RGBW 支持

要在您的安装中启用具有亮度、RGB 支持以及独立白色通道（RGBW）的灯，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: json
      name: mqtt_json_light_1
      state_topic: "home/rgbw1"
      command_topic: "home/rgbw1/set"
      brightness: true
      supported_color_modes: ["rgbw"]
```

## 实现方案

- 使用此平台和 ESP8266 微控制器实现自定义灯光的完整示例可以在[这里](https://github.com/corbanmailloux/esp-mqtt-rgb-led)找到。它支持开/关、亮度、过渡、RGB 颜色和闪烁。

- 还有一个从上述仓库分叉出来的实现，它支持所有相同的功能，但专为在 NodeMCU V3 上使用 FastLED 的可寻址 LED 灯带而设计，可以在[这里](https://github.com/JammyDodger231/nodemcu-mqtt-rgb-led)找到。

- [McLighting](https://github.com/toblum/McLighting) 是另一个用于 WS2812 可寻址 LED 的 ESP8266 固件。

- [MQTT JSON Light](https://github.com/mertenats/Open-Home-Automation/tree/master/ha_mqtt_rgbw_light_with_discovery) 是另一个用于 ESP8266 的实现，包含 [MQTT 自动发现](/home-assistant/integrations/mqtt/#mqtt-discovery)。

- [ESPHome](https://esphome.io) 为基于 MQTT 的安装实现了 JSON 模式，并支持 [MQTT 自动发现](/home-assistant/integrations/mqtt/#mqtt-discovery)。

- [AiLight](https://github.com/stelgenhof/AiLight) 是一款适用于 Ai-Thinker（及同等产品）RGBW WiFi 灯泡的自定义固件，该灯泡板载 ESP8266 并由 MY9291 LED 驱动器控制。它实现了 [MQTT JSON 灯](/home-assistant/integrations/light.mqtt)平台，支持开/关、RGBW 颜色、亮度、色温、闪烁和过渡。它还包含 [MQTT 自动发现](/home-assistant/integrations/mqtt/#mqtt-discovery)），并且启用了 MQTT 遗嘱消息（Last Will and Testament）。

- [h801-mqtt-json](https://github.com/starkillerOG/h801-mqtt-json) 是一款适用于 H801 LED 调光器的自定义固件，H801 是一款用于 12V LED 灯带的 5 通道（RGBWWCW）WiFi LED 灯带控制器。该固件旨在控制 H801 的 5 个通道，以同时控制一条 RGB 灯带和一条暖白/冷白灯带，例如 5050 RGB LED 灯带和 5025 双白光灯带。它实现了 [MQTT JSON 灯](/home-assistant/integrations/light.mqtt)平台，支持开/关、RGBW 颜色（RGB 灯带）、亮度、色温（冷白/暖白灯带）和过渡。

## 模板模式

使用模板模式（template schema）的 `mqtt` 灯平台让您可以控制支持 MQTT 的灯，该灯在命令主题上接收命令，并可选择在状态主题上发送状态更新。
它与格式无关，因此您可以使用任何想要的数据格式（例如字符串或 JSON），只需通过模板进行配置即可。

此模式支持开/关、亮度、RGB 颜色、XY 颜色、HS 颜色、色温、过渡、短/长闪烁和效果。

## 模板模式 - 配置

在理想情况下，MQTT 设备会有一个状态主题来发布状态变化。如果这些消息以 RETAIN 标志发布，MQTT 灯将在订阅后立即收到状态更新，并以正确的状态启动。否则，灯的初始状态将为关闭。

当状态主题不可用时，灯将以乐观模式（optimistic mode）工作。在此模式下，灯会在每条命令之后立即改变状态。否则，灯将等待来自设备的状态确认（来自 `state_topic` 的消息）。

即使状态主题可用，也可以强制使用乐观模式。如果灯运行不正常，可以尝试启用它。

{% include integrations/mqtt_config_methods.md item="template light" platform="light" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: template
      command_topic: "home/rgb1/set"
      command_on_template: "on"
      command_off_template: "off"
```

{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的载荷。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的载荷。
      required: false
      type: string
      default: offline
    topic:
      description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。
  required: false
  type: string
blue_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取蓝色。模板的预期结果是一个 0-255 范围内的整数。"
  required: false
  type: template
brightness_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取亮度。模板的预期结果是一个 0-255 范围内的整数。"
  required: false
  type: template
color_temp_kelvin:
  description: "当设置为 `true` 时，`command_topic` 将以开尔文为单位发布颜色模式更新，并且 `state_topic` 将以开尔文为单位处理状态更新。未设置时，`color_temp` 值将转换为 mired。"
  required: false
  type: boolean
  default: false
color_temp_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取色温。模板的预期结果是一个整数。如果 `color_temp_kelvin` 为 `true`，则预期值为开尔文，否则预期为 mired。"
  required: false
  type: template
command_off_template:
  description: 用于*关闭*状态变化的[模板](/home-assistant/docs/templating/where-to-use/#mqtt)。可用变量：`state` 和 `transition`。
  required: true
  type: template
command_on_template:
  description: 用于*开启*状态变化的[模板](/home-assistant/docs/templating/where-to-use/#mqtt)。可用变量：`state`、`brightness`、`color_temp`、`red`、`green`、`blue`、`hue`、`sat`、`flash`、`transition` 和 `effect`。值 `red`、`green`、`blue`、`brightness` 以 0-255 范围内的整数提供。`hue` 的值以 0-360 范围内的浮点数提供。`sat` 的值以 0-100 范围内的浮点数提供。`color_temp` 的值以表示 mired 的整数提供，如果 `color_temp_kelvin` 为 `true`，则以开尔文为单位。
  required: true
  type: template
command_topic:
  description: 用于发布更改灯状态命令的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`light.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的载荷的编码。设置为 `""` 可禁用对传入载荷的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
effect_list:
  description: 可能的效果列表。
  required: false
  type: [string, list]
effect_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取效果。"
  required: false
  type: template
green_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取绿色。模板的预期结果是一个 0-255 范围内的整数。"
  required: false
  type: template
group:
  description: 成员灯实体的唯一 ID 列表。如果灯实体代表一个灯组，请设置此项。
  required: false
  type: list
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收的消息中提取 JSON 字典。使用示例可以在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。使用示例可以在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
max_kelvin:
  description: 以开尔文为单位的最大色温。
  required: false
  type: integer
  default: 6535
max_mireds:
  description: 以 mired 为单位的最大色温。
  required: false
  type: integer
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理上为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的预期值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
  required: false
  type: map
  keys:
    days:
      description: "为离线订阅者排队或保留已发布消息的天数。"
      required: false
      type: integer
    hours:
      description: "为离线订阅者排队或保留已发布消息的小时数。"
      required: false
      type: integer
    minutes:
      description: "为离线订阅者排队或保留已发布消息的分钟数。"
      required: false
      type: integer
    seconds:
      description: "为离线订阅者排队或保留已发布消息的秒数。"
      required: false
      type: integer
min_kelvin:
  description: 以开尔文为单位的最小色温。
  required: false
  type: integer
  default: 2000
min_mireds:
  description: 以 mired 为单位的最小色温。
  required: false
  type: integer
name:
  description: 灯的名称。
  required: false
  type: string
  default: MQTT Template Light
optimistic:
  description: 定义灯是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "`true` if no state topic or state template is defined, else `false`."
payload_available:
  description: 表示可用状态的载荷。
  required: false
  type: string
  default: online
payload_not_available:
  description: 表示不可用状态的载荷。
  required: false
  type: string
  default: offline
platform:
  description: 必须为 `light`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
red_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取红色。模板的预期结果是一个 0-255 范围内的整数。"
  required: false
  type: template
schema:
  description: 要使用的模式。必须为 `template` 以选择模板模式。
  required: false
  type: string
  default: basic
state_template:
  description: "[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态载荷值中提取状态。"
  required: false
  type: template
state_topic:
  description: 用于接收状态更新的 MQTT 主题。"None" 载荷会将状态重置为 `unknown`。空载荷将被忽略。
  required: false
  type: string
unique_id:
   description: 唯一标识此灯的 ID。如果两个灯具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时必需。
   required: false
   type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 模板模式 - 示例
在本节中，您可以找到一些使用此灯的实际示例。

### 简单字符串负载

对于格式为 `state,brightness,r-g-b,h-s`（例如 `on,255,255-255-255,360-100`）的简单字符串负载，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: template
      command_topic: "home/rgb1/set"
      state_topic: "home/rgb1/status"
      command_on_template: "on,{{ brightness|d }},{{ red|d }}-{{ green|d }}-{{ blue|d }},{{ hue|d }}-{{ sat|d }}"
      command_off_template: "off"
      state_template: "{{ value.split(',')[0] }}"  # must return `on` or `off`
      brightness_template: "{{ value.split(',')[1] }}"
      red_template: "{{ value.split(',')[2].split('-')[0] }}"
      green_template: "{{ value.split(',')[2].split('-')[1] }}"
      blue_template: "{{ value.split(',')[2].split('-')[2] }}"
```

### JSON 负载

对于格式为 `{"state": "on", "brightness": 255, "color": [255, 255, 255], "effect": "rainbow"}` 的 JSON 负载，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: template
      effect_list:
        - rainbow
        - colorloop
      command_topic: "home/rgb1/set"
      state_topic: "home/rgb1/status"
      command_on_template: >
        {"state": "on"
        {%- if brightness is defined -%}
        , "brightness": {{ brightness }}
        {%- endif -%}
        {%- if red is defined and green is defined and blue is defined -%}
        , "color": [{{ red }}, {{ green }}, {{ blue }}]
        {%- endif -%}
        {%- if hue is defined and sat is defined -%}
        , "huesat": [{{ hue }}, {{ sat }}]
        {%- endif -%}
        {%- if effect is defined -%}
        , "effect": "{{ effect }}"
        {%- endif -%}
        }
      command_off_template: '{"state": "off"}'
      state_template: '{{ value_json.state }}'
      brightness_template: '{{ value_json.brightness }}'
      red_template: '{{ value_json.color[0] }}'
      green_template: '{{ value_json.color[1] }}'
      blue_template: '{{ value_json.color[2] }}'
      effect_template: '{{ value_json.effect }}'
```

### CCT 灯（亮度和色温）

此示例来自工作在白光模式下的 Shelly RGBW 灯泡的配置。
`max_mireds` 和 `min_mireds` 将色温边界设置为 3000K - 6500K。请注意，`command_on_template` 中应用了相同的限制，但这次单位是开尔文。这是由于从 mired 转换为开尔文时，会导致超出设备接受的边界值。
该代码还确保亮度刻度在 0-100（设备要求）和 0-255（Home Assistant 要求）之间进行双向转换。
请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
mqtt:
  - light:
      schema: template
      name: "Bulb-white"
      command_topic: "shellies/bulb/color/0/set"
      state_topic: "shellies/bulb/color/0/status"
      availability_topic: "shellies/bulb/online"
      command_on_template: >
        {"turn": "on", "mode": "white"
        {%- if brightness is defined -%}
        , "brightness": {{brightness | float | multiply(0.39215686) | round(0)}}
        {%- endif -%}
        {%- if color_temp is defined -%}
        , "temp": {{ [[(1000000 / color_temp | float) | round(0), 3000] | max, 6500] | min }}
        {%- endif -%}
        }
      command_off_template: '{"turn":"off", "mode": "white"}'
      state_template: "{% if value_json.ison and value_json.mode == 'white' %}on{% else %}off{% endif %}"
      brightness_template: "{{ value_json.brightness | float | multiply(2.55) | round(0) }}"
      color_temp_template: "{{ (1000000 / value_json.temp | float) | round(0) }}"
      payload_available: "true"
      payload_not_available: "false"
      max_mireds: 334
      min_mireds: 153
      qos: 1
      retain: false
      optimistic: false  
```

### 模板模式 - 不支持亮度或颜色

如果您不需要亮度、颜色或效果支持，只需省略相应的配置部分即可。
