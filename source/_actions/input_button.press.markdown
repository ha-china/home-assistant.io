---
title: "按下输入按钮"
action: input_button.press
domain: input_button
description: "按下一个输入按钮。"
related_actions:
  - input_button.reload
---

使用此动作来按下一个或多个输入按钮。输入按钮是一种无状态的辅助元素（helper），你可以在自动化和脚本中使用它，例如按需触发某个例程。按下它会更新其时间戳，从而触发一个状态变化，你可以在自动化中对此做出响应。

{% include actions/ui_header.md %}

要从自动化或脚本中按下一个输入按钮：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你想要按下的输入按钮。
6. 在该目标显示的动作中，在 **Input button** 下，选择 **Press input button**。
7. 选择 **Save**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_button.press`。一个基本示例如下：

{% example %}
action: |
  action: input_button.press
  target:
    entity_id: input_button.my_button
{% endexample %}

这会按下 `input_button.my_button` 辅助元素。

### YAML 中的选项

除了目标之外，此动作没有其他附加的 YAML 选项。

{% include actions/targets.md %}

## 值得了解

- 按下输入按钮会更新其时间戳并触发状态变化。以该辅助元素为触发条件的自动化会随之运行。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
