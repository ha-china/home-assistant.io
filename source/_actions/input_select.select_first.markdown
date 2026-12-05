---
title: "选择输入选择（input select）的第一个选项"
action: input_select.select_first
domain: input_select
description: "选择输入选择（input select）的第一个选项。"
related_actions:
  - input_select.select_last
  - input_select.select_option
---

使用此动作来选择一个或多个输入选择（input select）的第一个选项。输入选择是一种辅助元素（helper），可用于自动化和脚本中，从预定义的选项列表中进行选择。

{% include actions/ui_header.md %}

要从自动化或脚本中选择第一个选项：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要更改的输入选择。
6. 在该目标显示的动作中，在 **Input select** 下，选择 **Select first input select option**。
7. 选择 **Save**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_select.select_first`。一个基本示例如下：

{% example %}
action: |
  action: input_select.select_first
  target:
    entity_id: input_select.who_cooks
{% endexample %}

这会选择 `input_select.who_cooks` 辅助元素上的第一个选项。

{% include actions/targets.md %}

## 了解更多

- 第一个选项是指为输入选择配置的选项列表中位于最上方的那个选项。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
