---
title: "MQTT 阀门"
description: "将 MQTT 阀门集成到 Home Assistant 的说明。"
ha_iot_class: Configurable
ha_release: 2024.1
ha_domain: mqtt
---

**MQTT 阀门** {% term integration %} 允许您控制 MQTT 阀门（例如燃气或水阀）。

## 配置

阀门实体可以具有以下状态：`open`、`opening`、`closed` 或 `closing`。

### 由状态控制的阀门

如果配置了 `state_topic`，则只有在 `state_topic` 上收到与 `state_open`、`state_opening`、`state_closed` 或 `state_closing` 匹配的 MQTT 消息后，实体的状态才会更新。通过 `payload_open`、`payload_closed` 和 `payload_stop` 配置的命令将被发布到 `command_topic` 以控制阀门。

{% include integrations/mqtt_config_methods.md item="valve" platform="valve" subentry=true %}

```yaml
# Example configuration.yaml entry for a valve that is set by open or close commands
mqtt:
  - valve:
      command_topic: "heater/valve/set"
      state_topic: "heater/valve/state"
```

### 由位置控制的阀门

如果阀门支持报告其位置（`reports_position` 配置选项设置为 `true`），则 `state_topic` 上应收到数字状态，但仍允许 `state_opening` 和 `state_closing` 的状态更新。此外，还支持 JSON 格式，它允许同时报告 `state` 和 `position`。

JSON 状态更新示例：

```json
{"state": "opening", "position": 10}
```

当调用 `valve.open_valve`、`valve.close_valve` 或 `valve.set_valve_position` 动作时，所需的位置值或有效载荷将被发布到 `command_topic` 以控制阀门。

要在您的安装中使用 MQTT 阀门，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry for a valve that reports position
mqtt:
  - valve:
      command_topic: "heater/valve/set"
      state_topic: "heater/valve/state"
      reports_position: true
```

### 乐观模式

如果未定义 `state_topic`，阀门将以乐观模式工作。在此模式下，阀门会在 Home Assistant 发送每条命令后立即改变状态（`open` 或 `closed`），而不会等待设备的更新。即使定义了 `state_topic`，也可以通过将 `optimistic` 设置为 `true` 来强制启用乐观模式。如果您遇到阀门操作不正确的情况，可以尝试启用它。


{% configuration %}
availability:
  description: "订阅以接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。"
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的有效载荷。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的有效载荷。
      required: false
      type: string
      default: offline
    topic:
      description: 订阅以接收可用性（在线/离线）更新的 MQTT 主题。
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
  description: "订阅以接收来自 MQTT 阀门设备的 birth 和 LWT 消息的 MQTT 主题。如果未定义 `availability` 主题，阀门的可用性状态将始终为 `available`。如果定义了 `availability` 主题，阀门的可用性状态默认为 `unavailable`。不得与 `availability` 一起使用。"
  required: false
  type: string
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的有效载荷。
  required: false
  type: template
command_topic:
  description: 用于发布控制阀门命令的 MQTT 主题。发送的值可以是 `payload_open`、`payload_close` 或 `payload_stop` 定义的值。如果 `reports_position` 设置为 `true`，则将发布数字值。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称自动生成实体 ID。例如，`valve.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 设置[设备类别](/home-assistant/integrations/valve/#device-class)，用于标识流经阀门的介质类型，并控制 UI 中显示的图标。`device_class` 可以为 `null`。
  required: false
  type: string
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的有效载荷的编码。设置为 `""` 可禁用对接收有效载荷的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: "实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。"
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
group:
  description: 成员数值实体的唯一 ID 列表。如果该数值实体表示一个阀门组，则设置此项。
  required: false
  type: list
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `json_attributes_topic` 上收到的消息中提取 JSON 字典。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅以接收 JSON 字典有效载荷并将其设置为传感器属性的 MQTT 主题。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理服务器上为离线订阅者保留的时间。此选项可防止代理服务器保留过期消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
name:
  description: 阀门的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT valve
optimistic:
  description: 定义开关是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "`false` if the state or position topic is defined; `true` otherwise."
payload_available:
  description: 表示在线状态的有效载荷。
  required: false
  type: string
  default: online
payload_close:
  description: 关闭阀门的命令有效载荷。仅在 `reports_position` 设置为 `false`（默认）时使用。如果 `reports_position` 设置为 `true`，则不允许使用 `payload_close`。可以设置为 `null` 以禁用阀门的关闭选项。
  required: false
  type: string
  default: CLOSE
payload_not_available:
  description: 表示离线状态的有效载荷。
  required: false
  type: string
  default: offline
payload_open:
  description: 打开阀门的命令有效载荷。仅在 `reports_position` 设置为 `false`（默认）时使用。如果 `reports_position` 设置为 `true`，则不允许使用 `payload_open`。可以设置为 `null` 以禁用阀门的打开选项。
  required: false
  type: string
  default: OPEN
payload_stop:
  description: 停止阀门的命令有效载荷。未配置时，阀门将不支持 `valve.stop` 动作。
  required: false
  type: string
platform:
  description: 必须为 `valve`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
position_closed:
  description: 表示关闭位置的数字。执行动作时，阀门的位置将被缩放到（`position_closed`...`position_open`）范围，收到值时再缩放回来。
  required: false
  type: integer
  default: 0
position_open:
  description: 表示打开位置的数字。执行动作时，阀门的位置将被缩放到（`position_closed`...`position_open`）范围，收到值时再缩放回来。
  required: false
  type: integer
  default: 100
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
reports_position:
  description: "如果数值实体报告位置或支持设置位置，则设置为 `true`。启用 `reports_position` 选项将导致发布位置，而不是 `payload_open`、`payload_close` 或 `payload_stop` 定义的有效载荷。接收消息时，`state_topic` 将接受数字有效载荷或以下状态消息之一：`open`、`opening`、`closed` 或 `closing`。"
  required: false
  type: boolean
  default: false
retain:
  description: 定义发布的消息是否应设置保留标志。
  required: false
  type: boolean
  default: false
state_closed:
  description: 表示关闭状态的有效载荷。仅在 `reports_position` 设置为 `False`（默认）时允许。
  required: false
  type: string
  default: closed
state_closing:
  description: 表示正在关闭状态的有效载荷。
  required: false
  type: string
  default: closing
state_open:
  description: 表示打开状态的有效载荷。仅在 `reports_position` 设置为 `False`（默认）时允许。
  required: false
  type: string
  default: open
state_opening:
  description: 表示正在打开状态的有效载荷。
  required: false
  type: string
  default: opening
state_topic:
  description: 订阅以接收阀门状态消息的 MQTT 主题。状态主题接受状态有效载荷（`open`、`opening`、`closed` 或 `closing`），或者如果支持 `reports_position`，则接受表示位置的数字值。在带有变量 `state` 和 `position` 的 JSON 格式中，可以同时接收两个值。"None" 状态值会重置为 `unknown` 状态。空字符串将被忽略。
  required: false
  type: string
unique_id:
  description: 唯一标识此阀门的 ID。如果两个阀门具有相同的唯一 ID，Home Assistant 将引发异常。基于设备的发现中必需。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，可用于从 `state_topic` 主题中提取有效载荷。渲染后的值应为已定义的状态有效载荷，或者如果支持报告 `position` 且 `reports_position` 设置为 `true`，则应为表示位置的数字值。另请参见 `state_topic`。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，在您手动在其设置中将其设为可见之前，不会出现在仪表盘上。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% note %}
