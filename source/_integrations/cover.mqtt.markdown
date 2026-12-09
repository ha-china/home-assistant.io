---
title: "MQTT 窗帘"
description: "如何将 MQTT 窗帘集成到 Home Assistant 的说明。"
ha_iot_class: Configurable
ha_release: 0.18
ha_domain: mqtt
---

**MQTT 窗帘**（cover）{% term integration %} 允许您控制 MQTT 窗帘（例如百叶窗、卷帘或车库门）。

## 配置

窗帘实体可以处于以下状态（`open`、`opening`、`closed` 或 `closing`）。

如果配置了 `state_topic`，则只有在 `state_topic` 上收到与 `state_open`、`state_opening`、`state_closed` 或 `state_closing` 匹配的 MQTT 消息后，实体的状态才会更新。对于只报告 3 种状态（`opening`、`closing`、`stopped`）的窗帘，可以配置 `state_stopped` 状态来指示设备未在移动。当在 `state_topic` 上收到此载荷（payload）且未配置 `position_topic` 时，如果窗帘状态为 `closing`，则窗帘将被设置为 `closed` 状态，否则设置为 `open` 状态。如果设置了 `position_topic`，则将根据窗帘的位置将其状态设置为 `open` 或 `closed`。

如果窗帘报告其位置，可以配置 `position_topic` 来接收位置信息。如果未配置 `state_topic`，则在收到位置信息时，窗帘的状态将被设置为 `open` 或 `closed`。

