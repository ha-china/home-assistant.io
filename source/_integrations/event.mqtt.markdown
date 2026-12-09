---
title: "MQTT 事件"
description: "如何将 MQTT 事件集成到 Home Assistant 的说明。"
ha_release: 2023.8
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 事件**{% term integration %}允许您处理来自 MQTT 消息的事件信息。事件是当某事发生时发出的信号，例如，当用户按下门铃等物理按钮，或按下遥控器上的按钮时。事件可以携带一些事件属性发送，使其作为实体的属性可用。MQTT 事件是无状态的。例如，门铃没有“开”或“关”这样的状态，而只是被短暂按下。

## 配置

{% include integrations/mqtt_config_methods.md item="event entity" platform="event" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - event:
      state_topic: "home/doorbell/state"
      event_types:
        - press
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
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后接收到的 `payload_available` 或 `payload_not_available` 决定可用性。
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
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`event.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除后重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 事件的[类型/类别](/home-assistant/integrations/event/#device-class)，用于设置前端的图标。`device_class` 可以为 `null`。
  required: false
  type: device_class
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 发布消息的编码。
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
event_types:
  description: 有效的 `event_type` 字符串列表。
  required: true
  type: list
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `json_attributes_topic` 接收的消息中提取 JSON 字典。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。
  required: false
  type: string
name:
  description: 显示此事件时使用的名称。
  required: false
  type: string
  default: MQTT Event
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
platform:
  description: 必须为 `event`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 等级。
  required: false
  type: integer
  default: 0
state_topic:
  description: 用于接收 JSON 事件载荷的 MQTT 主题。JSON 载荷应包含 `event_type` 元素。事件类型应为已配置的 `event_types` 之一。请注意，重放的保留消息将被丢弃。
  required: true
  type: string
unique_id:
  description: 唯一标识此事件实体的 ID。如果两个事件具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取值并将其渲染为有效的 JSON 事件载荷。如果模板抛出错误，将使用当前状态代替。"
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

### 包含 JSON 数据的完整配置

下面的示例展示了一个事件 MQTT 实体的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - event:
      state_topic: "home/doorbell/state"
      event_types:
        - "press"
        - "hold"
      availability:
        - topic: "home/doorbell/available"
      qos: 0
      device_class: "doorbell"
```

事件信息从 JSON 格式的 MQTT 消息中提取。
要进行测试，您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。

要手动触发 `mqtt` 事件实体：

```bash
mosquitto_pub -h 127.0.0.1 -t home/doorbell/available -m "online"
mosquitto_pub -h 127.0.0.1 -t home/doorbell/state -m '{"event_type": "hold"}'
```

除了必需的 `event_type` 元素外，载荷还可以包含额外的事件属性。
这些额外的属性更新将作为 `mqtt` 事件实体的属性公开。

下面的示例演示了如何将事件属性添加到事件数据中。

```bash
mosquitto_pub -h 127.0.0.1 -t home/doorbell/state -m '{"event_type": "press", "duration": 0.1}'
```

### 示例：使用值模板处理事件数据

在许多情况下，需要对已发布的载荷进行转换。
下面的示例配置将设备 `Button1` 的载荷 `{"Button1": {"Action": "SINGLE"}}`（事件类型为 `single`）转换为所需的格式。
仅当 `Action` 属性已设置时，才会将额外属性 `button` 设置为 `Button1` 并添加到实体中。空字典将被忽略。

```yaml
mqtt:
  - event:
      name: "Desk button"
      state_topic: "desk/button/state"
      event_types:
        - single
        - double
      device_class: "button"
      value_template: |
        { {% for key in value_json %}
        {% if value_json[key].get("Action") %}
        "button": "{{ key }}",
        "event_type": "{{ value_json[key].Action | lower }}"
        {% endif %}
        {% endfor %} }
```
