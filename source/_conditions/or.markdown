---
title: "Or（或）"
condition: or
domain: homeassistant
description: "测试其条件中是否至少有一个通过。"
related_conditions:
  - and
  - not
---

**Or（或）** 条件将多个条件组合在一起，只要其中至少一个条件通过即通过。当自动化需要在多种情况下都继续执行时，可以使用它。例如，当太阳落山时，或者白天走廊昏暗时，自动化会打开走廊的灯。

自动化中 **And if（并且如果）** 部分的所有条件都必须通过。你可以在它们旁边添加一个 **Or** 条件。这样，只有当所有其他条件都通过，并且 **Or** 条件内部至少有一个条件通过时，自动化才会继续执行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择 **Blocks**，然后选择 **Or**。
   - 要在 **And** 或 **Not** 条件内部添加 **Or**，请在该条件内部选择 **Add condition**，然后选择 **Blocks** > **Or**。
5. 在 **Or** 条件内部，选择 **Add condition**，并添加要检查的条件。
   - 你可以添加任何条件，包括其他 **And**、**Or** 和 **Not** 条件。
6. 选择 **Save**。

### 界面中的选项

**Or** 条件本身没有选项。它检查你在其中添加的条件。

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: or`，并将条件放在 `conditions` 之下。一个基本示例如下：

{% example %}
condition: |
  condition: or
  conditions:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: state
      entity_id: person.sam
      state: "home"
{% endexample %}

如果 Alex 或 Sam 在家，或者两人都在家，则通过。

还有一种更简短的形式，将条件放在 `or` 之下：

{% example %}
condition: |
  or:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: state
      entity_id: person.sam
      state: "home"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，使用 `or`。在简短形式中，省略 `condition`，并用 `or` 代替 `conditions`。
  required: true
  type: string
conditions:
  description: 要检查的条件。其中至少有一个必须通过。
  required: true
  type: list
{% endoptions_yaml %}

## 了解更多

- 条件会按顺序检查。一旦其中一个通过，其余的将不再检查。
- 要将多个条件作为一个整体选项一起检查，请将它们放入 **Or** 条件内的 [**And**](/home-assistant/conditions/and/) 条件中。示例请参考 [自动化：当天气炎热，或温暖且潮湿时打开风扇](/home-assistant/conditions/and/#automation-turn-on-the-fan-when-its-hot-or-warm-and-humid)。
- 要仅在所有条件都不通过时才通过，请使用 [**Not**](/home-assistant/conditions/not/)。
- 对于单个实体，你并不总是需要 **Or**。例如，[**State**](/home-assistant/conditions/state/) 条件在实体具有你选择的多个状态之一时即通过。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在寒冷或下雨时提醒你带外套

在 07:30，此自动化会发送带外套的提醒，但仅在 Alex 在家，并且正在下雨或室外温度低于 10 °C 时才会发送。**State** 条件和 **Or** 条件都位于 **And if** 部分，因此两者都必须通过。而在 **Or** 条件内部，两个条件中满足其一即可。

- **触发器**：时间
  - **At time**：`07:30`
- **条件**：State
  - **实体**：Alex (`person.alex`)
  - **状态**：Home
- **条件**：Or
  - **条件**：State
    - **实体**：Home (`weather.home`)
    - **状态**：Rainy
  - **条件**：Numeric state
    - **实体**：Outdoor temperature (`sensor.outdoor_temperature`)
    - **Below**：`10`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：Take a jacket today.

{% details "YAML example for the jacket reminder" %}

{% example %}
automation: |
  alias: "Remind me to take a jacket"
  triggers:
    - trigger: time
      at: "07:30:00"
  conditions:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: or
      conditions:
        - condition: state
          entity_id: weather.home
          state: "rainy"
        - condition: numeric_state
          entity_id: sensor.outdoor_temperature
          below: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Take a jacket today."
{% endexample %}

{% enddetails %}

### 自动化：在昏暗时打开走廊灯

当检测到走廊有移动时，如果太阳已落山，或者白天走廊照度低于 20 lx，此自动化会打开走廊灯。

- **触发器**：状态改变
  - **实体**：Hallway motion (`binary_sensor.hallway_motion`)
  - **To**：Detected
- **条件**：Or
  - **条件**：State
    - **实体**：Sun (`sun.sun`)
    - **状态**：Below horizon
  - **条件**：Numeric state
    - **实体**：Hallway illuminance (`sensor.hallway_illuminance`)
    - **Below**：`20`
- **动作**：打开灯
  - **目标**：Hallway light (`light.hallway`)

{% details "YAML example for the hallway light" %}

{% example %}
automation: |
  alias: "Turn on hallway light when it's dark"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: or
      conditions:
        - condition: state
          entity_id: sun.sun
          state: "below_horizon"
        - condition: numeric_state
          entity_id: sensor.hallway_illuminance
          below: 20
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
