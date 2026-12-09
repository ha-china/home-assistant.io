---
title: "MQTT 割草机"
description: "如何将 MQTT 割草机集成到 Home Assistant 的说明。"
ha_release: 2023.9
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 割草机** {% term integration %} 允许通过 MQTT 控制割草机。

## 配置

{% include integrations/mqtt_config_methods.md item="lawn mower" platform="lawn_mower" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - lawn_mower:
      start_mowing_command_topic: topic
      name: "Test Lawn Mower"
```

{% configuration %}
activity_state_topic:
  description: 用于接收活动更新的 MQTT 订阅主题。有效活动包括 `mowing`、`paused`、`idle`、`docked`、`returning` 和 `error`。使用 `value_template` 从自定义载荷中提取活动状态。当收到载荷 `none` 时，活动状态将被重置为 `unknown`。
  required: false
  type: string
activity_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来提取该值。"
  required: false
  type: template
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题列表。不得与 `availability_topic` 一起使用。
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
      description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)从 `topic` 中提取设备的可用性。为确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 订阅主题。不得与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)从 `availability_topic` 中提取设备的可用性。为确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`lawn_mower.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除后重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
dock_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来生成发送到 `dock_command_topic` 的载荷。模板中的 `value` 参数将被设置为 `dock`。
  required: false
  type: template
dock_command_topic:
  description: 执行 `lawn_mower.dock` 动作时发布命令的 MQTT 主题。使用该动作时会发布值 `dock`。使用 `dock_command_template` 可发布自定义格式。
  required: false
  type: string
enabled_by_default:
  description: 控制该实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，您无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的载荷编码。设置为 `""` 可禁用对传入载荷的解码。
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
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)从在 `json_attributes_topic` 上收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为实体属性的 MQTT 订阅主题。当在此主题上收到消息时，隐含对当前活动状态进行 `force_update`。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留的时长。此选项可防止代理保留过期消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 割草机的名称。如果只有设备名称相关，可设置为 `null`。
  required: false
  type: string
optimistic:
  description: 定义割草机是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "如果未定义 `activity_state_topic` 则为 `true`，否则为 `false`。"
pause_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来生成发送到 `pause_command_topic` 的载荷。模板中的 `value` 参数将被设置为 `pause`。
  required: false
  type: template
pause_command_topic:
  description: 执行 `lawn_mower.pause` 动作时发布命令的 MQTT 主题。使用该动作时会发布值 `pause`。使用 `pause_command_template` 可发布自定义格式。
  required: false
  type: string
platform:
  description: 必须为 `lawn_mower`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
start_mowing_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来生成发送到 `start_mowing_command_topic` 的载荷。模板中的 `value` 参数将被设置为 `start_mowing`。
  required: false
  type: template
start_mowing_command_topic:
  description: 执行 `lawn_mower.start_mowing` 动作时发布命令的 MQTT 主题。使用该动作时会发布值 `start_mowing`。使用 `start_mowing_command_template` 可发布自定义格式。
  required: false
  type: string
stop_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来生成发送到 `stop_command_topic` 的载荷。模板中的 `value` 参数将被设置为 `stop`。
  required: false
  type: template
stop_command_topic:
  description: 执行 `lawn_mower.stop` 动作时发布命令的 MQTT 主题。使用该动作时会发布值 `stop`。使用 `stop_command_template` 可发布自定义格式。
  required: false
  type: string
retain:
  description: 发布的消息是否应带有保留（retain）标志。
  required: false
  type: boolean
  default: false
unique_id:
  description: 唯一标识此割草机的 ID。如果两个割草机具有相同的唯一 ID，Home Assistant 将引发异常。基于设备的发现时必需。
  required: false
  type: string
visible_by_default:
  description: 控制该实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 示例

下面的示例展示了如何将单个命令主题与命令模板一起使用。

```yaml
# Example configuration.yaml entry
mqtt:
  - lawn_mower:
      name: "Lawn Mower Plus"
      activity_state_topic: "lawn_mower_plus/state"
      activity_value_template: "{{ value_json.activity }}" 
      pause_command_topic: "lawn_mower_plus/set"
      pause_command_template: '{"activity": "{{ value }}"}' 
      dock_command_topic: "lawn_mower_plus/set"
      dock_command_template: '{"activity": "{{ value }}"}' 
      start_mowing_command_topic: "lawn_mower_plus/set"
      start_mowing_command_template: '{"activity": "{{ value }}"}' 
      stop_command_topic: "lawn_mower_plus/set"
      stop_command_template: '{"activity": "{{ value }}"}' 
```
