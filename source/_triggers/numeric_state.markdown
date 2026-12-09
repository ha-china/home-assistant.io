---
title: "数值状态越过阈值"
trigger: numeric_state
domain: homeassistant
description: "当数值越过阈值时触发。"
related_triggers:
  - state
  - time
---

**数值状态越过阈值**（Numeric state crossed threshold）触发器是一个通用触发器，用于在数值越过阈值时作出反应。当你需要监视精确的数值状态或属性值，或者可视化自动化编辑器没有提供以你想监视的内容命名的触发器时，可以使用它。

如果可视化自动化编辑器显示了以你关心的测量项命名的触发器，请改用那个。例如，温度读数请使用 [Temperature crossed threshold](/home-assistant/triggers/temperature.crossed_threshold/)，功率读数请使用 [Power crossed threshold](/home-assistant/triggers/power.crossed_threshold/)。这些触发器以后更易读，并且可以自动处理兼容的单位。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 搜索并选择 **Numeric state crossed threshold** 触发器。
5. 在 **Entity** 中，选择你希望 Home Assistant 监视其数值的实体（entity）。
6. 可选：选择 **Add entity** 以选择其他你希望 Home Assistant 监视其数值的实体。
7. 可选：在 **Attribute** 中，选择一个属性来代替主状态。
8. 在 **Above** 中输入一个数字，仅当数值状态或属性的值高于该数字时才触发。除了 **Fixed number**，你还可以选择 **Value of an entity**，然后从列表中选择一个实体。这样，当数值状态或属性的值高于所选实体的值时就会触发。
9. 在 **Below** 中输入一个数字，仅当数值状态或属性的值低于该数字时才触发。除了 **Fixed number**，你还可以选择 **Value of an entity**，然后从列表中选择一个实体。这样，当数值状态或属性的值低于所选实体的值时就会触发。
10. 设置 **Above**、**Below** 或两者都设置。如果两者都设置，当数值状态或属性的值进入两者之间的范围时，触发器就会作出反应。
11. 可选：在 **Value template** 中，输入一个用于计算数值的模板。
12. 可选：在 **For at least** 中，输入数值状态或属性值必须保持不变或保持在配置的阈值范围内多长时间后触发器才触发。你可以选择 **Template** 而不是 **Duration** 来输入模板。
13. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要监视其数值状态或属性值的实体。
  required: true
Attribute:
  description: 要评估的实体属性，代替主状态。
  required: false
Above:
  description: 数值状态或属性值的下限阈值。使用 **Fixed number** 或 **Value of an entity**。你必须设置 **Above**、**Below** 或两者。
  required: false
Below:
  description: 数值状态或属性值的上限阈值。使用 **Fixed number** 或 **Value of an entity**。你必须设置 **Above**、**Below** 或两者。
  required: false
Value template:
  description: 用于计算数值的模板。
  required: false
For at least:
  description: 数值状态或属性的值必须保持不变或保持在配置的阈值范围内的时间长度。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: numeric_state`。一个基本示例如下：

{% example %}
trigger: |
  trigger: numeric_state
  entity_id: sensor.outdoor_temperature
  above: 30
{% endexample %}

当室外温度从 30 或以下越过到 30 以上时，此自动化会运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `numeric_state`。
  required: true
  type: string
entity_id:
  description: 要监视其数值状态或属性值的实体。
  required: true
  type: [string, list]
above:
  description: 下限阈值。可以使用数字或实体 ID。你必须设置 `above`、`below` 或两者。
  required: false
  type: string
below:
  description: 上限阈值。可以使用数字或实体 ID。你必须设置 `above`、`below` 或两者。
  required: false
  type: string
attribute:
  description: 要评估的属性，代替主状态。
  required: false
  type: string
value_template:
  description: 用于计算数值的模板。
  required: false
  type: string
for:
  description: 数值状态或属性的值必须保持不变或保持在配置的阈值范围内的时间长度。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。默认为 `00:00:00`（立即触发）。你也可以使用模板。有关所有接受的格式和模板的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map, template]
  default: "00:00:00"
{% endoptions_yaml %}

## 触发器的目标

此触发器监视在界面选项 **Entity** 和 **Add entity** 中选择的一个或多个实体，或在 YAML 中使用 `entity_id` 选项指定的实体。每个选定的实体必须提供数值状态，或在你选择的属性中提供数值。

- 使用单个 **Entity**（`entity_id`）来监视一个实体。
- 选择 **Add entity**，或在 YAML 中使用 `entity_id` 值列表，来监视多个实体。

## 需要了解的信息

- 此触发器在值越过阈值时触发。当值保持在阈值的同一侧时，它不会持续触发。
- 如果你同时设置了 **Above** 和 **Below**，当值进入该范围时触发器会触发。
- 此触发器比较你输入的原始数值。它不会在单位之间进行转换。对于带单位的测量项，如果有以该测量项命名的触发器，请使用它。
- 如果你在 **Above**（`above`）或 **Below**（`below`）中使用了实体，Home Assistant 仅在被监视的实体更新时，才将被监视实体的值与该实体的值进行比较。
- 如果你使用了 **For at least**（`for`），当 Home Assistant 重启或自动化重新加载时，计时器会重置。
- 当你使用 `value_template` 时，`state` 变量是你通过 `entity_id` 选择的实体的[状态对象](/home-assistant/docs/configuration/state_object)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当冰柜变得太热时发送通知

如果冰柜温度升到安全值以上，此自动化会向你的手机发送一条消息。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Freezer temperature sensor (`sensor.freezer_temperature`)
  - **Above**: `-10`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a freezer temperature alert" %}

{% example %}
automation: |
  alias: "Alert when the freezer gets too warm"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.freezer_temperature
      above: -10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The freezer temperature is above -10°C."
{% endexample %}

{% enddetails %}

### 自动化：当电池电量持续偏低 30 分钟时提醒我

如果电池供电的设备在一段时间内保持在设定水平以下，此自动化会提醒你充电或更换电池。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Door lock battery sensor (`sensor.front_door_lock_battery`)
  - **Below**: `20`
  - **For at least**: 30 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a low-battery reminder" %}

{% example %}
automation: |
  alias: "Remind me when the door lock battery stays low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.front_door_lock_battery
      below: 20
      for: "00:30:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door lock battery has been below 20% for 30 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
