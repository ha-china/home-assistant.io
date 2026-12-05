---
title: "设置输入文本的值"
action: input_text.set_value
domain: input_text
description: "设置输入文本的值。"
related_actions:
  - input_text.reload
---

使用此操作可以设置一个或多个输入文本的文本值。输入文本（input text）是一种辅助元素（helper），你可以在自动化和脚本中使用它来存储一行文本，例如一条消息或一个名字。

{% include actions/ui_header.md %}

要从自动化或脚本中设置输入文本的值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你想要设置的输入文本。
6. 在该目标显示的动作中，在 **Input text** 下，选择 **Set input text value**。
7. 输入你想要设置的 **Value**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Value:
  description: 要设置的目标值。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `input_text.set_value`。一个基本示例如下：

{% example %}
action: |
  action: input_text.set_value
  target:
    entity_id: input_text.welcome_message
  data:
    value: "Hello!"
{% endexample %}

这会将 `input_text.welcome_message` 辅助元素设置为 `Hello!`。

### YAML 中的选项

{% options_yaml %}
value:
  description: 要设置的目标值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- 该值必须在你为输入文本配置的 `min` 和 `max` 长度范围内，并且如果配置了模式（pattern），还必须符合该模式。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
