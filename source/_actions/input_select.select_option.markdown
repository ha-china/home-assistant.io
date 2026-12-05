---
title: "选择输入选择器的选项"
action: input_select.select_option
domain: input_select
description: "选择输入选择器（input select）的一个选项。"
related_actions:
  - input_select.set_options
  - input_select.select_next
---

使用此动作可以选择一个或多个输入选择器（input select）的特定选项。输入选择器是一种辅助元素（helper），您可以在自动化和脚本中使用它，从预定义的选项列表中进行选择。

{% include actions/ui_header.md %}

要从自动化或脚本中选择一个选项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要更改的输入选择器。
6. 在该目标显示的动作中，在 **Input select** 下，选择 **Select input select option**。
7. 输入您想要选择的 **Option**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Option:
  description: The option to select.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_select.select_option`。一个基本示例如下：

{% example %}
action: |
  action: input_select.select_option
  target:
    entity_id: input_select.who_cooks
  data:
    option: "Paulus"
{% endexample %}

这将在 `input_select.who_cooks` 辅助元素上选择 `Paulus` 选项。

### YAML 中的选项

{% options_yaml %}
option:
  description: The option to select.
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 谨记

- 您选择的选项必须是输入选择器中已配置的选项之一。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
