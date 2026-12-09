---
title: "MQTT 按钮"
description: "如何将 MQTT 按钮集成到 Home Assistant 的说明。"
ha_release: 2021.12
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 按钮**{% term integration %}集成（integration）允许您在前端按下按钮或调用按钮按下动作时发送 MQTT 消息。这可用于暴露远程设备的某些服务，例如重启。

## 配置

{% include integrations/mqtt_config_methods.md item="button" platform="button" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - button:
      command_topic: "home/bedroom/switch1/reboot"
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
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的载荷。
  required: false
  type: template
command_topic:
  description: 当您在 Home Assistant 中按下按钮（包括调用 `button.press` 动作）时，Home Assistant 向其发布消息的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`button.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 按钮的[类型/类别](/home-assistant/integrations/button/#device-class)，用于设置前端的图标。`device_class` 可以为 `null`。
  required: false
  type: device_class
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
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
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。用法示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。用法示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留的时长。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 显示此按钮时使用的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Button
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
payload_press:
  description: 为触发按钮而发送的载荷。
  required: false
  type: string
  default: "PRESS"
platform:
  description: 必须为 `button`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 等级。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留（retain）标志。
  required: false
  type: boolean
  default: false
unique_id:
  description: 唯一标识此按钮实体的 ID。如果两个按钮具有相同的唯一 ID，Home Assistant 将抛出异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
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

在本节中，您将找到一些关于如何使用此功能的实际示例。

### 完整配置

下面的示例展示了按钮的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - button:
      unique_id: bedroom_switch_reboot_btn
      name: "Restart Bedroom Switch"
      command_topic: "home/bedroom/switch1/commands"
      payload_press: "restart"
      availability:
        - topic: "home/bedroom/switch1/available"
      qos: 0
      retain: false
      entity_category: "config"
      device_class: "restart"
```
