---
title: "当条件重复（Repeat while）"
building_block: repeat_while
category: repeating
description: "只要满足条件，就持续运行一组动作。"
related_building_blocks:
  - repeat_until
  - repeat_count
  - repeat_for_each
---

**Repeat while**（当条件重复）构建块会在满足其条件的情况下持续运行一组动作。条件会在每一轮开始前检查。当你希望某些动作在某个条件为真时一直运行，例如在某个模式开启期间，就可以使用它。

## 通过用户界面使用此构建块

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择一个自动化。要编辑脚本，请前往 **脚本** 标签页并选择该脚本。
2. 在自动化的 **Then do** 部分，或脚本的 **Sequence** 部分，选择 **添加动作**。
3. 选择 **块**，然后选择 **Repeat while**。
4. 在 **While 条件** 下，选择 **添加条件**，并添加下一轮必须满足的条件。
5. 在 **动作** 下，选择 **添加动作**，并添加要重复的动作。
6. 选择 **保存**。

### 界面中的选项

{% options_ui %}
While conditions:
  description: 在每一轮开始前检查的[条件](/home-assistant/conditions/)。只要所有条件都满足，动作就会一直运行。
  required: true
Actions:
  description: 要重复的动作。
  required: true
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `repeat` 配合 `while` 和 `sequence`。此示例会在 `input_boolean.do_something` 处于开启状态时重复运行某个脚本，并且最多重复 20 次：

{% example %}
script: |
  do_something:
    sequence:
      - action: script.get_ready_for_something
      - alias: "Repeat the sequence AS LONG AS the conditions are true"
        repeat:
          while:
            - condition: state
              entity_id: input_boolean.do_something
              state: "on"
            # Don't do it too many times
            - condition: template
              value_template: "{{ repeat.index <= 20 }}"
          sequence:
            - action: script.something
{% endexample %}

`while` 也接受[模板条件的简写形式](/home-assistant/conditions/template/#shorthand-notation)：

{% example %}
action: |
  repeat:
    while: "{{ is_state('sensor.mode', 'Home') and repeat.index < 10 }}"
    sequence:
      - action: script.something
{% endexample %}

### YAML 中的选项

{% options_yaml %}
repeat:
  description: 重复设置。
  required: true
  type: map
  keys:
    while:
      description: 在每一轮开始前检查的条件。只要所有条件都满足，动作就会一直运行。你也可以使用模板。
      required: true
      type: [list, template]
    sequence:
      description: 要重复的动作。
      required: true
      type: list
{% endoptions_yaml %}

### repeat 变量

在动作重复执行期间，`repeat` 变量会显示当前正在运行的是第几轮。你也可以在条件中使用它：

- `repeat.index`：轮次编号：`1`、`2`、`3`，依此类推。
- `repeat.first`：在第一轮期间为 `true`。

## 注意事项

- 条件会在每一轮开始前检查。如果在开始时就不满足条件，动作完全不会运行。
- 为确保重复能够结束，请添加基于 `repeat.index` 的条件，例如 `{{ repeat.index <= 20 }}`。
