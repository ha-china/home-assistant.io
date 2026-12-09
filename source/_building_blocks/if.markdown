---
title: "如果-则"
building_block: if
category: decisions
description: "仅在满足条件时运行动作，不满足时运行其他动作。"
related_building_blocks:
  - choose
  - condition
---

**如果-则**构建块仅在满足其条件时运行动作。可选地，如果不满足条件，则运行其他动作。当自动化或脚本需要根据情况执行不同操作时使用它，例如，仅在没有人在家时启动扫地机器人。

## 在用户界面中使用此构建块

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择一个自动化。要编辑脚本，请前往 **Scripts** 标签页并选择该脚本。
2. 在自动化的 **Then do** 部分，或脚本的 **Sequence** 部分，选择 **Add action**。
3. 选择 **Blocks**，然后选择 **If-then**。
4. 在 **If** 下，选择 **Add condition**，并添加要检查的条件。
5. 在 **Then** 下，选择 **Add action**，并添加在所有条件都满足时要运行的动作。
6. 可选：在 **Else** 下，选择 **Add action**，并添加在条件不满足时要运行的动作。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
If:
  description: 要检查的[条件](/home-assistant/conditions/)。所有条件都必须满足。
  required: true
Then:
  description: 在所有条件都满足时要运行的动作。
  required: true
Else:
  description: 在条件不满足时要运行的动作。
  required: false
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `if`、`then`，以及可选的 `else`：

{% example %}
action: |
  if:
    - alias: "If no one is home"
      condition: state
      entity_id: zone.home
      state: "0"
  then:
    - alias: "Then start cleaning already!"
      action: vacuum.start
      target:
        area_id: living_room
  else:
    - action: notify.notify
      data:
        message: "Skipped cleaning, someone is home!"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
if:
  description: 要检查的条件。所有条件都必须满足。你也可以使用模板。
  required: true
  type: [list, template]
then:
  description: 在所有条件都满足时要运行的动作。
  required: true
  type: list
else:
  description: 在条件不满足时要运行的动作。
  required: false
  type: list
{% endoptions_yaml %}

## 小贴士

- **If** 下的所有条件都必须满足。如果希望在任一条件满足时运行动作，请将它们放在 **Or** 条件中。
- 你可以在一个 **If-then** 中嵌套另一个 **If-then**。如果你发现自己在 **Else** 下添加了越来越多的 **If-then** 构建块，请改用 [**Choose**](/home-assistant/building-blocks/choose/)。
