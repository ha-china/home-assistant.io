---
title: "MQTT 日期"
description: "有关如何在 Home Assistant 中通过 MQTT 与暴露日期控制能力的设备进行交互的说明。"
ha_release: 2026.5
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 日期** {% term integration %} 允许您集成暴露用于设置日期的控件的设备。

## 配置

{% include integrations/mqtt_config_methods.md item="date entity" platform="date" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - date:
      command_topic: command-topic
```

{% configuration %}
availability:
  description: 用于订阅接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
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
      description: 订阅以接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义[模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 订阅以接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description:  当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则必须在至少一个已配置的可用性主题上接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最近接收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义[模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `availability_topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
command_template:
  description: 定义[模板](/home-assistant/docs/configuration/templating/#using-command-templates-with-mqtt)，用于生成要发送到 `command_topic` 的载荷。
  required: false
  type: template
command_topic:
  description: 用于发布以 ISO 格式设置的日期值的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`date.foobar`。在没有 `unique_id` 的情况下使用时，如果实体 ID 可用，实体 ID 将在重启或重新加载期间更新。如果实体 ID 已存在，则将通过附加数字来创建。与 `unique_id` 一起使用时，`default_entity_id` 仅在首次添加实体时使用。设置后，如果实体被删除并再次添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体将立即启用并可用。设置为 `false` 时，Home Assistant 会将实体添加为已禁用。已禁用的实体没有状态，并且在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 用于接收载荷和发布消息的编码。设置为 `""` 以禁用对传入载荷的解码。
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
  description: "定义[模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `json_attributes_topic` 上接收的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅以接收设置实体属性的 JSON 字典载荷的 MQTT 主题。当在此主题上收到消息时，会隐含对当前日期状态的 `force_update`。
  required: false
  type: string
message_expiry_interval:
  description: "控制从 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留多长时间。此选项可防止代理保留过期消息。此选项的预期值是 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
  required: false
  type: map
  keys:
    days:
      description: "已发布消息为离线订阅者排队或保留的天数。"
      required: false
      type: integer
    hours:
      description: "已发布消息为离线订阅者排队或保留的小时数。"
      required: false
      type: integer
    minutes:
      description: "已发布消息为离线订阅者排队或保留的分钟数。"
      required: false
      type: integer
    seconds:
      description: "已发布消息为离线订阅者排队或保留的秒数。"
      required: false
      type: integer
name:
  description: 日期实体的名称。如果仅设备名称相关，可设置为 `null`。
  required: false
  type: string
  default: "MQTT Date"
platform:
  description: 必须为 `date`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时要使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留标志。
  required: false
  type: boolean
  default: false
state_topic:
  description: "订阅以接收日期状态更新的 MQTT 主题。日期状态更新应包含可解析的日期字符串，例如 '2025-12-01' 或 '1 March 2025'。如果传递的是日期/时间结构，则仅使用日期部分。可与 `value_template` 一起使用，将传入载荷渲染为可解析的日期字符串。"
  required: false
  type: string
unique_id:
  description: 唯一标识此日期实体的 ID。如果两个日期实体具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时为必需。
  required: false
  type: string
value_template:
  description: "定义[模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `state_topic` 上接收的载荷中提取日期状态值。"
  required: false
  type: template
{% endconfiguration %}

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 示例

这是一个手动配置的 MQTT `date` 条目的示例。

{% raw %}

```yaml
# Example configuration.yaml entry
mqtt:
  - date:
      name: "Scheduled task"
      icon: mdi:ab-testing
      command_topic: "date_selector/set"
      state_topic: "date_selector/state"
```

{% endraw %}
