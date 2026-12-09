---
title: "MQTT 红外"
description: "有关如何在 Home Assistant 中通过 MQTT 与暴露红外功能的设备进行交互的说明。"
ha_release: 2026.7
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 红外** {% term integration %} 允许你通过 MQTT 接入红外发射器或接收器设备。

## 配置

{% include integrations/mqtt_config_methods.md item="infrared entity" platform="infrared" subentry=false %}

MQTT 红外平台支持红外发射器和接收器设备的配置架构。

### 红外发射器架构

```yaml
# Example configuration.yaml entry
mqtt:
  - infrared:
      schema: emitter
      command_topic: command-topic
```

{% configuration %}
availability:
  description: 用于订阅可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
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
      description: 用于订阅可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 用于订阅可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description:  配置 `availability` 后，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available`，实体才会被标记为在线。如果设置为 `any`，则必须至少在其中一个已配置的可用性主题上收到 `payload_available`，实体才会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最近收到的 `payload_available` 或 `payload_not_available` 将决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `availability_topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
command_template:
  description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-command-templates-with-mqtt)，用于生成要发送到 `command_topic` 的负载。可用于模板化的变量包括 `timings`（一个整数列表，表示脉冲开启（正整数）和关闭（负整数）的微秒数）、`modulation`（信号的调制频率）以及 `repeat_count`（信号序列要重复的次数）。信号数据源自通过 [infrared protocols](https://github.com/home-assistant-libs/infrared-protocols) 库提供的命令。"
  required: false
  type: template
command_topic:
  description: "用于发布 MQTT 信号负载的 MQTT 主题。在未定义 `command_template` 的情况下，发出红外命令时将发布 [JSON 负载](#infrared-signal-schema)。"
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`infrared.foobar`。当在没有 `unique_id` 的情况下使用时，如果实体 ID 可用，实体 ID 将在重启或重新加载期间更新。如果实体 ID 已存在，将追加数字创建。当与 `unique_id` 一起使用时，`default_entity_id` 仅在首次添加实体时使用。设置后，如果实体被删除并重新添加，将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体将立即启用并可用。设置为 `false` 时，Home Assistant 会将实体添加为已禁用。已禁用实体没有状态，并且在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，你无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 用于接收负载和已发布消息的编码。设置为 `""` 可禁用对传入负载的解码。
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
  description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `json_attributes_topic` 上收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅用于接收设置实体属性的 JSON 字典负载的 MQTT 主题。接收此主题上的消息时，会隐含当前状态的 `force_update`。
  required: false
  type: string
message_expiry_interval:
  description: "控制从 Home Assistant 发送的排队消息或保留消息在代理中为离线订阅者保留的时长。此选项可防止代理保留过期消息。此选项的预期值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 红外实体的名称。如果只与设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: "MQTT Infrared"
platform:
  description: 必须为 `infrared`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload) 中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时要使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应设置保留标志。
  required: false
  type: boolean
  default: false
schema:
  description: "配置架构，必须为 \"emitter\"。"
  required: true
  type: string
unique_id:
  description: 唯一标识此红外实体的 ID。如果两个红外实体具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时为必需。
  required: false
  type: string
{% endconfiguration %}

### 红外接收器架构

```yaml
# Example configuration.yaml entry
mqtt:
  - infrared:
      schema: receiver
      state_topic: state-topic
```

{% configuration %}
availability:
  description: 用于订阅可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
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
      description: 用于订阅可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 用于订阅可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description:  配置 `availability` 后，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available`，实体才会被标记为在线。如果设置为 `any`，则必须至少在其中一个已配置的可用性主题上收到 `payload_available`，实体才会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最近收到的 `payload_available` 或 `payload_not_available` 将决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `availability_topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`infrared.foobar`。当在没有 `unique_id` 的情况下使用时，如果实体 ID 可用，实体 ID 将在重启或重新加载期间更新。如果实体 ID 已存在，将追加数字创建。当与 `unique_id` 一起使用时，`default_entity_id` 仅在首次添加实体时使用。设置后，如果实体被删除并重新添加，将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体将立即启用并可用。设置为 `false` 时，Home Assistant 会将实体添加为已禁用。已禁用实体没有状态，并且在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，你无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 用于接收负载和已发布消息的编码。设置为 `""` 可禁用对传入负载的解码。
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
  description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `json_attributes_topic` 上收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅用于接收设置实体属性的 JSON 字典负载的 MQTT 主题。接收此主题上的消息时，会隐含当前状态的 `force_update`。
  required: false
  type: string
message_expiry_interval:
  description: "控制从 Home Assistant 发送的排队消息或保留消息在代理中为离线订阅者保留的时长。此选项可防止代理保留过期消息。此选项的预期值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 红外实体的名称。如果只与设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: "MQTT Infrared"
