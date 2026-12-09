---
title: "MQTT 二进制传感器"
description: "有关如何在 Home Assistant 中集成 MQTT 二进制传感器的说明。"
ha_release: 0.9
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 二进制传感器** {% term integration %} 使用收到的 MQTT 消息将二进制传感器的状态设置为 `on`、`off` 或 `unknown`。

只有在 `state_topic` 上发布了与 `payload_on`、`payload_off` 或 `None` 匹配的新消息后，状态才会更新。如果这些消息在发布时设置了 `retain` 标志，则二进制传感器将在订阅后立即收到状态更新，并且 Home Assistant 将在启动时显示正确的状态。否则，Home Assistant 中显示的初始状态将为 `unknown`。

无状态设备（如按钮、遥控器和类似的无状态设备）更适合用 [MQTT 设备触发器](/home-assistant/integrations/device_trigger.mqtt/) 表示，而不是二进制传感器。

## 配置

`mqtt` 二进制传感器平台可选支持一组 `availability` 主题，用于接收来自 MQTT 设备的在线和离线消息（出生消息和 LWT 消息）。在正常操作期间，如果 MQTT 传感器设备离线（即向 `availability` 主题发布 `payload_not_available`），Home Assistant 会将二进制传感器显示为 `unavailable`。如果这些消息在发布时设置了 `retain` 标志，则二进制传感器将在订阅后立即收到更新，并且 Home Assistant 将在 Home Assistant 启动时显示二进制传感器的正确可用性状态。如果未设置 `retain` 标志，则 Home Assistant 将在 Home Assistant 启动时将二进制传感器显示为 `unavailable`。如果未定义 `availability` 主题，则 Home Assistant 会将 MQTT 设备视为 `available` 并显示其状态。

