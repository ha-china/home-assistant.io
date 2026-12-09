---
title: "MQTT 锁"
description: "如何将 MQTT 锁集成到 Home Assistant 的说明。"
ha_release: 0.15
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 锁**{% term integration %}集成让您可以控制支持 MQTT 的锁。

## 配置

在理想情况下，MQTT 设备会有一个 `state_topic` 用于发布状态变化。如果这些消息带有 `RETAIN` 标志发布，MQTT 锁将在订阅后立即收到状态更新，并以正确的状态启动。否则，锁的初始状态将为 `false` / 未上锁。

当 `state_topic` 不可用时，锁将以乐观模式工作。在此模式下，锁会在每条命令后立即改变状态。否则，锁将等待来自设备的状态确认（来自 `state_topic` 的消息）。

即使状态主题可用，也可以强制启用乐观模式。如果遇到锁操作不正确的情况，请尝试启用它。

锁必须支持 `lock` 和 `unlock`。锁可以选择支持 `open`（例如，除了锁舌之外还可以打开门闩），在这种情况下，配置中需要 `payload_open`。如果锁处于乐观模式，在处理 `open` 命令时会将状态更改为 `unlocked`。

如果电机报告卡住状态，MQTT 锁还可以报告中间状态 `unlocking`、`locking` 或 `jammed`。

{% include integrations/mqtt_config_methods.md item="lock" platform="lock" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - lock:
      command_topic: "home/frontdoor/set"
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
code_format:
  description: 一个正则表达式，用于在执行 `open`、`lock` 或 `unlock` MQTT 锁的动作时验证所提供的代码。
  required: false
  type: string
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的载荷。锁命令模板接受 `value` 和 `code` 参数。`value` 参数将包含 `payload_open`、`payload_lock` 或 `payload_unlock` 的配置值。`code` 参数在执行 `open`、`lock` 或 `unlock` MQTT 锁的动作时设置，如果没有传递代码，则将设置为 `None`。
  required: false
  type: template
command_topic:
  description: 用于发布更改锁状态命令的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`lock.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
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
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
group:
  description: 成员锁实体的唯一 ID 列表。如果锁实体代表一个锁组，则设置此项。
  required: false
  type: list 
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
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
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理上为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 锁的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Lock
optimistic:
  description: 定义锁是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "`true` if no `state_topic` defined, else `false`."
payload_available:
  description: 表示可用状态的载荷。
  required: false
  type: string
  default: online
payload_lock:
  description: 发送给锁以将其上锁的载荷。
  required: false
  type: string
  default: LOCK
payload_not_available:
  description: 表示不可用状态的载荷。
  required: false
  type: string
  default: offline
payload_unlock:
  description: 发送给锁以将其解锁的载荷。
  required: false
  type: string
  default: UNLOCK
payload_open:
  description: 发送给锁以将其打开的载荷。
  required: false
  type: string
payload_reset:
  description: 一个特殊的载荷，当在 `state_topic` 上收到时，会将状态重置为 `unknown`。
  required: false
  type: string
  default: '"None"'
platform:
  description: 必须为 `lock`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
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
state_jammed:
  description: 锁卡住时发送到 `state_topic` 的载荷。
  required: false
  type: string
  default: JAMMED
state_locked:
  description: 锁已上锁时发送到 `state_topic` 的载荷。
  required: false
  type: string
  default: LOCKED
state_locking:
  description: 锁正在上锁时发送到 `state_topic` 的载荷。
  required: false
  type: string
  default: LOCKING
state_topic:
  description: 用于接收状态更新的 MQTT 订阅主题。它接受使用 `state_jammed`、`state_locked`、`state_unlocked`、`state_locking` 或 `state_unlocking` 配置的状态。"None" 载荷会将状态重置为 `unknown`。空载荷将被忽略。
  required: false
  type: string
state_unlocked:
  description: 锁已解锁时发送到 `state_topic` 的载荷。
  required: false
  type: string
  default: UNLOCKED
state_unlocking:
  description: 锁正在解锁时发送到 `state_topic` 的载荷。
  required: false
  type: string
  default: UNLOCKING
unique_id:
   description: 唯一标识此锁的 ID。如果两个锁具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时必需。
   required: false
   type: string
value_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从载荷中提取状态值。
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，在您手动在其设置中将其设为可见之前，不会显示在仪表盘上。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 示例

在本节中，您将找到一些如何使用此锁的实际示例。

### 完整配置

下面的示例展示了 MQTT 锁的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - lock:
      name: Frontdoor
      state_topic: "home-assistant/frontdoor/state"
      code_format: "^\\d{4}$"
      command_topic: "home-assistant/frontdoor/set"
      command_template: '{ "action": "{{ value }}", "code":"{{ code }}" }'
      payload_lock: "LOCK"
      payload_unlock: "UNLOCK"
      state_locked: "LOCK"
      state_unlocked: "UNLOCK"
      state_locking: "LOCKING"
      state_unlocking: "UNLOCKING"
      state_jammed: "MOTOR_JAMMED"
      optimistic: false
      qos: 1
      retain: true
      value_template: "{{ value.x }}"
```

请注意保留消息以保持状态，因为您不希望在重启某些东西时意外解锁您的门。

作为检查，您可以使用 `mosquitto` 附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。这使您可以手动操作您的锁：

```bash
mosquitto_pub -h 127.0.0.1 -t home-assistant/frontdoor/set -m "LOCK"
```
