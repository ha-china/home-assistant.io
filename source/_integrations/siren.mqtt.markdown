---
title: "MQTT 警笛"
description: "将 MQTT 警笛集成到 Home Assistant 的说明。"
ha_release: 2022.3
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 警笛**{% term integration %}（integration）让您可以控制支持 MQTT 的警笛以及基于文本的通知设备。

## 配置

在理想情况下，MQTT 设备会有一个 `state_topic` 用于发布状态变化。如果这些消息带有 `RETAIN` 标志发布，MQTT 警笛在订阅后会立即收到状态更新，并以正确的状态启动。否则，警笛的初始状态将为 `false` / `off`。

当 `state_topic` 不可用时，警笛将以乐观（optimistic）模式工作。在此模式下，警笛会在每条命令之后立即改变状态。否则，警笛将等待来自设备的状态确认（来自 `state_topic` 的消息）。

即使 `state_topic` 可用，也可以强制启用乐观模式。如果遇到运行不正确的情况，请尝试启用它。

{% include integrations/mqtt_config_methods.md item="siren" platform="siren" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - siren:
      command_topic: "home/bedroom/siren/set"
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
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 将决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
available_tones:
  description: 警笛支持的可用音调列表。配置后，将启用设置 `tone` 的支持，并启用 `tone` 状态属性。
  required: false
  type: list
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的自定义载荷。变量 `value` 将被赋值为所配置的 `payload_on` 或 `payload_off` 设置。警笛打开动作的参数 `tone`、`volume_level` 或 `duration` 可以作为模板中的变量。在乐观模式下运行时，将设置相应的状态属性。如果设备不支持，打开参数将被过滤掉。
  required: false
  type: template
command_off_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于在调用警笛关闭动作时生成发送到 `command_topic` 的自定义载荷。默认情况下，`command_template` 将用作关闭动作的模板。变量 `value` 将被赋值为所配置的 `payload_off` 设置。
  required: false
  type: template
command_topic:
  description: >
    用于发布命令以更改警笛状态的 MQTT 主题。在没有命令模板的情况下，将发布类似 `{"state":"ON", "tone": "bell", "duration": 10, "volume_level": 0.5 }` 的默认 JSON 载荷。当执行警笛打开动作时，启动参数将被添加到 JSON 载荷中。JSON 载荷的 `state` 值将被设置为所配置的 `payload_on` 或 `payload_off` 载荷。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`siren.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，您无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布的消息的编码。设置为 `""` 可禁用对传入载荷的解码。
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
  description: 成员警笛实体的唯一 ID 列表。如果该警笛实体代表一个警笛组，请设置此项。
  required: false
  type: list
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上收到的消息中提取 JSON 字典。用法示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。用法示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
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
  description: 显示此警笛时使用的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Siren
optimistic:
  description: 定义警笛是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "`true` if no `state_topic` defined, else `false`."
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
payload_off:
  description: 表示 `off` 状态的载荷。如果指定，将同时用于与 `state_topic` 中的值进行比较（详见 `value_template` 和 `state_off`）以及作为 `off` 命令发送到 `command_topic`。
  required: false
  type: string
  default: "OFF"
payload_on:
  description: 表示 `on` 状态的载荷。如果指定，将同时用于与 `state_topic` 中的值进行比较（详见 `value_template` 和 `state_on`）以及作为 `on` 命令发送到 `command_topic`。
  required: false
  type: string
  default: "ON"
platform:
  description: 必须为 `siren`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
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
state_off:
  description: 表示 `off` 状态的载荷。当 `state_topic` 中表示 `off` 状态的值与发送到 `command_topic` 以将设备置为 `off` 的值不同时使用。
  required: false
  type: string
  default: "`payload_off` if defined, else `'OFF'`"
state_on:
  description: 表示 `on` 状态的载荷。当 `state_topic` 中表示 `on` 状态的值与发送到 `command_topic` 以将设备置为 `on` 的值不同时使用。
  required: false
  type: string
  default: "`payload_on` if defined, else `'ON'`"
state_topic:
  description: "用于接收状态更新的 MQTT 主题。状态更新可以是 JSON 或简单字符串。当检测到 JSON 载荷时，JSON 载荷的 `state` 值应提供所定义的 `payload_on` 或 `payload_off` 载荷，以打开或关闭警笛。此外，状态属性 `duration`、`tone` 和 `volume_level` 也可以被更新。使用 `value_template` 将收到的状态更新转换为符合要求的 JSON 载荷。只有当设备支持该功能且提供了有效值时，才会设置属性。当检测到非 JSON 载荷时，它应为所定义的 `payload_on` 或 `payload_off` 载荷之一，或为 `None` 以将警笛的状态重置为 `unknown`。初始状态将为 `unknown`。如果作为状态更新收到 `None` 载荷或 JSON 值 `null`，状态将被重置为 `unknown`。"
  required: false
  type: string
state_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `state_topic` 中提取设备的状态。为了确定警笛的状态，该模板的结果将与 `state_on` 和 `state_off` 进行比较。或者，也可以使用 `value_template` 渲染为有效的 JSON 载荷。"
  required: false
  type: template
support_duration:
  description: 如果 MQTT 警笛支持 `duration` 打开动作参数，则设置为 `true`，这将启用 `duration` 状态属性。
  required: false
  type: boolean
  default: true
support_volume_set:
  description: 如果 MQTT 警笛支持 `volume_set` 打开动作参数，则设置为 `true`，这将启用 `volume_level` 状态属性。
  required: false
  type: boolean
  default: true
unique_id:
  description: 唯一标识此警笛设备的 ID。如果两个警笛具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，在您手动在其设置中将其设为可见之前，不会出现在仪表盘上。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 示例

在本节中，您将找到如何使用此警笛平台的示例。

### 完整配置

下面的示例展示了警笛的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - siren:
      unique_id: custom_siren
      name: "Intrusion siren"
      state_topic: "home/alarm/siren1"
      command_topic: "home/alarm/siren1/set"
      available_tones:
        - ping
        - siren
      availability:
        - topic: "home/alarm/siren1/available"
      payload_on: "ON"
      payload_off: "OFF"
      state_on: "ON"
      state_off: "OFF"
      optimistic: false
      qos: 0
      retain: true
```

### 仅开/关的警笛控制 Tasmota 继电器

下面的示例展示了开/关类型警笛的配置，它不接受 JSON 命令。

```yaml
# Example configuration.yaml entry
mqtt:
  - siren:
      unique_id: tasmota_siren
      name: "garage"
      state_topic: "stat/SIREN/RESULT"
      command_topic: "cmnd/SIREN/POWER"
      availability_topic: "tele/SIREN/LWT"
      command_template: "{{ value }}"
      state_value_template: "{{ value_json.POWER }}"
      payload_on: "ON"
      payload_off: "OFF"
      payload_available: "Online"
      payload_not_available: "Offline"
```

作为检查，您可以使用 `mosquitto` 附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。这使您可以手动操作您的警笛：

```bash
mosquitto_pub -h 127.0.0.1 -t home/alarm/siren1 -m "ON"
```
