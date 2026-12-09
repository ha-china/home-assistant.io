---
title: "触发自动化"
action: automation.trigger
domain: automation
description: "运行自动化的动作。"
related_actions:
  - automation.turn_on
  - automation.turn_off
  - automation.reload
---

使用此动作可以立即运行自动化的动作，而无需等待其 {% term triggers %}。这对于测试自动化，或从另一个自动化中复用某个自动化非常有用。

默认情况下会跳过自动化的条件，因此其动作总是会运行。如果您希望先检查条件，请关闭**跳过条件**。

{% include actions/ui_header.md %}

要从自动化或脚本中运行自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的内容。在**按目标**下（参见[目标](#targets)），选择您想要运行的自动化。
6. 从该目标显示的动作中，选择**触发自动化**。
7. _可选_：如果您希望检查自动化的条件，请关闭**跳过条件**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Skip conditions:
  description: 是否跳过自动化的条件。默认开启，因此即使条件不满足，动作也会运行。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `automation.trigger`。一个基本示例如下：

{% example %}
action: |
  action: automation.trigger
  target:
    entity_id: automation.evening_routine
{% endexample %}

这将运行 `automation.evening_routine` 的动作，无论其条件如何。

要先检查条件，请将 `skip_condition` 设置为 `false`：

{% example %}
action: |
  action: automation.trigger
  target:
    entity_id: automation.evening_routine
  data:
    skip_condition: false
{% endexample %}

### YAML 中的选项

{% options_yaml %}
skip_condition:
  description: 是否跳过自动化的条件。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 即使自动化已关闭，它也会运行。
- `trigger` 变量会被设置，但它不包含 `id` 或任何其他触发器数据。读取诸如 `trigger.id` 或 `trigger.to_state.state` 之类值的模板将不会获得值，或者会报错。如果动作依赖于触发器变量，请记住这一点。
- 要从多个地方运行相同的步骤，脚本通常比触发自动化更合适。参见[打开脚本](/home-assistant/actions/script.turn_on/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮运行晚间例程

当有人按下按钮时，复用现有的晚间例程自动化。

- **触发器**：接收到事件
  - **目标**：走廊按钮
  - **事件类型**：单击
- **动作**：自动化：触发自动化
  - **目标**：晚间例程

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Run the evening routine from the hallway button"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.hallway_button
        options:
          event_type:
            - single_press
    actions:
      - action: automation.trigger
        target:
          entity_id: automation.evening_routine
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
