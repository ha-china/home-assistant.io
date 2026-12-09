---
title: "MQTT 开关"
description: "有关如何将 MQTT 开关集成到 Home Assistant 的说明。"
ha_release: 0.7
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 开关**（MQTT Switch）{% term integration %} 让您可以控制支持 MQTT 的开关。

## 配置

在理想情况下，MQTT 设备会有一个 `state_topic` 用于发布状态变化。如果这些消息以 `RETAIN` 标志发布，MQTT 开关在订阅后会立即收到状态更新，并以正确的状态启动。否则，开关的初始状态将为 `unknown`。MQTT 设备可以使用 `None` 负载将当前状态重置为 `unknown`。

当 `state_topic` 不可用时，开关将以乐观模式（optimistic mode）工作。在此模式下，开关会在每条命令之后立即改变状态。否则，开关将等待来自设备的状态确认（来自 `state_topic` 的消息）。在乐观模式下，初始状态被设置为 `False` / `off`。

即使 `state_topic` 可用，也可以强制启用乐观模式。如果遇到开关操作不正确的情况，可以尝试启用它。

{% include integrations/mqtt_config_methods.md item="switch" platform="switch" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - switch:
      command_topic: "home/bedroom/switch1/set"
```

{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题订阅列表。不得与 `availability_topic` 一起使用。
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
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 订阅用于接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。
  required: false
  type: string
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的负载。开关命令模板接受 `value` 参数。`value` 参数将包含 `payload_on` 或 `payload_off` 的配置值。
  required: false
  type: template
command_topic:
  description: 用于发布命令以改变开关状态的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`switch.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字来创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 开关的[类型/类别](/home-assistant/integrations/switch/#device-class)，用于设置前端的图标。`device_class` 可以为 `null`。
  required: false
  type: device_class
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。被禁用的实体没有状态，并且在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布的消息所使用的编码。设置为 `""` 可禁用对传入负载的解码。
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
group:
  description: 成员开关实体的唯一 ID 列表。如果该开关实体表示一个开关组，则设置此项。
  required: false
  type: list
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅用于接收 JSON 字典负载并将其设置为传感器属性的 MQTT 主题。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留多长时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
name:
  description: 显示此开关时使用的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Switch
optimistic:
  description: 定义开关是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "如果未定义 `state_topic` 则为 `true`，否则为 `false`。"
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
  description: 表示 `off` 状态的负载。如果指定，将同时用于与 `state_topic` 中的值进行比较（详情参见 `value_template` 和 `state_off`）以及作为 `off` 命令发送到 `command_topic`。
  required: false
  type: string
  default: "OFF"
payload_on:
  description: 表示 `on` 状态的负载。如果指定，将同时用于与 `state_topic` 中的值进行比较（详情参见 `value_template` 和 `state_on`）以及作为 `on` 命令发送到 `command_topic`。
  required: false
  type: string
  default: "ON"
platform:
  description: 必须为 `switch`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 等级。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留（retain）标志。
  required: false
  type: boolean
  default: false
state_off:
  description: 表示 `off` 状态的负载。当 `state_topic` 中表示 `off` 状态的值与发送到 `command_topic` 以将设备置为 `off` 的值不同时使用。
  required: false
  type: string
  default: "如果定义了 `payload_off` 则为其值，否则为 `OFF`"
state_on:
  description: 表示 `on` 状态的负载。当 `state_topic` 中表示 `on` 状态的值与发送到 `command_topic` 以将设备置为 `on` 的值不同时使用。
  required: false
  type: string
  default: "如果定义了 `payload_on` 则为其值，否则为 `ON`"
state_topic:
  description: 订阅用于接收状态更新的 MQTT 主题。"None" 负载会将状态重置为 `unknown`。空负载会被忽略。默认情况下，有效的状态负载为 `OFF` 和 `ON`。接受的负载可以通过 `payload_off` 和 `payload_on` 配置选项覆盖。
  required: false
  type: string
unique_id:
  description: 唯一标识此开关设备的 ID。如果两个开关具有相同的唯一 ID，Home Assistant 将抛出异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `state_topic` 中提取设备的状态。为了确定开关的状态，该模板的结果将与 `state_on` 和 `state_off` 进行比较。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 示例

在本节中，您将找到一些关于如何使用此传感器的实际示例。

### 完整配置

下面的示例展示了一个开关的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - switch:
      unique_id: bedroom_switch
      name: "Bedroom Switch"
      state_topic: "home/bedroom/switch1"
      command_topic: "home/bedroom/switch1/set"
      availability:
        - topic: "home/bedroom/switch1/available"
      payload_on: "ON"
      payload_off: "OFF"
      state_on: "ON"
      state_off: "OFF"
      optimistic: false
      qos: 0
      retain: true
```

作为验证，您可以使用随 `mosquitto` 附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。这使您可以手动操作您的开关。首先，我们可以模拟为开关发送的可用性消息：

```bash
mosquitto_pub -h 127.0.0.1 -t home/bedroom/switch1/available -m "online"
```

我们可以通过发布 `ON` 命令消息来模拟打开开关：

```bash
mosquitto_pub -h 127.0.0.1 -t home/bedroom/switch1/set -m "ON"
```

最后，我们可以模拟开关向 Home Assistant 报告已改变的状态：

```bash
mosquitto_pub -h 127.0.0.1 -t home/bedroom/switch1 -m "ON"
```

### 使用 ESPEasy 设置设备的状态

假设您已经为您的 ESP8266 设备刷入了 [ESPEasy](https://github.com/letscontrolit/ESPEasy)。在 "Config" 下为您的设备设置了一个名称（"Unit Name:"）（此处为 "bathroom"）。已存在一个使用 "OpenHAB MQTT" 协议的 MQTT "Controller" 配置，并且条目（"Controller Subscribe:" 和 "Controller Publish:"）已根据您的需求进行了调整。在此示例中，主题以 "home" 为前缀。无需进一步配置，因为可以直接通过 MQTT 控制 [GPIO](https://espeasy.readthedocs.io/en/latest/Controller/C005.html)。

您可以手动使用 `mosquitto_pub` 或其他 MQTT 工具将引脚 13 设置为高电平：

```bash
mosquitto_pub -h 127.0.0.1 -t home/bathroom/gpio/13 -m "1"
```

配置将如下例所示：

```yaml
# Example configuration.yaml entry
mqtt:
  - switch:
      name: bathroom
      state_topic: "home/bathroom/gpio/13"
      command_topic: "home/bathroom/gpio/13"
      payload_on: "1"
      payload_off: "0"
```
