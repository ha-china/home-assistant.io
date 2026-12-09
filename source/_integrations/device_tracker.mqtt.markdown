---
title: "MQTT 设备跟踪器"
description: "有关如何在 Home Assistant 中使用 MQTT 跟踪设备的说明。"
ha_iot_class: Configurable
ha_release: 0.7.3
ha_domain: mqtt
related:
  - docs: /docs/configuration/
    title: 配置文件
---


**MQTT 设备跟踪器**（device tracker）{% term integration %} 允许您通过在 {% term "`configuration.yaml`" %} 中进行[手动 YAML 配置](#yaml-configuration)来定义新的设备跟踪器，也可以[使用 MQTT 发现协议](#using-the-discovery-protocol)自动发现设备跟踪器。

## 配置

{% include integrations/mqtt_config_methods.md item="device tracker" platform="device_tracker" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - device_tracker:
      name: "annetherese_n4"
      state_topic: "location/annetherese"
  - device_tracker:
      name: "paulus_oneplus"
      state_topic: "location/paulus"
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
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则由在任意已配置的可用性主题上最后接收到的 `payload_available` 或 `payload_not_available` 来控制可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`device_tracker.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，则实体 ID 会在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字来创建实体 ID。在使用 `unique_id` 的情况下，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用状态。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
group:
  description: 成员设备跟踪器实体的唯一 ID 列表。如果该设备跟踪器实体表示一个设备跟踪器组，则设置此项。
  required: false
  type: list
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: "用于接收包含设备跟踪器属性的 JSON 字典消息的 MQTT 主题。
  在以下条件下，此主题可用于设置设备跟踪器的位置：

- 如果 JSON 消息中的属性包含 `longitude`、`latitude` 和 `gps_accuracy`（可选）。\n
- 如果设备跟踪器位于已配置的[地理位置区域](/home-assistant/integrations/zone/)（zone）内。\n

  如果满足这些条件，则无需配置 `state_topic`。\n\n
  请注意，在 `state_topic` 上接收到任何位置消息后，都会覆盖通过 `json_attributes_topic` 接收到的位置，直到在 `state_topic` 上接收到配置了 `payload_reset` 的消息。有关 `json_attributes_topic` 更通用的使用示例，请参阅 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。"
  required: false
  type: string
name:
  description: MQTT 设备跟踪器的名称。
  required: false
  type: string
payload_available:
  description: 表示可用状态的载荷。
  required: false
  type: string
  default: online
payload_home:
  description: 表示设备“home”（在家）状态的载荷值。
  required: false
  type: string
  default: home
payload_not_available:
  description: 表示不可用状态的载荷。
  required: false
  type: string
  default: offline
payload_not_home:
  description: 表示设备“not_home”（不在家）状态的载荷值。
  required: false
  type: string
  default: not_home
payload_reset:
  description: 将使设备位置自动从 Home Assistant 的地理位置区域推导出来的载荷值。
  required: false
  type: string
  default: '"None"'
platform:
  description: 必须为 `device_tracker`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 等级。
  required: false
  type: integer
  default: 0
source_type:
  description: 设备跟踪器的一个属性，在用于跟踪[人员](/home-assistant/integrations/person/)时会影响状态。有效选项为 `gps`、`router`、`bluetooth` 或 `bluetooth_le`。
  required: false
  type: string
state_topic:
  description: 用于接收设备跟踪器状态变化的 MQTT 主题。在 `state_topic` 中定义的状态会覆盖由 `json_attributes_topic` 定义的位置状态。如果 `state_topic` 接收到包含 `payload_reset` 的消息，则此状态覆盖将失效。只有在使用 `json_attributes_topic` 时才能省略 `state_topic`。空载荷会被忽略。有效载荷为 `not_home`、`home` 或任何其他自定义位置或地理位置区域名称。`not_home`、`home` 的载荷可以通过 `payload_not_home` 和 `payload_home` 配置选项进行覆盖。
  required: false
  type: string
unique_id:
  description: 唯一标识此设备跟踪器的 ID。如果两个设备跟踪器具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于返回设备跟踪器状态。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，该实体将被隐藏，不会显示在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## 示例

### 使用发现协议

可以通过向遵循以下 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery#discovery-topic)主题名称格式的发现主题发布消息来创建设备跟踪器：`<discovery_prefix>/device_tracker/[<node_id>/]<object_id>/config`。

您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包自带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。

创建设备跟踪器：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/device_tracker/a4567d663eaf/config -m '{"state_topic": "homeassistant/device_tracker/a4567d663eaf/state", "name": "My Tracker", "payload_home": "home", "payload_not_home": "not_home"}'
```

将设备跟踪器的状态设置为“home”（在家）：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/device_tracker/a4567d663eaf/state -m 'home'
```

将设备跟踪器的状态设置为命名位置：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/device_tracker/a4567d663eaf/state -m 'location_name'
```

如果设备支持 GPS 坐标，则可以通过在配置载荷中指定属性主题（即 `json_attributes_topic`）将其发送到 Home Assistant：

- 属性主题：`homeassistant/device_tracker/a4567d663eaf/attributes`
- 属性载荷示例：

在主题 `homeassistant/device_tracker/a4567d663eaf/attributes` 上接收到的消息示例：

```json
{
  "latitude": 32.87336,
  "longitude": -117.22743,
  "gps_accuracy": 1.2
 }
```

创建支持 GPS 坐标的设备跟踪器：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/device_tracker/a4567d663eaf/config -m '{"json_attributes_topic": "homeassistant/device_tracker/a4567d663eaf/attributes", "name": "My Tracker"}'
```

{% note %}

使用 `json_attributes_topic` 来确定设备跟踪器状态时，`state_topic` 是可选的。

{% endnote %}

将设备跟踪器的状态设置为特定坐标：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/device_tracker/a4567d663eaf/attributes -m '{"latitude": 32.87336, "longitude": -117.22743, "gps_accuracy": 1.2}'
```

### YAML 配置

以下示例展示了如何通过 configuration.yaml 配置相同的设备跟踪器


```yaml
# Example configuration.yaml entry
mqtt:
  - device_tracker:
      name: "My Tracker"
      state_topic: "a4567d663eaf/state"
      payload_home: "home"
      payload_not_home: "not_home"
```
