---
title: "MQTT 吸尘器"
description: "如何在 Home Assistant 中集成支持 MQTT 的吸尘器。"
ha_release: 0.54
ha_domain: mqtt
---

**MQTT 吸尘器**（MQTT Vacuum）{% term integration %} 允许您控制支持 MQTT 的吸尘器。
MQTT 吸尘器 {% term entity %} 的初始状态将设置为 `unknown`，设备可以通过发送 `null` 载荷作为状态来重置它。

## 配置

{% include integrations/mqtt_config_methods.md item="vacuum" platform="vacuum" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - vacuum:
      state_topic: state-topic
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
clean_segments_command_template:
  description: 定义一个[模板](/home-assistant/docs/configuration/templating/#using-command-templates-with-mqtt)，用于生成发送到 `clean_segments_command_topic` 的载荷。`value` 变量包含一个分段 ID 字符串列表。
  required: false
  type: template
clean_segments_command_topic:
  description: 用于发布 JSON 分段 ID 字符串列表的 MQTT 主题，指定需要清扫的分段。如果需要其他载荷格式，请使用 `clean_segments_command_template` 选项。在 MQTT 吸尘器支持分段清扫之前，可用分段必须由吸尘器在发布到 `state_topic` 的 JSON 载荷的 `segments` 属性中提供。使用 `clean_segments_command_topic` 还要求 MQTT 吸尘器已配置 `unique_id`。
  required: false
  type: string
command_topic:
  description: 用于发布控制吸尘器命令的 MQTT 主题。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`vacuum.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾添加数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的载荷编码。设置为 `""` 可禁用对接收载荷的解码。
  required: false
  type: string
  default: "utf-8"
fan_speed_list:
  description: 吸尘器可能的风速列表。
  required: false
  type: [string, list]
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `json_attributes_topic` 接收的消息中提取 JSON 字典。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。使用示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留的时间。此选项可防止代理保留过期消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 吸尘器的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Vacuum
payload_available:
  description: 表示可用状态的载荷。
  required: false
  type: string
  default: online
payload_clean_spot:
  description: 发送到 `command_topic` 以开始局部清扫周期的载荷。
  required: false
  type: string
  default: clean_spot
payload_locate:
  description: 发送到 `command_topic` 以定位吸尘器的载荷（通常会播放一首歌）。
  required: false
  type: string
  default: locate
payload_not_available:
  description: 表示不可用状态的载荷。
  required: false
  type: string
  default: offline
payload_pause:
  description: 发送到 `command_topic` 以暂停吸尘器的载荷。
  required: false
  type: string
  default: pause
payload_return_to_base:
  description: 发送到 `command_topic` 以告知吸尘器返回基座的载荷。
  required: false
  type: string
  default: return_to_base
payload_start:
  description: "发送到 `command_topic` 以开始清扫周期的载荷。"
  required: false
  type: string
  default: start
payload_stop:
  description: "发送到 `command_topic` 以停止清扫的载荷。"
  required: false
  type: string
  default: stop
platform:
  description: 必须为 `vacuum`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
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
send_command_topic:
  description: 用于向吸尘器发布自定义命令的 MQTT 主题。
  required: false
  type: string
set_fan_speed_topic:
  description: 用于发布控制吸尘器风速命令的 MQTT 主题。
  required: false
  type: string
state_topic:
  description: "用于接收来自吸尘器的状态消息的 MQTT 主题。在 `state_topic` 上接收的消息必须是有效的 JSON 字典，包含必需的 `state` 键，以及可选的 `fan_speed` 和 `segments` 键，如[示例](#configuration-example)所示。"
  required: false
  type: string
supported_features:
  description: "吸尘器支持的功能列表（可能的值为 `start`、`stop`、`pause`、`return_home`、`status`、`locate`、`clean_spot`、`fan_speed`、`send_command`）。"
  required: false
  type: [string, list]
  default: "`start`, `stop`, `return_home`, `status`, `clean_spot`"
unique_id:
   description: 唯一标识此吸尘器的 ID。如果两个吸尘器具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时必需。
   required: false
   type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## 配置示例

```yaml
# Example configuration.yaml entry
mqtt:
  - vacuum:
      name: "MQTT Vacuum"
      supported_features:
        - start
        - pause
        - stop
        - return_home
        - status
        - locate
        - clean_spot
        - fan_speed
        - send_command
      command_topic: "vacuum/command"
      clean_segments_command_topic: "vacuum/clean_segments"
      set_fan_speed_topic: "vacuum/set_fan_speed"
      fan_speed_list:
        - min
        - medium
        - high
        - max
      send_command_topic: "vacuum/send_command"
```

## MQTT 协议

此集成的配置需要如下所示的 MQTT 协议。

### 基本命令

MQTT 主题：`vacuum/command`

可能的 MQTT 载荷：

- `start` - 开始清扫
- `pause` - 暂停清扫
- `return_to_base` - 返回基座/充电座
- `stop` - 停止吸尘器。
- `clean_spot` - 开始一个局部清扫周期
- `locate` - 定位吸尘器（通常通过播放一首歌）

### 发送自定义命令

吸尘器的 send_command 允许三个参数：

- entity_id
- command
- params - 可选

如果未提供 params，则将 command 作为载荷发送到 MQTT send_command 主题。
如果提供了 params，服务将发送具有如下结构的 JSON 作为载荷：

```json
{
  'command': 'command',
  'param1-key': 'param1-value'
}
```

动作（action）触发器示例：

```yaml
- alias: "Push command based on sensor"
    triggers:
      - trigger: state
        entity_id: sensor.sensor
    actions:
      - action: vacuum.send_command
        target:
          entity_id: vacuum.vacuum_entity
        data:
          command: "custom_command"
          params:
            - key: value
```

MQTT 主题：`vacuum/send_command`

### 状态/传感器更新

MQTT 主题：`vacuum/state`

MQTT 载荷：

```json
{
    "state": "docked",
    "fan_speed": "off",
    "segments": {
      "1": "Kitchen",
      "2": "Living room"
    }
}
```

状态必须是 Home Assistant 支持的吸尘器状态之一：

- cleaning（清扫中），
- docked（已停靠），
- paused（已暂停），
- idle（空闲），
- returning（返回中），
- error（错误）。

MQTT 载荷中可选的 `segments` 属性应包含 MQTT 吸尘器可清扫的可用分段的映射。当此映射发生变化时，Home Assistant 可以引导您完成一个修复流程，以更新吸尘器的分段与区域的映射。

### 设置风速

MQTT 主题：`vacuum/set_fan_speed`

可能的 MQTT 载荷：

- `min` - 最小风速
- `medium` - 中等风速
- `high` - 高风速
- `max` - 最大风速

## 使用示例

### 与无云端小米吸尘器配合使用

此集成由无云端的小米吸尘器 Web 界面 [Valetudo](https://github.com/Hypfer/Valetudo) 支持。

### 改装非 Wi-Fi 吸尘器

- 使用 ESP8266 改装您的旧款 Roomba。[此仓库](https://github.com/johnboiles/esp-roomba-mqtt)提供 MQTT 客户端固件。
- 如果您拥有非 Wi-Fi 的 Neato 吸尘器，可以参考[此仓库](https://github.com/jeroenterheerdt/neato-serial)，它使用 Raspberry Pi 改装旧款 Neato。
