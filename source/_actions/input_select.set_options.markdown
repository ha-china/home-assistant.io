---
title: "设置输入选择器选项"
action: input_select.set_options
domain: input_select
description: "设置输入选择器的选项。"
related_actions:
  - input_select.select_option
  - input_select.reload
---

使用此动作可以替换一个或多个输入选择器的完整选项列表。输入选择器是一种辅助元素（helper），您可以在自动化和脚本中使用它，从一组预定义的选项中进行选择。

{% include actions/ui_header.md %}

要从自动化或脚本中设置选项：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要更改的输入选择器。
6. 在该目标显示的动作中，在 **Input select** 下，选择 **Set input select options**。
7. 输入您想要设置的 **Options**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Options:
  description: 要设置的完整选项列表。至少需要一个选项。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_select.set_options`。一个基本示例如下：

{% example %}
action: |
  action: input_select.set_options
  target:
    entity_id: input_select.who_cooks
  data:
    options:
      - "Alice"
      - "Bob"
      - "Paulus"
{% endexample %}

这会将 `input_select.who_cooks` 辅助元素的选项替换为列出的这三个值。

### YAML 中的选项

{% options_yaml %}
options:
  description: 要设置的完整选项列表。至少需要一个选项。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作会替换整个选项列表。只有当当前选中的选项仍在新列表中时，它才会被保留。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
