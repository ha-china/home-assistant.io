---
title: "与"
condition: and
domain: homeassistant
description: "测试其所有条件是否都通过。"
related_conditions:
  - or
  - not
---

**与**条件会将多个条件组合在一起，只有当所有条件都通过时才会通过。可在[**或**](/home-assistant/conditions/or/)或[**非**](/home-assistant/conditions/not/)条件中使用它。例如，如果天气非常炎热，或者同时温暖且潮湿，自动化就会继续执行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在**与如果**部分中，选择**添加条件**。
4. 选择**积木**，然后选择**与**。
   - 要在**或**或**非**条件中添加**与**，请在该条件内选择**添加条件**，然后选择**积木** > **与**。
5. 在**与**条件内，选择**添加条件**，并添加必须全部通过的条件。
   - 你可以添加任何条件，包括其他**与**、**或**和**非**条件。
6. 选择**保存**。

### 界面中的选项

**与**条件没有自己的选项。它会检查你在其中添加的条件。

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: and`，并将条件放在 `conditions` 下。一个基本示例如下所示：

{% example %}
condition: |
  condition: and
  conditions:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: numeric_state
      entity_id: sensor.living_room_temperature
      below: 20
{% endexample %}

如果 Alex 在家且客厅温度低于 20 °C，则此条件通过。

还有一种更简短的形式，将条件放在 `and` 下：

{% example %}
condition: |
  and:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: numeric_state
      entity_id: sensor.living_room_temperature
      below: 20
{% endexample %}

### YAML 中的选项

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，请使用 `and`。在简短形式中，省略 `condition`，并使用 `and` 代替 `conditions`。
  required: true
  type: string
conditions:
  description: 必须全部通过的条件。
  required: true
  type: list
{% endoptions_yaml %}

## 须知

- 条件会按顺序检查。一旦其中一个条件不通过，其余条件就不会再检查。
- 自动化中**与如果**部分中的条件，以及[**如果-那么**](/home-assistant/building-blocks/if/)等积木中的条件，本身就必须全部通过。在这些地方不需要再添加**与**条件。
- 如果至少有一个条件通过就要通过，请使用[**或**](/home-assistant/conditions/or/)。如果所有条件都不通过才通过，请使用[**非**](/home-assistant/conditions/not/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：炎热时，或温暖且潮湿时打开风扇

当客厅温度或湿度发生变化时，如果温度高于 26 °C，此自动化会打开风扇。如果温度高于 24 °C 且湿度同时高于 70%，它也会打开风扇。

- **触发器**：状态变化
  - **实体**：客厅温度（`sensor.living_room_temperature`）、客厅湿度（`sensor.living_room_humidity`）
- **条件**：或
  - **条件**：数值状态
    - **实体**：客厅温度（`sensor.living_room_temperature`）
    - **高于**：26
  - **条件**：与
    - **条件**：数值状态
      - **实体**：客厅温度（`sensor.living_room_temperature`）
      - **高于**：24
    - **条件**：数值状态
      - **实体**：客厅湿度（`sensor.living_room_humidity`）
      - **高于**：70
- **动作**：打开风扇
  - **目标**：客厅风扇（`fan.living_room`）

{% details "用于打开风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on fan when hot, or warm and humid"
  triggers:
    - trigger: state
      entity_id:
        - sensor.living_room_temperature
        - sensor.living_room_humidity
  conditions:
    - condition: or
      conditions:
        - condition: numeric_state
          entity_id: sensor.living_room_temperature
          above: 26
        - condition: and
          conditions:
            - condition: numeric_state
              entity_id: sensor.living_room_temperature
              above: 24
            - condition: numeric_state
              entity_id: sensor.living_room_humidity
              above: 70
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.living_room
{% endexample %}

{% enddetails %}

### 自动化：夜间在并非所有门都已上锁时发送提醒

在 22:00，如果前门或后门未上锁，此自动化会发送提醒。如果直接在[**非**](/home-assistant/conditions/not/)条件中放入两扇门，只有两扇门都未上锁时才会通过。在**非**条件内使用**与**条件后，只要有一扇门未上锁，它就会通过。

- **触发器**：时间：22:00
- **条件**：非
  - **条件**：与
    - **条件**：状态
      - **实体**：前门（`lock.front_door`）
      - **状态**：已锁定
    - **条件**：状态
      - **实体**：后门（`lock.back_door`）
      - **状态**：已锁定
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）
  - **消息**：并非所有门都已上锁。

{% details "门提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me when not all doors are locked"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: and
          conditions:
            - condition: state
              entity_id: lock.front_door
              state: "locked"
            - condition: state
              entity_id: lock.back_door
              state: "locked"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Not all doors are locked."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
