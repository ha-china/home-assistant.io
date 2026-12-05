---
title: "设置文本值"
action: text.set_value
domain: text
description: "设置文本实体（entity）的值。"
---

使用此操作将文本实体设置为特定值，例如标签、消息或设备公开的任何其他文本。

{% include actions/ui_header.md %}

要从自动化或脚本中设置文本值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的文本实体。
6. 在该目标显示的动作中，选择 **Set text value**。
7. 设置您想要应用的 **Value**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Value:
  description: 要在实体上设置的文本。它必须符合实体允许的模式，并在其最小和最大长度范围内。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `text.set_value`。一个基本示例如下：

{% example %}
action: |
  action: text.set_value
  target:
    entity_id: text.display_message
  data:
    value: "Welcome home"
{% endexample %}

这会将 `text.display_message` 设置为 `Welcome home`。

### YAML 中的选项

{% options_yaml %}
value:
  description: 要在实体上设置的文本。它必须符合实体允许的模式，并在其最小和最大长度范围内。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于文本实体。
- 值必须符合实体的模式（如果已设置），并遵守其最小和最大长度。超出这些限制的值将被拒绝。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当有人到家时显示欢迎消息

每当有人回家时，将文本实体设置为一条消息，例如用于更新显示屏。

- **触发器**：状态已更改：Person arrives home
- **动作**：Set text value
  - **目标**：Display message
  - **值**：Welcome home

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Show a welcome message"
    triggers:
      - trigger: state
        entity_id: person.your_name
        to: "home"
    actions:
      - action: text.set_value
        target:
          entity_id: text.display_message
        data:
          value: "Welcome home"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