如果窗帘报告其倾斜位置，可以配置 `tilt_status_topic` 来接收倾斜位置。要描述百叶叶片在何处打开和关闭，请参阅[倾斜位置](#tilt-positions)。
如果同时定义了位置主题和状态主题，则设备状态（`open`、`opening`、`closed` 或 `closing`）将由状态主题设置，而窗帘位置将由位置主题设置。

如果既未定义状态主题也未定义位置主题，窗帘将以乐观（optimistic）模式工作。在此模式下，窗帘会在 Home Assistant 发送每条命令后立即改变状态（`open` 或 `closed`）。如果定义了状态主题/位置主题，窗帘将等待 `state_topic` 或 `position_topic` 上的消息。

即使定义了 `state_topic` / `position_topic`，也可以强制启用乐观模式。如果您发现窗帘操作不正确，可以尝试启用它（Google Home 仪表可能需要乐观模式，因为它通常在发送 `set_cover_position` 后立即向您的 Home Assistant 发送请求，这种情况下 MQTT 可能太慢）。

`mqtt` 窗帘平台可选地支持一组 `availability` 主题，用于从 MQTT 窗帘设备接收在线和离线消息（birth 和 LWT 消息）。在正常运行期间，如果 MQTT 窗帘设备离线（即向任何 `availability` 主题发布匹配的 `payload_not_available`），Home Assistant 将把该窗帘显示为“不可用”。如果这些消息以 `retain` 标志发布，窗帘将在订阅后立即收到更新，Home Assistant 启动时会显示窗帘的正确可用性状态。如果未设置 `retain` 标志，Home Assistant 启动时将把该窗帘显示为“不可用”。

{% include integrations/mqtt_config_methods.md item="cover" platform="cover" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      command_topic: "living-room-cover/set"
```

{% configuration %}
availability:
  description: "用于接收可用性（在线/离线）更新的 MQTT 主题订阅列表。不得与 `availability_topic` 一起使用。"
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
  description: "用于从 MQTT 窗帘设备接收 birth 和 LWT 消息的 MQTT 订阅主题。如果未定义 `availability` 主题，窗帘的可用性状态将始终为 `available`。如果定义了 `availability` 主题，窗帘的可用性状态默认为 `unavailable`。不得与 `availability` 一起使用。"
  required: false
  type: string
closed_tilt_positions:
  description: "百叶叶片关闭的倾斜位置：`0`、`100` 或两者。覆盖从 `tilt_start_angle` 和 `tilt_end_angle` 推导出的关闭倾斜位置。请参阅[倾斜位置](#tilt-positions)。"
  required: false
  type: list
  default: "如果设置了角度，则为百叶叶片处于最平坦状态的端点。否则，如果 `open_tilt_position` 为 `0`，则为 `100`，否则为 `0`。"
command_topic:
  description: 用于发布控制窗帘命令的 MQTT 主题。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称自动生成实体 ID。例如 `cover.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 设置[设备类别](/home-assistant/integrations/cover/#device-class)，它控制 UI 中显示的图标以及打开和关闭按钮上的箭头。`device_class` 可以为 `null`。
  required: false
  type: string
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用它。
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
  description: 成员窗帘实体的唯一 ID 列表。当窗帘实体代表一个窗帘组时设置此项。
  required: false
  type: list
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `json_attributes_topic` 上收到的消息中提取 JSON 字典。用法示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档中找到。"
  required: false
  type: template
json_attributes_topic:
  description: 订阅用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。用法示例可在 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档中找到。
  required: false
  type: string
message_expiry_interval:
  description: "控制从 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留多长时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
  description: 窗帘的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Cover
open_tilt_position:
  description: 百叶叶片打开的倾斜位置，范围为 0 到 100。覆盖从 `tilt_start_angle` 和 `tilt_end_angle` 推导出的打开倾斜位置。请参阅[倾斜位置](#tilt-positions)。
  required: false
  type: integer
  default: "如果设置了角度，则为角度为 0 度的位置，否则为 `100`。"
optimistic:
  description: 定义窗帘是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "如果定义了状态或位置主题，则为 `false`，否则为 `true`。"
payload_available:
  description: 表示在线状态的载荷。
  required: false
  type: string
  default: online
payload_close:
  description: 关闭窗帘的命令载荷。
  required: false
  type: string
  default: CLOSE
payload_not_available:
  description: 表示离线状态的载荷。
  required: false
  type: string
  default: offline
payload_open:
  description: 打开窗帘的命令载荷。
  required: false
  type: string
  default: OPEN
payload_stop:
  description: 停止窗帘的命令载荷。
  required: false
  type: string
  default: STOP
payload_stop_tilt:
  description: 停止倾斜的命令载荷。
  required: false
  type: string
  default: stop
platform:
  description: 必须为 `cover`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
position_closed:
  description: 表示关闭位置的数字。
  required: false
  type: integer
  default: 0
position_open:
  description: 表示打开位置的数字。
  required: false
  type: integer
  default: 100
position_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，可用于从 `position_topic` 主题中提取载荷。在模板中可以使用以下变量：`entity_id`、`position_open`；`position_closed`；`tilt_min`；`tilt_max`。`entity_id` 可用于借助 [states](/home-assistant/docs/templating/states/) 模板函数引用实体的属性；"
  required: false
  type: template
position_topic:
  description: 订阅用于接收窗帘位置消息的 MQTT 主题。
  required: false
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 定义发布的消息是否应设置 retain 标志。
  required: false
  type: boolean
  default: false
set_position_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于定义要发送到 `set_position_topic` 主题的位置。传入的位置值可在模板 `{{ position }}` 中使用。在模板中可以使用以下变量：`entity_id`、`position`（以百分比表示的目标位置）；`position_open`；`position_closed`；`tilt_min`；`tilt_max`。`entity_id` 可用于借助 [states](/home-assistant/docs/templating/states/) 模板函数引用实体的属性；"
  required: false
  type: template
set_position_topic:
  description: "用于发布位置命令的 MQTT 主题。如果要使用位置主题，还需要设置 position_topic。如果位置主题需要的值不在 `position_closed` - `position_open` 范围内，请使用模板。如果未定义模板且 `position_closed != 100` 且 `position_open != 0`，则会从百分比位置计算出正确的位置值。"
  required: false
  type: string
state_closed:
  description: 表示关闭状态的载荷。
  required: false
  type: string
  default: closed
state_closing:
  description: 表示正在关闭状态的载荷。
  required: false
  type: string
  default: closing
state_open:
  description: 表示打开状态的载荷。
  required: false
  type: string
  default: open
state_opening:
  description: 表示正在打开状态的载荷。
  required: false
  type: string
  default: opening
state_stopped:
  description: 表示停止状态的载荷（适用于不报告 `open`/`closed` 状态的窗帘）。
  required: false
  type: string
  default: stopped
state_topic:
  description: 订阅用于接收窗帘状态消息的 MQTT 主题。状态主题只能读取（`open`、`opening`、`closed`、`closing` 或 `stopped`）状态。"None" 载荷会重置为 `unknown` 状态。空载荷会被忽略。
  required: false
  type: string
tilt_command_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，可用于从 `tilt_command_topic` 主题中提取载荷。在模板中可以使用以下变量：`entity_id`、`tilt_position`（以百分比表示的目标倾斜位置）；`position_open`；`position_closed`；`tilt_min`；`tilt_max`。`entity_id` 可用于借助 [states](/home-assistant/docs/templating/states/) 模板函数引用实体的属性；"
  required: false
  type: template
tilt_command_topic:
  description: 用于发布控制窗帘倾斜命令的 MQTT 主题。
  required: false
  type: string
tilt_end_angle:
  description: 百叶叶片在 `tilt_max` 处的角度，范围为 -90 到 90 度。必须与 `tilt_start_angle` 一起设置。请参阅[倾斜位置](#tilt-positions)。
  required: false
  type: integer
tilt_max:
  description: 最大倾斜值。
  required: false
  type: integer
  default: 100
tilt_min:
  description: 最小倾斜值。
  required: false
  type: integer
  default: 0
tilt_optimistic:
  description: 确定倾斜是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "如果未定义 `tilt_status_topic`，则为 `true`，否则为 `false`"
tilt_start_angle:
  description: 百叶叶片在 `tilt_min` 处的角度，范围为 -90 到 90 度。必须与 `tilt_end_angle` 一起设置。请参阅[倾斜位置](#tilt-positions)。
  required: false
  type: integer
tilt_status_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，可用于从 `tilt_status_topic` 主题中提取载荷。在模板中可以使用以下变量：`entity_id`、`position_open`；`position_closed`；`tilt_min`；`tilt_max`。`entity_id` 可用于借助 [states](/home-assistant/docs/templating/states/) 模板函数引用实体的属性；"
  required: false
  type: template
tilt_status_topic:
  description: 订阅用于接收倾斜状态更新值的 MQTT 主题。
  required: false
  type: string
unique_id:
  description: 唯一标识此窗帘的 ID。如果两个窗帘具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，可用于从 `state_topic` 主题中提取载荷。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，该实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}


{% note %}
MQTT 窗帘期望位置和倾斜值在 0 到 100 的范围内。对于位置，0 表示关闭位置，100 表示完全打开位置。对于倾斜，请参阅[倾斜位置](#tilt-positions)。
如果位置 `min` 或 `max` 设置为不同的范围，例如 40 到 140，则在向设备发送命令时，范围将调整为设备范围（位置 0 将向设备发送值 40），而当从设备接收到位置载荷时，它将被调整回 0 到 100 的范围（设备值 40 将报告窗帘位置 0）。
如果 `min` 设置为 100 且 `max` 设置为 `0`，则 `min` 和 `max` 还可用于反转设备的方向，设备操作将被反转。例如，将位置设置为 40 时，将向设备发送值 60。
{% endnote %}

## 倾斜位置

倾斜位置是从 0 到 100 的百分比，其中 0 是 `tilt_min`，100 是 `tilt_max`。要告诉 Home Assistant 百叶叶片在何处打开、在何处关闭，请使用 `tilt_start_angle` 和 `tilt_end_angle` 设置百叶叶片在 `tilt_min` 和 `tilt_max` 处的角度。百叶叶片的角度介于 -90 到 90 度之间：

- 在 0 度时，叶片垂直于窗帘，光线可以通过。
- 在 -90 或 90 度时，叶片平躺在窗帘平面内，因此叶片是关闭的。

Home Assistant 使用这些角度计算出打开倾斜位置（角度最接近 0 度的位置）和关闭倾斜位置（叶片最平坦的端点）。例如，从 `tilt_min` 处的 -90 度转到 `tilt_max` 处的 90 度的叶片，在 50 处为打开，在 0 和 100 两处均为关闭。

如果您不知道叶片的角度，可以改为设置 `open_tilt_position` 和 `closed_tilt_positions`。您也可以将它们与角度一起设置，以覆盖从角度推导出的位置。

当设置了角度或倾斜位置时：

- 打开倾斜会将叶片移动到打开倾斜位置。
- 关闭倾斜会将叶片移动到关闭倾斜位置。如果叶片在两端都是关闭的，它们将移动到最平坦的端点。如果两端同样平坦，它们将移动到距当前倾斜位置最近的端点，如果倾斜位置未知，则移动到 0。
- 切换倾斜时，如果叶片处于关闭倾斜位置，则打开叶片，否则关闭叶片。

当这些选项都未设置时，打开倾斜将向 `tilt_command_topic` 发送 `100`，关闭倾斜将发送 `0`。

## 示例

在本节中，您将找到一些如何使用此平台的实际示例。

### 不带倾斜的完整状态主题配置

下面的示例展示了仅使用状态主题、不带倾斜的窗帘的完整配置。


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      name: "MQTT Cover"
      command_topic: "living-room-cover/set"
      state_topic: "living-room-cover/state"
      availability:
        - topic: "living-room-cover/availability"
      qos: 0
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
      value_template: "{{ value.x }}"
```


### 不带倾斜的完整位置主题配置

下面的示例展示了使用位置主题、不带倾斜的窗帘的完整配置。


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      name: "MQTT Cover"
      command_topic: "living-room-cover/set"
      position_topic: "living-room-cover/position"
      availability:
        - topic: "living-room-cover/availability"
      set_position_topic: "living-room-cover/set_position"
      qos: 0
      retain: true
      payload_open: "OPEN"
      payload_close: "CLOSE"
      payload_stop: "STOP"
      position_open: 100
      position_closed: 0
      payload_available: "online"
      payload_not_available: "offline"
      optimistic: false
      value_template: "{{ value.x }}"
```


### 位置、状态和倾斜的完整配置

下面的示例展示了带有位置、状态和倾斜的窗帘的完整配置。


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      name: "MQTT Cover"
      command_topic: "living-room-cover/set"
      state_topic: "living-room-cover/state"
      position_topic: "living-room-cover/position"
      availability:
        - topic: "living-room-cover/availability"
      qos: 0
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
      value_template: "{{ value.x }}"
      position_template: "{{ value.y }}"
      tilt_command_topic: "living-room-cover/tilt"
      tilt_status_topic: "living-room-cover/tilt-state"
      tilt_status_template: "{{ value_json["PWM"]["PWM1"] }}"
      tilt_min: 0
      tilt_max: 180
      tilt_start_angle: -90
      tilt_end_angle: 90
```


### 使用停止状态的完整配置

下面的示例展示了使用停止状态的窗帘的完整配置。


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      name: "MQTT Cover"
      command_topic: "living-room-cover/set"
      state_topic: "living-room-cover/state"
      position_topic: "living-room-cover/position"
      availability:
        - topic: "living-room-cover/availability"
      qos: 0
      retain: true
      payload_open: "OPEN"
      payload_close: "CLOSE"
      payload_stop: "STOP"
      state_opening: "opening"
      state_closed: "closed"
      state_stopped: "stopped"
      payload_available: "online"
      payload_not_available: "offline"
      optimistic: false
      value_template: "{{ value.x }}"
      position_template: "{{ value.y }}"
```


### 禁用窗帘命令的配置

下面的示例展示了没有关闭命令的窗帘的配置。
将 `payload_close` 设置为空或 `null` 会禁用关闭命令，并且不会显示关闭按钮。


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      payload_open: "on"
      payload_close: 
      payload_stop: "on"
```

以下命令可以通过覆盖其载荷来禁用：`open`、`close`、`stop`，对应的载荷为：`payload_open`、`payload_close`、`payload_stop`

对于自动发现消息，载荷需要设置为 `null`，以下是没有关闭命令的窗帘的示例：

```json
{
  "cover": [
    {
      "payload_open": "on",
      "payload_close": null,
      "payload_stop": "on"
    }
  ]
}
```


### 在模板中使用 `entity_id` 变量的完整配置

下面的示例展示了如何根据百叶窗是向上还是向下移动来纠正其状态的示例。


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      name: "MQTT Cover"
      command_topic: "living-room-cover/set"
      state_topic: "living-room-cover/state"
      position_topic: "living-room-cover/position"
      set_position_topic: "living-room-cover/position/set"
      payload_open:  "open"
      payload_close: "close"
      payload_stop:  "stop"
      state_opening: "open"
      state_closing: "close"
      state_stopped: "stop"
      optimistic: false
      position_template: |-
        {% if not state_attr(entity_id, "current_position") %}
          {{ value }}
        {% elif state_attr(entity_id, "current_position") < (value | int) %}
          {{ (value | int + 1) }}
        {% elif state_attr(entity_id, "current_position") > (value | int) %}
          {{ (value | int - 1) }}
        {% else %}
          {{ value }}
        {% endif %}
```


### 使用高级模板的完整配置

`position_template` 可以接受 JSON，其中同时提供 `position` 和 `tilt_position`。

下面的示例展示了如何设置一个具有组合位置和倾斜主题的百叶窗的完整示例。示例中的百叶窗具有可移动的叶片，叶片会随位置变化而倾斜。在此示例中，叶片完整旋转一圈需要百叶窗移动 6%。

以下变量可用于 `position_template`、`set_position_template`、`tilt_command_template` 和 `tilt_status_template`、`json_attributes_template`（仅 `entity_id`）。

- `entity_id` - 实体自身的 ID。可用于借助 [states](/home-assistant/docs/templating/states/) 模板函数引用其属性。
- `position_open`
- `position_closed`
- `tilt_min`
- `tilt_max`


```yaml
# Example configuration.yaml entry
mqtt:
  - cover:
      name: "MQTT Cover"
      command_topic: "living-room-cover/set"
      state_topic: "living-room-cover/state"
      position_topic: "living-room-cover/position"
      set_position_topic: "living-room-cover/position/set"
      tilt_command_topic: "living-room-cover/position/set" # same as `set_position_topic`
      qos: 1
      retain: false
      payload_open:  "open"
      payload_close: "close"
      payload_stop:  "stop"
      state_opening: "open"
      state_closing: "close"
      state_stopped: "stop"
      position_open: 100
      position_closed: 0
      tilt_min: 0
      tilt_max: 6
      open_tilt_position: 50
      optimistic: false
      position_template: |-
        {% if not state_attr(entity_id, "current_position") %}
          {
            "position" : {{ value }},
            "tilt_position" : 0
          }
        {% else %}
          {% set old_position = state_attr(entity_id, "current_position") %}
          {% set old_tilt_percent = (state_attr(entity_id, "current_tilt_position")) %}

          {% set movement = value | int - old_position %}
          {% set old_tilt_position = (old_tilt_percent / 100 * (tilt_max - tilt_min)) %}
          {% set new_tilt_position = min(max((old_tilt_position + movement), tilt_min), tilt_max) %}
  
          {
            "position": {{ value }},
            "tilt_position": {{ new_tilt_position }}
          }
        {% endif %}
    tilt_command_template: >-
        {% set position = state_attr(entity_id, "current_position") %}
        {% set tilt = state_attr(entity_id, "current_tilt_position") %}
        {% set movement = (tilt_position - tilt) / 100 * tilt_max %}
        {{ position + movement }}
      payload_open: "on"
      payload_close: 
      payload_stop: "on"
```


### 测试您的配置

要进行测试，您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。这使您可以手动操作窗帘：

```bash
mosquitto_pub -h 127.0.0.1 -t living-room-cover/set -m "CLOSE"
```
