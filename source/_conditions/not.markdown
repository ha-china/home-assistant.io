---
title: "Not"
condition: not
domain: homeassistant
description: "测试其所有条件是否均不通过。"
related_conditions:
  - and
  - or
---

**Not** 条件将一个或多个条件组合在一起，只有当其中所有条件都不通过时才通过。当自动化（automation）在某些情况下不应继续执行时，可以使用它。例如，自动化在门打开时发送通知，但仅在没有人在家时才发送。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择 **Blocks**，然后选择 **Not**。
   - 要在 **And** 或 **Or** 条件内部添加 **Not**，请在该条件内部选择 **Add condition**，然后选择 **Blocks** > **Not**。
5. 在 **Not** 条件内部，选择 **Add condition**，并添加不应通过的条件。
   - 你可以添加任何条件，包括其他 **And**、**Or** 和 **Not** 条件。
6. 选择 **Save**。

### 界面中的选项

**Not** 条件本身没有选项。它会检查你在其中添加的条件。

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: not`，并将条件放在 `conditions` 之下。一个基本示例如下：

{% example %}
condition: |
  condition: not
  conditions:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: state
      entity_id: alarm_control_panel.home_alarm
      state: "disarmed"
{% endexample %}

如果 Alex 不在家且警报未解除，则此条件通过。

还有一种更简短的形式，将条件放在 `not` 之下：

{% example %}
condition: |
  not:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: state
      entity_id: alarm_control_panel.home_alarm
      state: "disarmed"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
condition:
  description: The condition type. For this condition, use `not`. In the shorter form, leave out `condition`, and use `not` instead of `conditions`.
  required: true
  type: string
conditions:
  description: The conditions that must not pass. If one of them passes, the **Not** condition doesn't pass.
  required: true
  type: list
{% endoptions_yaml %}

## 了解更多

- 当有多个条件时，**Not** 只有在所有条件都不通过时才通过。如果希望在至少有一个条件不通过时通过，请将这些条件放入 **Not** 条件内的 [**And**](/home-assistant/conditions/and/) 条件中。有关示例，请参阅 [Automation: send a reminder at night when not all doors are locked](/home-assistant/conditions/and/#automation-send-a-reminder-at-night-when-not-all-doors-are-locked)。
- 条件按顺序检查。一旦其中一个条件通过，其余条件将不再检查。
- 如果一个实体（entity）通常只有两种状态（state），例如灯，你通常不需要 **Not**。例如，要检查灯是否关闭，可以使用状态为 **Off** 的 [**State**](/home-assistant/conditions/state/) 条件。区别在于：使用状态为 **On** 的 **Not** 在灯不可用（`unavailable`）或未知（`unknown`）时也会通过。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：门打开且无人在家时发送通知

当前门打开时，此自动化会发送通知，但仅在 Alex 和 Sam 都不在家时才发送。

- **触发器**：状态已更改
  - **实体**：Front door (`binary_sensor.front_door`)
  - **到**：Open
- **条件**：Not
  - **条件**：State
    - **实体**：Alex (`person.alex`)
    - **状态**：Home
  - **条件**：State
    - **实体**：Sam (`person.sam`)
    - **状态**：Home
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：无人在家时前门打开了。

{% details "YAML example for the door notification" %}

{% example %}
automation: |
  alias: "Notify when the door opens and nobody is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: person.alex
          state: "home"
        - condition: state
          entity_id: person.sam
          state: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door opened while nobody is home."
{% endexample %}

{% enddetails %}

### 自动化：夜间关闭客厅灯，除非电视正在播放

在 23:00，此自动化会关闭客厅灯，但在电视正在播放时不会关闭。

- **触发器**：时间
  - **在时间**：`23:00`
- **条件**：Not
  - **条件**：State
    - **实体**：Living room TV (`media_player.living_room_tv`)
    - **状态**：Playing
- **动作**：关闭灯
  - **目标**：Living room lights (`light.living_room`)

{% details "YAML example for turning off the living room lights" %}

{% example %}
automation: |
  alias: "Turn off living room lights unless the TV is playing"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: media_player.living_room_tv
          state: "playing"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.living_room
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