platform:
  description: 必须为 `infrared`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload) 中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时要使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应设置保留标志。
  required: false
  type: boolean
  default: false
schema:
  description: "配置架构，必须为 \"receiver\"。"
  required: true
  type: string
state_topic:
  description: "订阅用于接收 [JSON 负载](#infrared-signal-schema) 的 MQTT 主题，其中 `timings` 为必需属性，`modulation` 为可选属性。`timings` 属性必须包含一个整数列表，表示红外发射器开启（正数）或关闭（负数）的微秒级时间。红外信号的 `modulation`，单位为 Hz，通常为 38 kHz。"
  required: true
  type: string
unique_id:
  description: 唯一标识此红外实体的 ID。如果两个红外实体具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时为必需。
  required: false
  type: string
value_template:
  description: "定义 [模板](/home-assistant/docs/configuration/templating/#using-value-templates-with-mqtt)，用于从 `state_topic` 接收的负载中提取红外信号消息。"
  required: false
  type: template
{% endconfiguration %}

## 红外信号架构

信号数据架构源自通过 [infrared protocols](https://github.com/home-assistant-libs/infrared-protocols) 库提供的命令。

默认情况下，红外接收器实体期望一个 JSON 负载，其中包含必需的 `timings` 和可选的 `modulation` 属性。`timings` 属性必须包含一个整数列表，表示红外发射器开启（正数）或关闭（负数）的微秒级时间。红外信号的 `modulation`，单位为 Hz，通常为 38 kHz。

要接收的消息示例：

```json
{
    "timings":[9000,-4500,562,-1687,562,-1687,562,-562,562,-1687,562,-1687,562,
    -1687,562,-1687,562,-1687,562,-562,562,-562,562,-1687,562,-562,562,-562,562,
    -562,562,-562,562,-562,562,-1687,562,-1687,562,-1687,562,-562,562,-1687,562,
    -1687,562,-1687,562,-1687,562,-562,562,-562,562,-562,562,-1687,562,-562,562,
    -562,562,-562,562,-562,562],
    "modulation":38000
}
```

消息应包含 `timings` 属性，并可包含 `modulation` 属性；JSON 消息中的任何其他属性都将被忽略。

如果接收到的是 `null`、`None` 或空字符串，则消息将被静默忽略。

发出命令时发送的消息示例：

```json
{
    "timings":[9000,-4500,562,-1687,562,-1687,562,-562,562,-1687,562,-1687,562,
    -1687,562,-1687,562,-1687,562,-562,562,-562,562,-1687,562,-562,562,-562,562,
    -562,562,-562,562,-562,562,-1687,562,-1687,562,-1687,562,-562,562,-1687,562,
    -1687,562,-1687,562,-1687,562,-562,562,-562,562,-562,562,-1687,562,-562,562,
    -562,562,-562,562,-562,562],
    "modulation":38000,
    "repeat_count":0
}
```

## 示例

### 手动配置示例

这是手动配置的 MQTT `infrared` 接收器项的示例。

{% raw %}

```yaml
# Example configuration.yaml entry
mqtt:
  - infrared:
      name: "My Infrared receiver"
      schema: "receiver"
      icon: mdi:ab-testing
      state_topic: "ir/receive-signal"
```

{% endraw %}

这是手动配置的 MQTT `infrared` 发射器项的示例。

{% raw %}

```yaml
# Example configuration.yaml entry
mqtt:
  - infrared:
      name: "My Infrared emitter"
      schema: "emitter"
      icon: mdi:ab-testing
      command_topic: "ir/send-signal"
```

{% endraw %}

### 发现基于 Tuya 的红外发射器

某些基于 Tuya 的红外发射器将通过 Zigbee2MQTT 支持红外发射器和接收器的 MQTT 发现。请注意，红外接收器仅在设备处于学习模式时才会工作。大多数情况下，你可以通过每 15 秒开启一次学习模式，或在接收到红外信号后开启学习模式，来持续启用学习模式。

示例自动化：通过 Zigbee2MQTT 为 Tuya 红外发射器开启学习模式：

{% raw %}

```yaml
alias: Activate infrared learning mode
description: ""
triggers:
  - trigger: time_pattern
    seconds: /15
  - trigger: mqtt
    options:
      topic: zigbee2mqtt/irhub
      payload: true
      value_template: "{{ iif(value_json.learned_ir_timings, true, false) }}"
conditions: []
actions:
  - action: button.press
    metadata: {}
    target:
      entity_id: button.irhub_switch_learn_ir_code
    data: {}
mode: single
```

{% endraw %}
