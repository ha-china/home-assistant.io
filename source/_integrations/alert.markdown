---
description: 有关如何在 Home Assistant 中设置自动警报的说明。
ha_release: 0.38
ha_domain: alert
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**警报** {% term integration %} 旨在当出现问题时通知您。
例如，如果车库门保持敞开，`alert` 集成可用于通过以可自定义的
间隔向您发送重复通知来提醒您此事。这也用于低电量传感器、
漏水传感器，或任何可能需要您关注的状况。

警报会向仪表盘添加一个实体。
此实体允许您将警报静默，直到它被解决，并具有三种
可能的状态：

| 状态  | 描述                                                  |
| ------ | ------------------------------------------------------------ |
| `idle` | 警报的条件为假。                        |
| `on`   | 警报的条件为真。                         |
| `off`  | 警报的条件为真，但已被确认。 |

### 基本示例

`alert` 集成使用任意 `notification` 集成。要
设置 `alert` 集成，首先，您必须设置一个[通知集成](/home-assistant/integrations/notify)。
然后，将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
alert:
  garage_door:
    name: Garage is open
    done_message: Garage is closed
    entity_id: input_boolean.garage_door
    state: "on"
    repeat: 30
    can_acknowledge: true
    skip_first: true
    notifiers:
      - ryans_phone
      - kristens_phone
```

{% configuration %}
name:
  description: 警报的友好名称。
  required: true
  type: string
entity_id:
  description: 要监视的实体的 ID。
  required: true
  type: string
title:
  description: >
    用于通知的标题（如果通知器支持，并具有
    [模板](/home-assistant/docs/templating/)支持）。
  required: false
  type: template
state:
  description: 实体的问题条件。
  required: false
  type: string
  default: on
repeat:
  description: >
    在重复通知之前等待的分钟数。
    可以是单个数字或数字列表。
  required: true
  type: [integer, list]
can_acknowledge:
  description: 控制通知是否可以被确认；如果警报不应可确认，则设置为 `false`。
  required: false
  type: boolean
  default: true
skip_first:
  description: >
    控制通知应立即发送还是在第一次延迟之后发送。
  required: false
  type: boolean
  default: false
message:
  description: >
    在警报从 `idle` 转换为 `on` 之后要发送的消息，
    具有[模板](/home-assistant/docs/templating/)支持。
  required: false
  type: template
done_message:
  description: >
    在警报从 `on` 或 `off` 转换为 `idle` 之后发送的消息，
    具有[模板](/home-assistant/docs/templating/)支持。只有在从 `idle` 转换为 `on`
    时发送过警报通知的情况下才会发送。
  required: false
  type: template
notifiers:
  description: "用于警报的 `notification` 集成列表。"
  required: false
  type: list
data:
  description: "要发送给通知器的额外参数字典。"
  required: false
  type: list  
{% endconfiguration %}

在此示例中，监视车库门状态（`input_boolean.garage_door`），
当其状态等于 `on` 时，将触发此警报。
这表明门已被打开。因为 `skip_first` 选项
被设置为 `true`，第一条通知不会立即发送。
但是，每 30 分钟会发送一条通知，直到
`input_boolean.garage_door` 不再处于 `on` 状态，或直到警报
通过 Home Assistant 仪表盘被确认为止。

对于需要其他参数的通知器（例如 `twilio_sms`，它在发送通知时
需要您指定 `target` 参数），您可以使用 `group` 通知将其包装，
以供警报使用。
只需创建一个 `group` 通知类型，其中包含单个通知成员
（例如 `twilio_sms`），并指定除 `alert` 集成提供的 `message` 之外的
必需参数：

```yaml
- platform: group
  name: john_phone_sms
  services:
    - action: twilio_sms
      data:
        target: !secret john_phone
```

```yaml
alert:
  freshwater_temp_alert:
    name: "Warning: I have detected a problem with the freshwater tank temperature"
    entity_id: binary_sensor.freshwater_temperature_status
    state: "on"
    repeat: 5
    can_acknowledge: true
    skip_first: false
    notifiers:
      - john_phone_sms
```

### 复杂的警报条件

按照设计，`alert` 集成只处理非常简单的触发条件。
也就是说，它只检查单个实体的状态是否等于某个值。在某些情况下，
可能希望拥有具有更复杂条件的警报。
例如，当电池百分比低于某个阈值时。也许您想在某些日期
禁用警报。也许警报的触发应取决于多个输入。对于所有这些情况，
最好将警报与 `Template Binary Sensor` 结合使用。以下示例就是这样做的。


```yaml
template:
  - binary_sensor:
      - name: "Motion Battery is Low"
        state: "{{ state_attr('sensor.motion', 'battery') | float(default=0) < 15 }}"
        device_class: battery

alert:
  motion_battery:
    name: Motion Battery is Low
    entity_id: binary_sensor.motion_battery_is_low
    repeat: 30
    notifiers:
      - ryans_phone
      - kristens_phone
