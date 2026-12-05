---
title: "选择上一个输入选择选项"
action: input_select.select_previous
domain: input_select
description: "选择输入选择的上一个选项。"
related_actions:
  - input_select.select_next
  - input_select.select_option
---

使用此动作将一个或多个输入选择移动到其列表中的上一个选项。输入选择（input select）是一种辅助元素（helper），可用于自动化和脚本中，从一组预定义的选项中进行选择。

{% include actions/ui_header.md %}

要从自动化或脚本中选择上一个选项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要更改的输入选择。
6. 在该目标显示的动作中，在 **Input select** 下，选择 **Select previous input select option**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Cycle:
  description: 启用后，在第一个选项之前选择上一个选项时会循环到最后一个选项。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `input_select.select_previous`。一个基本示例如下：

{% example %}
action: |
  action: input_select.select_previous
  target:
    entity_id: input_select.who_cooks
{% endexample %}

这会在 `input_select.who_cooks` 辅助元素上选择上一个选项。

### YAML 中的选项

{% options_yaml %}
cycle:
  description: 启用后，在第一个选项之前选择上一个选项时会循环到最后一个选项。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 默认情况下，选择会从第一个选项循环到最后一个选项。将 `cycle` 设置为 `false` 可改为在第一个选项处停止。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
