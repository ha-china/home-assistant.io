---
title: "MQTT 气候（HVAC）"
description: "如何将 MQTT 气候集成到 Home Assistant 的说明。"
ha_release: 0.55
ha_iot_class: Local Polling
ha_domain: mqtt
---

**MQTT 气候** {% term integration %} 集成让您可以控制支持 MQTT 的 HVAC 设备。

## 配置

{% include integrations/mqtt_config_methods.md item="climate" platform="climate" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - climate:
      name: Study
      mode_command_topic: "study/ac/mode/set"
```

{% configuration %}
action_template:
  description: 用于渲染在 `action_topic` 上接收到的值的模板。
  required: false
  type: template
action_topic:
  description: >-
    用于订阅当前动作（action）变化的 MQTT 主题。如果设置了此项，气候图表将使用接收到的值作为数据源。"None" 负载会重置当前动作状态。空负载将被忽略。
    有效的动作值：`off`、`heating`、`cooling`、`drying`、`idle`、`fan`。
  required: false
  type: string
availability:
  description: 用于订阅以接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。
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
      description: 用于订阅以接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后接收到的 `payload_available` 或 `payload_not_available` 决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于订阅以接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。
  required: false
  type: string
current_humidity_template:
  description: 用于渲染在 `current_humidity_topic` 上接收到的值的模板。
  required: false
  type: template
current_humidity_topic:
  description: 用于监听当前湿度的 MQTT 主题。接收到 `"None"` 值将重置当前湿度。空值（`'''`）将被忽略。
  required: false
  type: string
current_temperature_template:
  description: 用于渲染在 `current_temperature_topic` 上接收到的值的模板。
  required: false
  type: template
current_temperature_topic:
  description: 用于监听当前温度的 MQTT 主题。接收到 `"None"` 值将重置当前温度。空值（`'''`）将被忽略。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`climate.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布消息的负载的编码。设置为 `""` 可禁用对传入负载的解码。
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
fan_mode_command_template:
  description: 用于渲染发送到 `fan_mode_command_topic` 的值的模板。
  required: false
  type: template
fan_mode_command_topic:
  description: 用于发布更改风扇模式命令的 MQTT 主题。
  required: false
  type: string
fan_mode_state_template:
  description: 用于渲染在 `fan_mode_state_topic` 上接收到的值的模板。
  required: false
  type: template
fan_mode_state_topic:
  description: 用于订阅 HVAC 风扇模式变化的 MQTT 主题。如果未设置此项，风扇模式将以乐观模式工作（见下文）。"None" 负载会重置风扇模式状态。空负载将被忽略。
  required: false
  type: string
fan_modes:
  description: 支持的风扇模式列表。
  required: false
  default: ['auto', 'low', 'medium', 'high']
  type: list
group:
  description: 成员气候实体的唯一 ID 列表。如果该气候实体代表一个气候组，则设置此项。
  required: false
  type: list
initial:
  description: 设置初始目标温度。默认值取决于温度单位，为 21° 或 69.8°F。
  required: false
  type: float
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。用法示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 用于订阅以接收 JSON 字典负载并将其设置为传感器属性的 MQTT 主题。用法示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
max_humidity:
  description: 可设置的最大目标湿度百分比。
  required: false
  type: float
  default: 99
max_temp:
  description: 可用的最大设定点。默认值取决于温度单位，为 35°C 或 95°F。
  type: float
  required: false
message_expiry_interval:
  description: "控制从 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
min_humidity:
  description: 可设置的最小目标湿度百分比。
  required: false
  type: float
  default: 30
min_temp:
  description: 可用的最小设定点。默认值取决于温度单位，为 7°C 或 44.6°F。
  type: float
  required: false
mode_command_template:
  description: 用于渲染发送到 `mode_command_topic` 的值的模板。
  required: false
  type: template
mode_command_topic:
  description: 用于发布更改 HVAC 运行模式命令的 MQTT 主题。
  required: false
  type: string
mode_state_template:
  description: 用于渲染在 `mode_state_topic` 上接收到的值的模板。
  required: false
  type: template
mode_state_topic:
  description: 用于订阅 HVAC 运行模式变化的 MQTT 主题。如果未设置此项，运行模式将以乐观模式工作（见下文）。"None" 负载会重置为 `unknown` 状态。空负载将被忽略。
  required: false
  type: string
modes:
  description: 支持的模式列表。必须是默认值的子集。
  required: false
  default: ['auto', 'off', 'cool', 'heat', 'dry', 'fan_only']
  type: list
name:
  description: HVAC 的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT HVAC
optimistic:
  description: 定义气候是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "如果未定义状态主题则为 `true`，否则为 `false`。"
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
payload_off:
  description: 发送以关闭设备的负载。
  required: false
  type: string
  default: "OFF"
payload_on:
  description: 发送以打开设备的负载。
  required: false
  type: string
  default: "ON"
power_command_template:
  description: 用于渲染发送到 `power_command_topic` 的值的模板。`value` 参数是为 `payload_on` 或 `payload_off` 设置的负载。
  required: false
  type: template
power_command_topic:
  description: 用于发布更改 HVAC 电源状态命令的 MQTT 主题。如果通过 `climate.turn_on` 动作打开气候，则发送使用 `payload_on` 配置的负载；如果通过 `climate.turn_off` 动作关闭气候，则发送使用 `payload_off` 配置的负载。请注意，`climate.turn_on` 和 `climate.turn_off` 动作不支持 `optimistic` 模式。调用这些动作时，它们会向设备发送电源命令，但不会以乐观方式更新气候实体的状态。气候设备应通过 `mode_state_topic` 报告其状态。
  required: false
  type: string
precision:
  description: 此设备所需的精度。可用于匹配您实际恒温器的精度。支持的值为 `0.1`、`0.5` 和 `1.0`。
  required: false
  type: float
  default: 摄氏度为 0.1，华氏度为 1.0。
preset_mode_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `preset_mode_command_topic` 的负载。
  required: false
  type: template
preset_mode_command_topic:
  description: 用于发布更改预设模式命令的 MQTT 主题。
  required: false
  type: string
preset_mode_state_topic:
  description: 用于订阅以接收基于预设的气候速度的 MQTT 主题。当接收到预设 'none' 或 `None` 时，`preset_mode` 将被重置。
  required: false
  type: string
preset_mode_value_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `preset_mode_state_topic` 上接收到的负载中提取 `preset_mode` 值。
  required: false
  type: template
preset_modes:
  description: 此气候支持的预设模式列表。常见示例包括 `eco`、`away`、`boost`、`comfort`、`home`、`sleep` 和 `activity`。
  required: false
  type: [list]
  default: []
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 定义发布的消息是否应设置保留（retain）标志。
  required: false
  type: boolean
  default: false
swing_horizontal_mode_command_template:
  description: 用于渲染发送到 `swing_horizontal_mode_command_topic` 的值的模板。
  required: false
  type: template
swing_horizontal_mode_command_topic:
  description: 用于发布更改水平摆动模式命令的 MQTT 主题。
  required: false
  type: string
swing_horizontal_mode_state_template:
  description: 用于渲染在 `swing_horizontal_mode_state_topic` 上接收到的值的模板。
  required: false
  type: template
swing_horizontal_mode_state_topic:
  description: 用于订阅 HVAC 水平摆动模式变化的 MQTT 主题。如果未设置此项，水平摆动模式将以乐观模式工作（见下文）。
  required: false
  type: string
swing_horizontal_modes:
  description: 支持的水平摆动模式列表。
  required: false
  default: ['on', 'off']
  type: list
swing_mode_command_template:
  description: 用于渲染发送到 `swing_mode_command_topic` 的值的模板。
  required: false
  type: template
swing_mode_command_topic:
  description: 用于发布更改摆动模式命令的 MQTT 主题。
  required: false
  type: string
swing_mode_state_template:
  description: 用于渲染在 `swing_mode_state_topic` 上接收到的值的模板。
  required: false
  type: template
swing_mode_state_topic:
  description: 用于订阅 HVAC 摆动模式变化的 MQTT 主题。如果未设置此项，摆动模式将以乐观模式工作（见下文）。
  required: false
  type: string
swing_modes:
  description: 支持的摆动模式列表。
  required: false
  default: ['on', 'off']
  type: list
target_humidity_command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `target_humidity_command_topic` 的负载。
  required: false
  type: template
target_humidity_command_topic:
  description: 用于发布更改目标湿度命令的 MQTT 主题。
  required: false
  type: string
target_humidity_state_topic:
  description: 用于订阅以接收目标湿度的 MQTT 主题。如果未设置此项，目标湿度将以乐观模式工作（见下文）。接收到 `"None"` 值将重置目标湿度。空值（`'''`）将被忽略。
  required: false
  type: string
target_humidity_state_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于为气候 `target_humidity` 状态提取值。
  required: false
  type: template
temperature_command_template:
  description: 用于渲染发送到 `temperature_command_topic` 的值的模板。
  required: false
  type: template
temperature_command_topic:
  description: 用于发布更改目标温度命令的 MQTT 主题。
  required: false
  type: string
temperature_high_command_template:
  description: 用于渲染发送到 `temperature_high_command_topic` 的值的模板。
  required: false
  type: template
temperature_high_command_topic:
  description: 用于发布更改上限目标温度命令的 MQTT 主题。
  required: false
  type: string
temperature_high_state_template:
  description: 用于渲染在 `temperature_high_state_topic` 上接收到的值的模板。接收到 `"None"` 值将重置上限温度设定点。空值（`""'`）将被忽略。
  required: false
  type: template
temperature_high_state_topic:
  description: 用于订阅上限目标温度变化的 MQTT 主题。如果未设置此项，上限目标温度将以乐观模式工作（见下文）。
  required: false
  type: string
temperature_low_command_template:
  description: 用于渲染发送到 `temperature_low_command_topic` 的值的模板。
  required: false
  type: template
temperature_low_command_topic:
  description: 用于发布更改下限目标温度命令的 MQTT 主题。
  required: false
  type: string
temperature_low_state_template:
  description: 用于渲染在 `temperature_low_state_topic` 上接收到的值的模板。接收到 `"None"` 值将重置下限温度设定点。空值（`""`）将被忽略。
  required: false
  type: template
temperature_low_state_topic:
  description: 用于订阅下限目标温度变化的 MQTT 主题。如果未设置此项，下限目标温度将以乐观模式工作（见下文）。
  required: false
  type: string
temperature_state_template:
  description: 用于渲染在 `temperature_state_topic` 上接收到的值的模板。
  required: false
  type: template
temperature_state_topic:
  description: 用于订阅目标温度变化的 MQTT 主题。如果未设置此项，目标温度将以乐观模式工作（见下文）。接收到 `"None"` 值将重置温度设定点。空值（`'''`）将被忽略。
  required: false
  type: string
temperature_unit:
  description: 定义设备的温度单位，`C` 或 `F`。如果未设置此项，温度单位将设置为系统温度单位。
  required: false
  type: string
temp_step:
  description: 温度设定点的步长。
  type: float
  required: false
  default: 1
unique_id:
   description: 唯一标识此 HVAC 设备的 ID。如果两个 HVAC 设备具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时为必需项。
   required: false
   type: string
value_template:
  description: 用于渲染 *所有* `*_state_topic` 上负载的默认模板。
  type: template
  required: false
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## 乐观模式

如果某个属性以*乐观模式*工作（即未设置相应的状态主题），Home Assistant 将假定发布到命令主题的任何状态更改都已生效，并在发布到命令主题后立即更改实体的内部状态。如果它不以乐观模式工作，则只有在设备通过状态主题确认所请求的更新后，实体的内部状态才会更新。您可以通过将 `optimistic` 选项设置为 `true` 来强制启用乐观模式。设置后，即使定义了状态主题，内部状态也始终会更新。

## 使用模板

对于所有 `*_state_topic`，可以指定一个模板，用于渲染这些主题上接收到的传入负载。此外，还可以将适用于所有状态主题的默认模板指定为 `value_template`。如果您接收到的负载是例如 JSON 格式，这会很有用。由于在 JSON 中，带引号的字符串（例如 `"foo"`）只是一个字符串，因此这也可用于去除引号。

假设您通过 `mode_state_topic` 接收到运行模式 `"auto"`，但该模式实际上只叫 `auto`，您可以这样做：


```yaml
mqtt:
  - climate:
      name: Study
      modes:
        - "off"
        - "heat"
        - "auto"
      mode_command_topic: "study/ac/mode/set"
      mode_state_topic: "study/ac/mode/state"
      mode_state_template: "{{ value_json }}"
```


这会将传入的 `"auto"` 解析为 JSON，结果为 `auto`。显然，在这种情况下，您也可以直接设置 `value_template: "{{ value_json }}"`。

同样，对于 `*_command_topic`，也可以指定一个模板来渲染这些主题上的传出负载。

## 示例

完整的配置示例如下所示。


```yaml
# Full example configuration.yaml entry
mqtt:
  - climate:
      name: Study
      modes:
        - "off"
        - "cool"
        - "fan_only"
      swing_horizontal_modes:
        - "on"
        - "off"
      swing_modes:
        - "on"
        - "off"
      fan_modes:
        - "high"
        - "medium"
        - "low"
      preset_modes:
        - "eco"
        - "sleep"
        - "activity"
      power_command_topic: "study/ac/power/set"
      preset_mode_command_topic: "study/ac/preset_mode/set"
      mode_command_topic: "study/ac/mode/set"
      mode_command_template: "{{ value if value=="off" else "on" }}"
      temperature_command_topic: "study/ac/temperature/set"
      fan_mode_command_topic: "study/ac/fan/set"
      swing_horizontal_mode_command_topic: "study/ac/swingH/set"
      swing_mode_command_topic: "study/ac/swing/set"
      precision: 1.0
```