```


此示例将在实体 `sensor.motion` 的 `battery`
属性低于 15 时立即开始触发。它将继续触发，直到电池属性
高于 15，或警报在仪表盘上被确认。

### 动态通知延迟时间

可能希望随着警报持续触发，警报通知之间的延迟动态
变化。这可以通过将 `repeat` 配置键设置为数字列表
而不是单个数字来实现。
修改第一个示例将如下所示。

```yaml
# Example configuration.yaml entry
alert:
  garage_door:
    name: Garage is open
    entity_id: input_boolean.garage_door
    state: "on"   # Optional, 'on' is the default value
    repeat:
      - 15
      - 30
      - 60
    can_acknowledge: true  # Optional, default is true
    skip_first: true  # Optional, false is the default
    notifiers:
      - ryans_phone
      - kristens_phone
```

现在第一条消息将在 15 分钟延迟后发送，第二条将在
30 分钟后发送，之后每一条后续通知之间将间隔 60 分钟。
例如，如果车库门在 2:00 打开，通知将
在 2:15、2:45、3:45、4:45 等时间发送，之后每 60 分钟持续发送。

### 消息模板

可能希望警报通知包含有关实体状态的信息。
[模板][template]可用于消息或警报名称中，使其更具相关性。
以下示例展示了如何为植物包含实体的有问题 `attribute`。


```yaml
# Example configuration.yaml entry
alert:
  office_plant:
    name: Plant in office needs help
    entity_id: plant.plant_office
    state: "problem"
    repeat: 30
    can_acknowledge: true
    skip_first: true
    message: "Plant {{ states.plant.plant_office }} needs help ({{ state_attr('plant.plant_office', 'problem') }})"
    done_message: Plant in office is fine
    notifiers:
      - ryans_phone
      - kristens_phone
```


生成的消息可能是 `Plant Officeplant needs help (moisture low)`。

### 通知器的额外参数

某些通知器支持更多参数（例如，设置文字颜色或操作
按钮）。这些可以通过 `data` 参数提供：

```yaml
# Example configuration.yaml entry
alert:
  garage_door:
    name: "Garage is open"
    message: "The garage door is still open"
    done_message: "The garage door is closed"
    entity_id: input_boolean.garage_door
    state: "on"   # Optional, 'on' is the default value
    repeat:
      - 15
      - 30
      - 60
    can_acknowledge: true  # Optional, default is true
    skip_first: true  # Optional, false is the default
    data:
      inline_keyboard:
        - 'Close garage:/close_garage, Acknowledge:/garage_acknowledge'
    notifiers:
      - frank_telegram
```

这个特定的示例依赖于 Telegram 的 `inline_keyboard` 功能，
用户会看到用于执行特定操作的按钮。

基于上面的示例，您可以创建一个自动化来停止后续消息，
但您仍然会收到完成消息。

```yaml
- alias: "Telegram callback to stop alerts for garage door"
  triggers:
    - trigger: event
      event_type: telegram_callback
      event_data:
        data: "/garage_acknowledge"
  actions:
    - action: alert.turn_off
      target:
        entity_id: alert.garage_door
```

发送到 Home Assistant Companion 应用的通知支持[替换](https://companion.home-assistant.io/docs/notifications/notifications-basic/#replacing)和[清除](https://companion.home-assistant.io/docs/notifications/notifications-basic/#replacing)通知。要在警报中使用这些功能，请在消息数据中设置 `tag`，将 `clear_notification` 作为 `done_message` 发送，并使用 `mobile_app_*` 作为通知器：

```yaml
alert:
  garage_door:
    name: Garage is open
    done_message: clear_notification
    entity_id: input_boolean.garage_door
    state: "on"
    repeat: 30
    can_acknowledge: true
    skip_first: true
    notifiers:
      - mobile_app_ryan
      - mobile_app_kristen
    data:
      tag: garage-door
```

[template]: /docs/templating/

{% include integrations/actions.md %}

## 警报自动化示例

警报会持续提醒您，直到问题得到解决。借助警报动作，您可以决定何时停止这些提醒以及何时重新开始。

{% include docs/paste_yaml_tip.md %}

### 自动化：从手机通知确认警报

您的警报会向手机发送一条带有**确认**按钮的通知。当您选择该按钮时，此自动化会确认警报，这样您就不会再收到更多提醒。

- **触发器**：收到手动事件
  - **事件类型**：`mobile_app_notification_action`
  - **事件数据**：`action: ACKNOWLEDGE_GARAGE`
- **动作**：警报：关闭
  - **目标**：车库门警报

{% details "从手机通知确认警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Acknowledge the garage door alert from my phone"
  triggers:
    - trigger: event
      event_type: mobile_app_notification_action
      event_data:
        action: ACKNOWLEDGE_GARAGE
  actions:
    - action: alert.turn_off
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}

### 自动化：离开时重新开启警报

当您在家时确认了车库门警报。当您离开时，如果门仍然敞开，您希望再次收到提醒。

- **触发器**：离开地理位置区域
  - **目标**：您
  - **地理位置区域**：家
- **动作**：警报：开启
  - **目标**：车库门警报

{% details "离开时重新开启警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn the garage door alert back on when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: alert.turn_on
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}