MQTT 阀门期望位置值在 0 到 100 的范围内，其中 0 表示关闭位置，100 表示完全打开位置。
如果 `position_open` 或 `position_closed` 设置为不同的范围（例如 40 到 140），则在向设备发送命令时，范围将调整为设备范围。例如，位置 0 将向设备发送值 40。当设备收到位置有效载荷时，它将被调整回 0 到 100 的范围。在我们的示例中，设备值 40 将报告阀门位置 0。
`position_open` 和 `position_closed` 也可用于反转设备的方向：如果 `position_closed` 设置为 100 且 `position_open` 设置为 0，则设备操作将被反转。例如，将位置设置为 40 时，将向设备发送值 60。
{% endnote %}

## 示例

本节提供了一些示例，展示如何使用此平台。

### 不报告位置的阀门的完整配置

下面的示例展示了一个不报告位置的阀门的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - valve:
      name: "MQTT valve"
      command_template: '{"x": {{ value }} }'
      command_topic: "heater/valve/set"
      state_topic: "heater/valve/state"
      availability:
        - topic: "heater/valve/availability"
      qos: 0
      reports_position: false
      retain: true
      payload_open: "OPEN"
      payload_close: "CLOSE"
      payload_stop: "STOP"
      state_open: "open"
      state_opening: "opening"
      state_closed: "closed"
      state_closing: "closing"
      payload_available: "online"
      payload_not_available: "offline"
      optimistic: false
      value_template: "{{ value_json.x }}"
```

### 报告位置的阀门的示例配置

下面的示例展示了一个使用 JSON 消息报告位置的阀门的示例配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - valve:
      name: "MQTT valve"
      command_template: '{"x": {{ value }} }'
      command_topic: "heater/valve/set"
      state_topic: "heater/valve/state"
      availability:
        - topic: "heater/valve/availability"
      reports_position: true
      value_template: "{{ value_json.x }}"
```

### 禁用阀门命令的配置

下面的示例展示了一个没有关闭命令的阀门的配置。
将 `payload_close` 设置为空或 `null` 将禁用关闭命令，并且不会显示关闭按钮。

```yaml
# Example configuration.yaml entry
mqtt:
  - valve:
      payload_open: "on"
      payload_close: 
      payload_stop: "on"
```

如果设置了 `command_topic`，MQTT 阀门将支持 `open` 和 `close` 命令。如果设置了 `payload_stop`，MQTT 阀门将支持 `stop`。

### 测试您的配置

要进行测试，您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包附带的命令行工具 `mosquitto_pub` 发送 MQTT 消息。这使您可以手动操作阀门：

```bash
mosquitto_pub -h 127.0.0.1 -t home-assistant/valve/set -m "CLOSE"
```
