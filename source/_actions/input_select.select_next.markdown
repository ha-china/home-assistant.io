---
title: "选择下一个输入选择选项"
action: input_select.select_next
domain: input_select
description: "选择输入选择的下一个选项。"
related_actions:
  - input_select.select_previous
  - input_select.select_option
---

使用此动作将一个或多个输入选择移动到其列表中的下一个选项。输入选择是一种辅助元素（helper），您可以在自动化和脚本中使用它，从一组预定义的选项中进行选择。

{% include actions/ui_header.md %}

要从自动化或脚本中选择下一个选项：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要更改的输入选择。
6. 在该目标显示的动作中，在 **Input select** 下，选择 **Select next input select option**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Cycle:
  description: 启用后，在最后一个选项之后选择下一个选项时会循环回到第一个选项。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `input_select.select_next`。一个基本示例如下：

{% example %}
action: |
  action: input_select.select_next
  target:
    entity_id: input_select.who_cooks
{% endexample %}

这将在 `input_select.who_cooks` 辅助元素上选择下一个选项。

### YAML 中的选项

{% options_yaml %}
cycle:
  description: 启用后，在最后一个选项之后选择下一个选项时会循环回到第一个选项。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 默认情况下，选择会从最后一个选项循环回到第一个选项。将 `cycle` 设置为 `false` 可以改为在最后一个选项处停止。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
