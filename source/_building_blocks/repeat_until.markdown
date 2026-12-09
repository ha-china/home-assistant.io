---
title: "重复直到"
building_block: repeat_until
category: repeating
description: "运行一组动作，直到满足条件为止。"
related_building_blocks:
  - repeat_while
  - repeat_count
  - repeat_for_each
---

**重复直到**构建块会运行一组动作，直到满足其条件为止。条件会在每轮结束后进行检查，因此动作至少会运行一次。当你想反复尝试某件事直到成功时可以使用它，例如，直到设备报告它已开启。

## 在用户界面中使用此构建块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往 **脚本** 标签页并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 选择 **构建块**，然后选择 **重复直到**。
4. 在 **直到条件** 下，选择 **添加条件**，并添加结束重复的条件。
5. 在 **动作** 下，选择 **添加动作**，并添加要重复的动作。
6. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Until conditions:
  description: 每轮结束后检查的[条件](/home-assistant/conditions/)。当所有条件都满足时，重复结束。
  required: true
Actions:
  description: 要重复的动作。
  required: true
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，将 `repeat` 与 `sequence` 和 `until` 一起使用。`until` 也接受[模板条件的简写形式](/home-assistant/conditions/template/#shorthand-notation)：

{% example %}
action: |
  repeat:
    until: "{{ is_state('device_tracker.iphone', 'home') }}"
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
    until:
      description: 每轮结束后检查的条件。当所有条件都满足时，重复结束。你也可以使用模板。
      required: true
      type: [list, template]
    sequence:
      description: 要重复的动作。
      required: true
      type: list
{% endoptions_yaml %}

### 重复变量

在动作重复期间，`repeat` 变量会显示当前正在运行第几轮。你也可以在条件中使用它：

- `repeat.index`：轮次的编号：`1`、`2`、`3`，依此类推。
- `repeat.first`：在第一轮期间为 `true`。

## 了解更多

- 动作至少会运行一次，因为条件只在每轮结束后才进行检查。
- 当所有 **直到条件** 都满足时，重复结束。如果还想在若干轮之后结束，可以将这些条件放入一个 **或** 条件中，并加上对 `repeat.index` 的条件，例如 `{{ repeat.index >= 5 }}`。这样，重复会在动作成功后或 5 轮后结束。

## 示例

### 自动化：重复执行命令直到成功

当 `binary_sensor.xyz` 开启时，此自动化会运行一个 shell 命令，并重复执行直到 `binary_sensor.something` 开启。

- **触发器**：状态改变
  - **实体**：`binary_sensor.xyz`
  - **到**：开启
- **条件**：状态
  - **实体**：`binary_sensor.something`
  - **状态**：关闭
- **动作**：重复直到
  - **动作**：
    - **动作**：`shell_command.turn_something_on`
    - **动作**：等待时间流逝（延迟）
      - **持续时间**：`200` 毫秒
  - **直到条件**：
    - **条件**：状态
      - **实体**：`binary_sensor.something`
      - **状态**：开启

{% details "YAML example" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: binary_sensor.xyz
      to: "on"
  conditions:
    - condition: state
      entity_id: binary_sensor.something
      state: "off"
  actions:
    - alias: "Repeat the sequence UNTIL the conditions are true"
      repeat:
        sequence:
          # Run command that for some reason doesn't always work
          - action: shell_command.turn_something_on
          # Give it time to complete
          - delay:
              milliseconds: 200
        until:
          # Did it work?
          - condition: state
            entity_id: binary_sensor.something
            state: "on"
{% endexample %}

{% enddetails %}
