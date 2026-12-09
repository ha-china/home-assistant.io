---
title: "MQTT 加湿器"
description: "如何将 MQTT 加湿器集成到 Home Assistant 的说明。"
ha_release: 2021.8
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 加湿器**{% term integration %} 集成让您可以控制支持 MQTT 的加湿器。

## 配置

在理想情况下，MQTT 设备会有一个 `state_topic` 用于发布状态变化。如果这些消息带有 `RETAIN` 标志发布，MQTT 加湿器在订阅后会立即收到状态更新，并以正确的状态启动。否则，加湿器的初始状态将为 `unknown`。MQTT 设备可以使用 `None` 负载将当前状态重置为 `unknown`。

当 `state_topic` 不可用时，加湿器将以乐观（optimistic）模式工作。在此模式下，加湿器会在每条命令后立即改变状态。否则，加湿器将等待来自设备的状态确认（来自 `state_topic` 的消息）。在乐观模式下，初始状态被设置为 `False` / `off`。

即使 `state_topic` 可用，也可以强制使用乐观模式。如果您遇到加湿器运行不正确的情况，请尝试启用它。

{% include integrations/mqtt_config_methods.md item="humidifier" platform="humidifier" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - humidifier:
      command_topic: "bedroom_humidifier/on/set"
      target_humidity_command_topic: "bedroom_humidifier/humidity/set"
```

{% configuration %}
action_template:
  description: 用于渲染在 `action_topic` 上接收到的值的模板。
  required: false
  type: template
action_topic:
  description: >-
    用于订阅当前动作变化的 MQTT 主题。
    有效值：`off`、`humidifying`、`drying`、`idle`
  required: false
  type: string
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
current_humidity_template:
  description: 用于渲染在 `current_humidity_topic` 上接收到的值的模板。
  required: false
  type: template
current_humidity_topic:
  description: 用于监听当前湿度的 MQTT 主题。接收到的 `"None"` 值将重置当前湿度。空值（`'''`）将被忽略。
  required: false
  type: string
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的负载。
  required: false
  type: template
command_topic:
  description: 用于发布命令以改变加湿器状态的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`humidifier.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: MQTT 设备的[设备类别](/home-assistant/integrations/humidifier/#device-class)。必须是 `humidifier`、`dehumidifier` 或 `null`。
  required: false
  type: string
  default: humidifier
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的编码。设置为 `""` 可禁用对接收负载的解码。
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
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于订阅接收 JSON 字典负载并将其设置为传感器属性的 MQTT 主题。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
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
max_humidity:
  description: 可设置的最小目标湿度百分比。
  required: false
  type: float
  default: 100
min_humidity:
  description: 可设置的最大目标湿度百分比。
  required: false
  type: float
  default: 0
name:
  description: 加湿器的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT humidifier
optimistic:
  description: 定义加湿器是否以乐观模式工作的标志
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
  description: 表示停止状态的负载。
  required: false
  type: string
  default: "OFF"
payload_on:
  description: 表示运行状态的负载。
  required: false
  type: string
  default: "ON"
payload_reset_humidity:
  description: 一个特殊的负载，当在 `target_humidity_state_topic` 上接收到时，会将 `target_humidity` 状态属性重置为 `unknown` 状态。当在 `current_humidity_topic` 上接收到时，将重置当前湿度状态。
  required: false
  type: string
  default: '"None"'
payload_reset_mode:
  description: 一个特殊的负载，当在 `mode_state_topic` 上接收到时，会将 `mode` 状态属性重置为 `unknown` 状态。
  required: false
  type: string
  default: '"None"'
target_humidity_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `target_humidity_command_topic` 的负载。
  required: false
  type: template
target_humidity_command_topic:
  description: 用于发布命令以基于百分比改变加湿器目标湿度状态的 MQTT 主题。
  required: true
  type: string
target_humidity_state_topic:
  description: 用于订阅接收加湿器目标湿度的 MQTT 主题。
  required: false
  type: string
target_humidity_state_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取加湿器 `target_humidity` 状态的值。
  required: false
  type: template
mode_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `mode_command_topic` 的负载。
  required: false
  type: template
mode_command_topic:
  description: 用于发布命令以改变加湿器 `mode` 的 MQTT 主题。此属性必须与 `modes` 属性一起配置。
  required: false
  type: string
mode_state_topic:
  description: 用于订阅接收加湿器 `mode` 的 MQTT 主题。
  required: false
  type: string
mode_state_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取加湿器 `mode` 状态的值。
  required: false
  type: template
modes:
  description: 此加湿器可运行的可用模式列表。常见示例包括 `normal`、`eco`、`away`、`boost`、`comfort`、`home`、`sleep`、`auto` 和 `baby`。这些示例提供内置翻译，但也允许其他自定义模式。此属性必须与 `mode_command_topic` 属性一起配置。
  required: false
  type: [list]
  default: []
platform:
  description: 必须为 `humidifier`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留（retain）标志。
  required: false
  type: boolean
  default: true
state_topic:
  description: 用于订阅接收状态更新的 MQTT 主题。"None" 负载会将状态重置为 `unknown`。空负载将被忽略。有效的状态负载为 `OFF` 和 `ON`。可以通过 `payload_off` 和 `payload_on` 配置选项设置自定义的 `OFF` 和 `ON` 值。
  required: false
  type: string
state_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态中提取值。"
  required: false
  type: template
unique_id:
  description: 唯一标识此加湿器的 ID。如果两个加湿器具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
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

## 示例

在本节中，您可以找到一些如何使用此加湿器的实际示例。

### 完整配置

下面的示例展示了包含模式的 MQTT 加湿器的完整配置。

```yaml
# Example configuration.yaml
mqtt:
  - humidifier:
      name: "Bedroom humidifier"
      device_class: "humidifier"
      state_topic: "bedroom_humidifier/on/state"
      action_topic: "bedroom_humidifier/action"
      command_topic: "bedroom_humidifier/on/set"
      current_humidity_topic: "bedroom_humidifier/humidity/current"
      target_humidity_command_topic: "bedroom_humidifier/humidity/set"
      target_humidity_state_topic: "bedroom_humidifier/humidity/state"
      mode_state_topic: "bedroom_humidifier/mode/state"
      mode_command_topic: "bedroom_humidifier/preset/preset_mode"
      modes:
        - "normal"
        - "eco"
        - "away"
        - "boost"
        - "comfort"
        - "home"
        - "sleep"
        - "auto"
        - "baby"
      qos: 0
      payload_on: "true"
      payload_off: "false"
      min_humidity: 30
      max_humidity: 80
```
