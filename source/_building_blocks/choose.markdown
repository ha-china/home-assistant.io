---
title: "选择"
building_block: choose
category: decisions
description: "运行条件得到满足的第一组动作。"
related_building_blocks:
  - if
  - condition
---

**选择**（Choose）构建块有多个选项，每个选项都有自己的条件和动作。它会运行第一个所有条件都得到满足的选项中的动作。如果没有选项匹配，并且你添加了默认动作，它会运行默认动作。当自动化或脚本需要执行多种操作之一时使用它，例如在早晨、白天和夜晚执行不同操作。

## 从用户界面使用此构建块

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择一个自动化。要编辑脚本，请转到 **脚本** 选项卡并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 选择 **块**，然后选择 **选择**。
4. 在 **选项 1** 下，在 **条件** 下添加条件，在 **动作** 下添加动作。
5. 可选：要为该选项命名，请选择 **菜单** {% icon "mdi:dots-vertical" %} > **重命名**。
6. 可选：要在 YAML 中编辑某个选项，请在该选项上选择 **菜单** {% icon "mdi:dots-vertical" %} > **在 YAML 中编辑**。
7. 可选：要添加另一个选项，请选择 **添加选项**。
8. 可选：要添加在没有选项匹配时运行的动作，请选择 **添加默认动作**。
9. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
条件:
  description: 该选项的[条件](/home-assistant/conditions/)。如果所有条件都满足，则使用该选项。
  required: true
动作:
  description: 如果使用该选项，要运行的动作。
  required: true
默认动作:
  description: 如果没有选项匹配，要运行的动作。
  required: false
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `choose` 和选项列表，每个选项都有 `conditions` 和 `sequence`。可选地，添加一个 `default` 序列。这类似于“if、else if、else”。此示例在早晨、白天和夜晚运行不同的脚本：

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: input_boolean.simulate
      to: "on"
  mode: restart
  actions:
    - choose:
        # IF morning
        - conditions:
            - condition: template
              value_template: "{{ now().hour < 9 }}"
          sequence:
            - action: script.sim_morning
        # ELIF day
        - conditions:
            - condition: template
              value_template: "{{ now().hour < 18 }}"
          sequence:
            - action: light.turn_off
              target:
                entity_id: light.living_room
            - action: script.sim_day
      # ELSE night
      default:
        - action: light.turn_off
          target:
            entity_id: light.kitchen
        - delay:
            minutes: "{{ range(1, 11) | random }}"
        - action: light.turn_off
          target:
            entity_id: all
{% endexample %}

### YAML 中的选项

{% options_yaml %}
choose:
  description: 选项列表。
  required: true
  type: list
  keys:
    alias:
      description: 选项的名称。
      required: false
      type: string
    conditions:
      description: 选项的条件。如果所有条件都满足，则使用该选项。你也可以使用模板。
      required: true
      type: [list, template]
    sequence:
      description: 如果使用该选项，要运行的动作。
      required: true
      type: list
default:
  description: 如果没有选项匹配，要运行的动作。
  required: false
  type: list
{% endoptions_yaml %}

## 注意事项

- 只有第一个条件得到满足的选项会运行，即使后续选项的条件也得到满足。
- 要检查多个彼此不依赖的事项，请为每个事项分别使用一个 **选择**，一个接一个地使用。有关示例，请参阅[自动化：打开有人使用的房间的灯光](#automation-turn-on-lights-in-rooms-that-are-in-use)。

## 示例

### 自动化：根据家庭模式运行不同的脚本

当家庭模式发生变化时，此自动化会根据新模式运行不同的脚本。条件使用[模板条件的简写形式](/home-assistant/conditions/template/#shorthand-notation)。

{% details "YAML example" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: input_select.home_mode
  actions:
    - choose:
        - conditions: >
            {{ trigger.to_state.state == 'Home' and
               is_state('binary_sensor.all_clear', 'on') }}
          sequence:
            - action: script.arrive_home
              data:
                ok: true
        - conditions: >
            {{ trigger.to_state.state == 'Home' and
               is_state('binary_sensor.all_clear', 'off') }}
          sequence:
            - action: script.turn_on
              target:
                entity_id: script.flash_lights
            - action: script.arrive_home
              data:
                ok: false
        - conditions: "{{ trigger.to_state.state == 'Away' }}"
          sequence:
            - action: script.left_home
{% endexample %}

{% enddetails %}

### 自动化：打开正在使用房间的灯光

当太阳高度降低时，此自动化会打开门廊和花园的灯。如果客厅的电视开着，房间里可能有人，因此它也会打开客厅的灯。工作室的电脑也是如此。这两个 **选择** 构建块彼此不依赖。

- **触发器**：数值状态跨过阈值
  - **实体**：太阳（`sun.sun`）
  - **属性**：仰角
  - **低于**：`4`
- **动作**：打开灯光
  - **目标**：门廊灯（`light.porch`）和花园灯（`light.garden`）
- **动作**：选择
  - **选项 1**：
    - **条件**：
      - **条件**：状态
        - **实体**：客厅电视（`binary_sensor.livingroom_tv`）
        - **状态**：开启
    - **动作**：
      - **动作**：打开灯光
        - **目标**：客厅灯（`light.livingroom`）
- **动作**：选择
  - **选项 1**：
    - **条件**：
      - **条件**：状态
        - **实体**：工作室电脑（`binary_sensor.studio_pc`）
        - **状态**：开启
    - **动作**：
      - **动作**：打开灯光
        - **目标**：工作室灯（`light.studio`）

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Turn lights on when the sun gets dim and if some room is occupied"
  triggers:
    - trigger: numeric_state
      entity_id: sun.sun
      attribute: elevation
      below: 4
  actions:
    # This must always apply
    - action: light.turn_on
      data:
        brightness: 255
        color_temp_kelvin: 2732
      target:
        entity_id:
          - light.porch
          - light.garden
    # IF an entity is ON
    - choose:
        - conditions:
            - condition: state
              entity_id: binary_sensor.livingroom_tv
              state: "on"
          sequence:
            - action: light.turn_on
              data:
                brightness: 255
                color_temp_kelvin: 2732
              target:
                entity_id: light.livingroom
    # IF another entity not related to the previous, is ON
    - choose:
        - conditions:
            - condition: state
              entity_id: binary_sensor.studio_pc
              state: "on"
          sequence:
            - action: light.turn_on
              data:
                brightness: 255
                color_temp_kelvin: 2732
              target:
                entity_id: light.studio
{% endexample %}

{% enddetails %}