{% include integrations/mqtt_config_methods.md item="binary sensor" platform="binary_sensor" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - binary_sensor:
      state_topic: "basement/window/contact"
```

{% configuration %}
availability:
  description: 订阅以接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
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
      description: 订阅以接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义[模板](/home-assistant/docs/templating/where-to-use/#mqtt)以从 `topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此选项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则必须在至少一个配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `latest`，则在任何配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 控制可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义[模板](/home-assistant/docs/templating/where-to-use/#mqtt)以从 `availability_topic` 中提取设备的可用性。为确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: "订阅以接收来自 MQTT 设备的出生消息和 LWT 消息的 MQTT 主题。如果未定义 `availability`，则二进制传感器将始终被视为 `available`，其状态将为 `on`、`off` 或 `unknown`。如果定义了 `availability`，则二进制传感器默认将被视为 `unavailable`，并且传感器的初始状态将为 `unavailable`。不得与 `availability` 一起使用。"
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如 `binary_sensor.foobar`。当在没有 `unique_id` 的情况下使用时，如果实体 ID 可用，实体 ID 将在重启或重新加载期间更新。如果实体 ID 已存在，则实体 ID 将在末尾带有一个数字创建。当与 `unique_id` 一起使用时，`default_entity_id` 仅在首次添加实体时使用。设置后，如果实体被删除并再次添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，更改前端显示的设备状态和图标。`device_class` 可以为 `null`。
  required: false
  type: string
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将实体添加为禁用状态。禁用的实体没有状态，并且在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收负载的编码。设置为 `""` 以禁用对传入负载的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。设置后，传感器的实体类别必须为 `diagnostic`。
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
expire_after:
  description: 如果设置，则定义传感器状态在未更新后过期之前的秒数。过期后，传感器状态变为 `unavailable`。默认情况下，传感器状态永不过期。请注意，当传感器的值被保留发送到 MQTT broker 时，MQTT broker 将在 Home Assistant 重启或重新加载时重放最后发送的值。由于这可能导致传感器以已过期的状态变为可用，因此不建议在 MQTT broker 中保留传感器状态负载。Home Assistant 将为您存储并恢复传感器状态，并计算在传感器变为不可用之前保留传感器状态的剩余时间。
  required: false
  type: integer
force_update:
  description: 即使传感器状态未更改，也发送更新事件（这会导致[状态对象](/home-assistant/docs/configuration/state_object/)的 `last_changed` 更新）。如果您希望在历史记录中拥有有意义的值图表，或者希望创建在*每条*传入状态消息上触发（而不仅仅是当传感器的新状态与当前状态不同时）的自动化，则此选项很有用。
  required: false
  type: boolean
  default: false
group:
  description: 成员二进制传感器实体的唯一 ID 列表。如果此二进制传感器实体表示二进制传感器组，请设置此项。
  required: false
  type: list
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义[模板](/home-assistant/docs/templating/where-to-use/#mqtt)以从 `json_attributes_topic` 上收到的消息中提取 JSON 字典。用法示例可在 [MQTT sensor](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration) 文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅以接收 JSON 字典负载并将其设置为传感器属性的 MQTT 主题。用法示例可在 [MQTT sensor](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration) 文档中找到。
  required: false
  type: string
name:
  description: 二进制传感器的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT 二进制传感器
off_delay:
  description: "对于仅发送 `on` 状态更新的传感器（如 PIR），此变量设置一个延迟（秒），之后传感器状态将更新回 `off`。"
  required: false
  type: integer
payload_available:
  description: 表示 `online` 状态的字符串。
  required: false
  type: string
  default: online
payload_not_available:
  description: 表示 `offline` 状态的字符串。
  required: false
  type: string
  default: offline
payload_off:
  description: 表示 `off` 状态的字符串。它将与 `state_topic` 中的消息进行比较（详情请参见 `value_template`）
  required: false
  type: string
  default: "OFF"
payload_on:
  description: 表示 `on` 状态的字符串。它将与 `state_topic` 中的消息进行比较（详情请参见 `value_template`）
  required: false
  type: string
  default: "ON"
platform:
  description: 必须为 `binary_sensor`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload) 中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时要使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
state_topic:
  description: 订阅以接收传感器状态的 MQTT 主题。有效状态为 `OFF` 和 `ON`。可以使用 `payload_off` 和 `payload_on` 配置选项设置自定义的 `OFF` 和 `ON` 值。
  required: true
  type: string
unique_id:
  description: 唯一标识此传感器的 ID。如果两个传感器具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时为必需。
  required: false
  type: string
value_template:
  description: "定义[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，返回一个字符串，用于与 `payload_on`/`payload_off` 或空字符串进行比较；如果是空字符串，则 MQTT 消息将被移除。当 `payload_on` 和 `payload_off` 足以匹配您的负载时（即不需要对原始消息进行预处理），请移除此选项。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，并且在您于其设置中手动使其可见之前，不会显示在仪表盘上。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## 示例

本节中，您将找到一些如何使用此传感器的实际示例。

### 包含 JSON 数据的完整配置

这是一个从 JSON 格式的 MQTT 消息中提取状态的配置示例。要测试，您可以使用随 `mosquitto` 提供的命令行工具 `mosquitto_pub` 或 `mosquitto-clients` 软件包发送 MQTT 消息。

要手动设置二进制传感器的状态：

```bash
mosquitto_pub -h 127.0.0.1 -t home-assistant/window/availability -m "online"
mosquitto_pub -h 127.0.0.1 -t home-assistant/window/contact -m '{"state":"ON"}'
mosquitto_pub -h 127.0.0.1 -t home-assistant/window/contact -m '{"state":"OFF"}'
```

下面的示例展示了二进制传感器的完整配置：


```yaml
# Example configuration.yaml entry
mqtt:
  - binary_sensor:
      name: "Window Contact Sensor"
      state_topic: "bedroom/window/contact"
      payload_on: "ON"
      availability:
        - topic: "bedroom/window/availability"
          payload_available: "online"
          payload_not_available: "offline"
      qos: 0
      device_class: opening
      value_template: "{{ value_json.state }}"
```


### 每次在 state_topic 上收到消息时切换二进制传感器


```yaml
# Example configuration.yaml entry
mqtt:
  - binary_sensor:
      state_topic: "lab_button/cmnd/POWER"
      value_template: "{%if is_state(entity_id,\"on\")-%}OFF{%-else-%}ON{%-endif%}"
```


### 使用 ESPEasy 获取设备状态

假设您已使用 [ESPEasy](https://github.com/letscontrolit/ESPEasy) 刷写了 ESP8266 单元。在“Config”下为您的设备设置了名称（“Unit Name:”）（此处为“bathroom”）。存在一个用于 MQTT、协议为“OpenHAB MQTT”的“Controller”配置，并且条目（“Controller Subscribe:”和“Controller Publish:”）已调整以满足您的需求。在此示例中，主题带有“home”前缀。另外，在“Devices”选项卡中添加一个“Switch Input”，名称为“switch”，值为“button”。

一旦单元上线，您将获得所连接按钮的状态。

```txt
home/bathroom/status Connected
...
home/bathroom/switch/button 1
```

配置将如下例所示：

```yaml
# Example configuration.yaml entry
mqtt:
  - binary_sensor:
      name: Bathroom
      state_topic: "home/bathroom/switch/button"
      payload_on: "1"
      payload_off: "0"
```
