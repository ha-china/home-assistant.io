---
title: "MQTT 防盗报警控制面板"
description: "介绍如何将支持 MQTT 的报警面板集成到 Home Assistant 中。"
ha_release: 0.7.4
ha_iot_class: Configurable
ha_domain: mqtt
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MQTT 防盗报警控制面板** {% term integration %} 集成可以控制支持 MQTT 的报警面板。报警图标在从 `state_topic` 接收到新状态后会改变状态。如果这些消息以 *RETAIN* 标志发布，MQTT 报警面板将在订阅后立即收到状态更新，并以正确的状态启动。否则，初始状态将为 `unknown`。

该 {% term integration %} 可以接受来自报警面板的以下状态（小写）：

- `disarmed`
- `armed_home`
- `armed_away`
- `armed_night`
- `armed_vacation`
- `armed_custom_bypass`
- `pending`
- `triggered`
- `arming`
- `disarming`

当用户与 Home Assistant 前端交互时，该 {% term integration %} 可以通过向 `command_topic` 发布消息来控制您的报警面板。

## 配置

{% include integrations/mqtt_config_methods.md item="alarm control panel" platform="alarm_control_panel" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - alarm_control_panel:
      state_topic: "home/alarm"
      command_topic: "home/alarm/set"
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
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后接收到的 `payload_available` 或 `payload_not_available` 将决定可用性。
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
code:
  description: 如果定义了此项，则指定一个用于在前端布防或撤防报警的代码。请注意，该代码在本地进行验证，并阻止向远程设备发送 MQTT 消息。对于远程代码验证，可以将代码配置为特殊值 `REMOTE_CODE`（数字代码）或 `REMOTE_CODE_TEXT`（文本代码）。在这种情况下，本地代码验证将被绕过，但前端仍会显示数字或文本代码输入对话框。使用 `command_template` 将代码发送到远程设备。远程代码验证的示例配置[可在此处找到](#configurations-with-remote-code-validation)。
  required: false
  type: string
code_arm_required:
  description: 如果为 true，则布防报警需要输入代码。如果为 false，则不验证代码。
  required: false
  type: boolean
  default: true
code_disarm_required:
  description: 如果为 true，则撤防报警需要输入代码。如果为 false，则不验证代码。
  required: false
  type: boolean
  default: true
code_trigger_required:
  description: 如果为 true，则触发报警需要输入代码。如果为 false，则不验证代码。
  required: false
  type: boolean
  default: true
command_template:
  description: "用于命令载荷的[模板](/home-assistant/docs/templating/where-to-use/#mqtt)。可用变量：`action` 和 `code`。"
  required: false
  type: template
  default: action
command_topic:
  description: 用于发布更改报警状态命令的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`alarm_control_panel.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾添加数字来创建实体 ID。在使用 `unique_id` 的情况下，`default_entity_id` 仅在实体首次添加时使用。设置此项后，如果实体被删除后重新添加，它将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用状态。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的载荷的编码。设置为 `""` 可禁用对接收载荷的解码。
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
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `json_attributes_topic` 接收的消息中提取 JSON 字典。用法示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。用法示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 报警的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Alarm
payload_arm_away:
  description: 用于在报警面板上设置离家布防（armed-away）模式的载荷。
  required: false
  type: string
  default: ARM_AWAY
payload_arm_home:
  description: 用于在报警面板上设置在家布防（armed-home）模式的载荷。
  required: false
  type: string
  default: ARM_HOME
payload_arm_night:
  description: 用于在报警面板上设置夜间布防（armed-night）模式的载荷。
  required: false
  type: string
  default: ARM_NIGHT
payload_arm_vacation:
  description: 用于在报警面板上设置度假布防（armed-vacation）模式的载荷。
  required: false
  type: string
  default: ARM_VACATION
payload_arm_custom_bypass:
  description: 用于在报警面板上设置自定义旁路布防（armed-custom-bypass）模式的载荷。
  required: false
  type: string
  default: ARM_CUSTOM_BYPASS
payload_available:
  description: 表示可用状态的载荷。
  required: false
  type: string
  default: online
payload_disarm:
  description: 用于撤防报警面板的载荷。
  required: false
  type: string
  default: DISARM
payload_not_available:
  description: 表示不可用状态的载荷。
  required: false
  type: string
  default: offline
payload_trigger:
  description: 用于触发报警面板报警的载荷。
  required: false
  type: string
  default: TRIGGER
platform:
  description: 必须为 `alarm_control_panel`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 等级。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有 retain 标志。
  required: false
  type: boolean
  default: false
state_topic:
  description: "用于接收状态更新的 MQTT 主题。载荷为 \"None\" 时会将状态重置为 `unknown`。空载荷将被忽略。有效的状态载荷为：`armed_away`、`armed_custom_bypass`、`armed_home`、`armed_night`、`armed_vacation`、`arming`、`disarmed`、`disarming`、`pending` 和 `triggered`。"
  required: true
  type: string
supported_features:
  description: 报警控制面板支持的功能列表。可用的列表选项为 `arm_home`、`arm_away`、`arm_night`、`arm_vacation`、`arm_custom_bypass` 和 `trigger`。
  required: false
  type: list
  default: ["arm_home", "arm_away", "arm_night", "arm_vacation", "arm_custom_bypass", "trigger"]
unique_id:
   description: 唯一标识此报警面板的 ID。如果两个报警面板具有相同的唯一 ID，Home Assistant 将抛出异常。在基于设备的发现中使用时为必需项。
   required: false
   type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取值。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会显示在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## 示例

在本节中，您可以找到一些使用此报警控制面板的实际示例。

### 支持部分功能的配置

下面的示例展示了一个完整的配置，其中报警面板仅支持 `arm_home` 和 `arm_away` 功能。


```yaml
# Example with partial feature support
mqtt:
  - alarm_control_panel:
      name: "Alarm Panel"
      supported_features:
        - arm_home
        - arm_away
      state_topic: "alarmdecoder/panel"
      command_topic: "alarmdecoder/panel/set"
```


### 使用本地代码验证的配置

下面的示例展示了一个使用本地代码验证的完整配置。


```yaml
# Example using text based code with local validation configuration.yaml
mqtt:
  - alarm_control_panel:
      name: "Alarm Panel With Numeric Keypad"
      state_topic: "alarmdecoder/panel"
      value_template: "{{value_json.state}}"
      command_topic: "alarmdecoder/panel/set"
      code: mys3cretc0de
```


### 使用远程代码验证的配置

下面的示例展示了一个使用远程代码验证和 `command_template` 的完整配置。


```yaml
# Example using text code with remote validation configuration.yaml
mqtt:
  - alarm_control_panel:
      name: "Alarm Panel With Text Code Dialog"
      state_topic: "alarmdecoder/panel"
      value_template: "{{ value_json.state }}"
      command_topic: "alarmdecoder/panel/set"
      code: REMOTE_CODE_TEXT
      command_template: >
        { "action": "{{ action }}", "code": "{{ code }}" }
```

```yaml
# Example using numeric code with remote validation configuration.yaml
mqtt:
  - alarm_control_panel:
      name: "Alarm Panel With Numeric Keypad"
      state_topic: "alarmdecoder/panel"
      value_template: "{{ value_json.state }}"
      command_topic: "alarmdecoder/panel/set"
      code: REMOTE_CODE
      command_template: >
        { "action": "{{ action }}", "code": "{{ code }}" }
```


{% caution %}
当您的 MQTT 连接不安全时，这将以未受保护的方式通过网络发送您的机密代码！
{% endcaution %}
