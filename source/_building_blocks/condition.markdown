---
title: "条件"
building_block: condition
category: decisions
description: "仅在满足条件时才继续执行自动化或脚本。"
related_building_blocks:
  - if
  - choose
  - stop
---

**条件**构建块会在序列中间检查一个条件。如果满足条件，则执行后续步骤。如果不满足，则序列停止。当后续步骤只应在特定情况下运行时（例如只在有人在家时），请使用它。

## 在用户界面中使用此构建块

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择一个自动化。要编辑脚本，请转到 **Scripts** 选项卡并选择该脚本。
2. 在自动化的 **Then do** 部分或脚本的 **Sequence** 部分，选择 **Add action**。
3. 选择 **Blocks**，然后选择 **Condition**。
4. 在 **Condition type** 中，选择要检查的条件，例如 **State**，并填写其选项。
5. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Condition type:
  description: 要检查的条件。每种条件类型都有自己的选项。有关可用的条件，请参阅[可用条件列表](/home-assistant/conditions/)。
  required: true
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `condition` 并附带条件类型及其选项。有关可用的条件，请参阅[条件页面](/home-assistant/conditions/)。此示例仅在 Paulus 在家时继续执行：

{% example %}
action: |
  alias: "Check if Paulus is home"
  condition: state
  entity_id: device_tracker.paulus
  state: "home"
{% endexample %}

`condition` 也可以是一个条件列表。此时，只有当所有条件都满足时，序列才会继续执行：

{% example %}
action: |
  alias: "Check if Paulus is home and the temperature is below 20"
  condition:
    - condition: state
      entity_id: device_tracker.paulus
      state: "home"
    - condition: numeric_state
      entity_id: sensor.temperature
      below: 20
{% endexample %}

### YAML 中的选项

{% options_yaml %}
condition:
  description: 条件类型，例如 `state`，后跟该条件的选项。或者是一个必须全部满足的条件列表，或一个模板。
  required: true
  type: [string, list, template]
{% endoptions_yaml %}

## 须知

- **条件**只会停止它所在的序列。在其他构建块内部，它只会停止该构建块的动作。例如，在[**重复**](/home-assistant/building-blocks/repeat_count/)构建块内部，它只会停止当前这一轮重复。在[**选择**](/home-assistant/building-blocks/choose/)内部，它只会停止该选项的动作。在[**并行运行**](/home-assistant/building-blocks/parallel/)内部，它只会停止它自己的分支。
- 要根据是否满足条件来执行不同的动作，请改用[**如果-那么**](/home-assistant/building-blocks/if/)或[**选择**](/home-assistant/building-blocks/choose/)。
- 条件会在该步骤运行时检查状态。之后不会再次检查，因此当条件稍后才满足时，序列不会继续执行。更多信息请参阅[条件检查当前状态](/home-assistant/docs/automation/how-automations-react-to-changes/#conditions-check-the-current-state)。
