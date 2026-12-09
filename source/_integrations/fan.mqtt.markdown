---
title: "MQTT 风扇"
description: "如何将 MQTT 风扇集成到 Home Assistant 的说明。"
ha_release: 0.27
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 风扇** {% term integration %} 集成让您可以控制支持 MQTT 的风扇。

## 配置

在理想情况下，MQTT 设备会有一个 `state_topic` 用于发布状态变化。如果这些消息以 `RETAIN` 标志发布，MQTT 风扇将在订阅后立即收到状态更新，并以正确的状态启动。否则，风扇的初始状态将为 `unknown`。MQTT 设备可以使用 `None` 负载将当前状态重置为 `unknown`。

当 `state_topic` 不可用时，风扇将以乐观模式（optimistic mode）工作。在此模式下，风扇会在每条命令之后立即改变状态。否则，风扇将等待来自设备的状态确认（来自 `state_topic` 的消息）。在乐观模式下，初始状态被设置为 `False` / `off`。

即使 `state_topic` 可用，也可以强制启用乐观模式。如果您遇到风扇运行不正确的情况，请尝试启用它。

{% include integrations/mqtt_config_methods.md item="fan" platform="fan" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - fan:
      command_topic: "bedroom_fan/on/set"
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
      description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题。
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
  description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题。不得与 `availability` 一起使用。
  required: false
  type: string
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的负载。
  required: false
  type: template
command_topic:
  description: 用于发布命令以改变风扇状态的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`fan.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的负载的编码方式。设置为 `""` 可禁用对传入负载的解码。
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
  description: 成员风扇实体的唯一 ID 列表。如果该风扇实体代表一个风扇组，请设置此项。
  required: false
  type: list
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典负载并将其设置为传感器属性的 MQTT 订阅主题。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 风扇的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Fan
optimistic:
  description: 定义风扇是否以乐观模式工作的标志
  required: false
  type: boolean
  default: "如果未定义状态主题则为 `true`，否则为 `false`。"
direction_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `direction_command_topic` 的负载。
  required: false
  type: template
direction_command_topic:
  description: 用于发布命令以改变方向状态的 MQTT 主题。
  required: false
  type: string
direction_state_topic:
  description: 用于接收方向状态更新的 MQTT 订阅主题。
  required: false
  type: string
direction_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从方向中提取值。"
  required: false
  type: template
oscillation_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `oscillation_command_topic` 的负载。
  required: false
  type: template
oscillation_command_topic:
  description: 用于发布命令以改变摆动状态的 MQTT 主题。
  required: false
  type: string
oscillation_state_topic:
  description: 用于接收摆动状态更新的 MQTT 订阅主题。
  required: false
  type: string
oscillation_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从摆动中提取值。"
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
payload_oscillation_off:
  description: 表示摆动关闭状态的负载。
  required: false
  type: string
  default: oscillate_off
payload_oscillation_on:
  description: 表示摆动开启状态的负载。
  required: false
  type: string
  default: oscillate_on
payload_reset_percentage:
  description: 一个特殊的负载，当在 `percentage_state_topic` 上收到时，会将 `percentage` 状态属性重置为 `unknown`。
  required: false
  type: string
  default: '"None"'
payload_reset_preset_mode:
  description: 一个特殊的负载，当在 `preset_mode_state_topic` 上收到时，会将 `preset_mode` 状态属性重置为 `unknown`。
  required: false
  type: string
  default: '"None"'
percentage_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `percentage_command_topic` 的负载。
  required: false
  type: template
percentage_command_topic:
  description: 用于发布命令以基于百分比设置改变风扇速度状态的 MQTT 主题。该值应在 `speed_range_min` 到 `speed_range_max` 的范围内。
  required: false
  type: string
percentage_state_topic:
  description: 用于接收风扇速度状态的 MQTT 订阅主题。这是一个在 `speed_range_min` 到 `speed_range_max` 范围内的值。
  required: false
  type: string
percentage_value_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `percentage_state_topic` 上接收到的负载中提取 `percentage` 值。
  required: false
  type: template
platform:
  description: 必须为 `fan`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
preset_mode_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `preset_mode_command_topic` 的负载。
  required: false
  type: template
preset_mode_command_topic:
  description: 用于发布命令以改变预设模式的 MQTT 主题。
  required: false
  type: string
preset_mode_state_topic:
  description: 用于接收基于预设的风扇速度的 MQTT 订阅主题。
  required: false
  type: string
preset_mode_value_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `preset_mode_state_topic` 上接收到的负载中提取 `preset_mode` 值。
  required: false
  type: template
preset_modes:
  description: 此风扇能够运行的预设模式列表。常见示例包括 `auto`、`smart`、`whoosh`、`eco` 和 `breeze`。
  required: false
  type: [list]
  default: []
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留标志。
  required: false
  type: boolean
  default: true
speed_range_max:
  description: 数字输出范围的最大值（代表 100%）。`percentage_step` 由 `100` 除以速度范围内的速度数量定义。
  required: false
  type: integer
  default: 100
speed_range_min:
  description: 数字输出范围的最小值（不包括 `off`，因此 `speed_range_min` - `1` 代表 0%）。`percentage_step` 由 `100` 除以速度范围内的速度数量定义。
  required: false
  type: integer
  default: 1
state_topic:
  description: 用于接收状态更新的 MQTT 订阅主题。"None" 负载会将状态重置为 `unknown`。空负载将被忽略。默认情况下，有效的状态负载为 `OFF` 和 `ON`。接受的负载可以通过 `payload_off` 和 `payload_on` 配置选项覆盖。
  required: false
  type: string
state_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从状态中提取值。"
  required: false
  type: template
unique_id:
  description: 唯一标识此风扇的 ID。如果两个风扇具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，该实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}

请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。

{% endimportant %}

## 示例

在本节中，您可以找到一些如何使用此风扇的实际示例。

### 完整配置

下面的示例展示了使用百分比和预设模式的 MQTT 风扇的完整配置。
速度范围内有 10 个速度档位，因此 `percentage_step` = 100 / 10 档 = 10.0%。

```yaml
# Example using percentage based speeds with preset modes configuration.yaml
mqtt:
  - fan:
      name: "Bedroom Fan"
      state_topic: "bedroom_fan/on/state"
      command_topic: "bedroom_fan/on/set"
      direction_state_topic: "bedroom_fan/direction/state"
      direction_command_topic: "bedroom_fan/direction/set"
      oscillation_state_topic: "bedroom_fan/oscillation/state"
      oscillation_command_topic: "bedroom_fan/oscillation/set"
      percentage_state_topic: "bedroom_fan/speed/percentage_state"
      percentage_command_topic: "bedroom_fan/speed/percentage"
      preset_mode_state_topic: "bedroom_fan/preset/preset_mode_state"
      preset_mode_command_topic: "bedroom_fan/preset/preset_mode"
      preset_modes:
        -  "auto"
        -  "smart"
        -  "whoosh"
        -  "eco"
        -  "breeze"
      qos: 0
      payload_on: "true"
      payload_off: "false"
      payload_oscillation_on: "true"
      payload_oscillation_off: "false"
      speed_range_min: 1
      speed_range_max: 10
```

### 使用命令模板的配置

此示例演示了如何使用带 JSON 输出的命令模板。

```yaml
# Example configuration.yaml with command templates
mqtt:
  - fan:
      name: "Bedroom Fan"
      command_topic: "bedroom_fan/on/set"
      command_template: "{ state: '{{ value }}'}"
      direction_command_template: "{{ iif(value == 'forward', 'fwd', 'rev') }}"
      direction_value_template: "{{ iif(value == 'fwd', 'forward', 'reverse') }}"
      oscillation_command_topic: "bedroom_fan/oscillation/set"
      oscillation_command_template: "{ oscillation: '{{ value }}'}"
      percentage_command_topic: "bedroom_fan/speed/percentage"
      percentage_command_template: "{ percentage: '{{ value }}'}"
      preset_mode_command_topic: "bedroom_fan/preset/preset_mode"
      preset_mode_command_template: "{ preset_mode: '{{ value }}'}"
      preset_modes:
        -  "auto"
        -  "smart"
        -  "whoosh"
        -  "eco"
        -  "breeze"
```

此示例展示了如何配置一个不使用 `forward` 和 `backward` 作为方向的风扇。

```yaml
# Example configuration.yaml with direction templates
mqtt:
  - fan:
      name: "Bedroom Fan"
      direction_command_template: "{{ iif(value == 'forward', 'fwd', 'rev') }}"
      direction_value_template: "{{ iif(value == 'fwd', 'forward', 'reverse') }}"
```
