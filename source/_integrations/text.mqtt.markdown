---
title: "MQTT 文本"
description: "在 Home Assistant 中通过 MQTT 与提供文本能力的设备进行交互的说明。"
ha_release: "2022.12"
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 文本** {% term integration %}（集成）允许您集成那些显示可远程设置文本的设备。此外，还可以使用 MQTT 监控文本状态。

## 配置

{% include integrations/mqtt_config_methods.md item="text entity" platform="text" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - text:
      command_topic: command-topic
```

{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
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
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description: 当配置了 `availability` 时，此项控制将实体设置为 `available`（可用）所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后接收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的载荷。
  required: false
  type: template
command_topic:
  description: 用于发布所设置文本值的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`text.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾添加数字来创建实体 ID。在使用 `unique_id` 的情况下，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的载荷的编码。设置为 `""` 可禁用对接收载荷的解码。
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
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为实体属性的 MQTT 主题。当在此主题上收到消息时，隐含对当前选择状态的 `force_update`。
  required: false
  type: string
max:
  description: 可设置或接收的文本的最大大小（最大为 255）。
  required: false
  type: integer
  default: 255
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
min:
  description: 可设置或接收的文本的最小大小。
  required: false
  type: integer
  default: 0
mode:
  description: "文本实体的模式。必须为 `text` 或 `password`。"
  required: false
  type: string
  default: text
name:
  description: 文本实体的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: "MQTT Text"
pattern:
  description: 所设置或接收的文本必须匹配的有效正则表达式。
  required: false
  type: string
platform:
  description: 必须为 `text`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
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
  default: false
state_topic:
  description: "用于接收文本状态更新的 MQTT 主题。文本状态更新应匹配 `pattern`（如果已设置）并满足 `min` 和 `max` 的大小限制。可与 `value_template` 一起使用，将接收到的载荷渲染为文本更新。"
  required: false
  type: string
unique_id:
  description: 唯一标识此选择的 ID。如果两个选择具有相同的唯一 ID，Home Assistant 将引发异常。基于设备的发现中使用时为必需。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `state_topic` 上接收到的载荷中提取文本状态值。"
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

这是一个手动配置的 MQTT `text` 项的示例。

```yaml
# Example configuration.yaml entry
mqtt:
  - text:
      name: "Remote LCD screen"
      icon: mdi:ab-testing
      mode: "text"
      command_topic: "txt/cmd"
      state_topic: "txt/state"
      min: 2
      max: 20
```
