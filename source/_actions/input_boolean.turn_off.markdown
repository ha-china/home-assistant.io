---
title: "关闭输入布尔值"
action: input_boolean.turn_off
domain: input_boolean
description: "关闭一个输入布尔值。"
related_actions:
  - input_boolean.turn_on
  - input_boolean.toggle
---

使用此动作将一个或多个输入布尔值（input boolean）设置为关闭。输入布尔值是一种开关型辅助元素（helper），可用于自动化和脚本中，例如用来启用或禁用某种行为。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭一个输入布尔值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要关闭的输入布尔值。
6. 在该目标显示的动作中，在 **Input boolean** 下，选择 **Turn off input boolean**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_boolean.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: input_boolean.turn_off
  target:
    entity_id: input_boolean.guest_mode
{% endexample %}

这会关闭 `input_boolean.guest_mode` 辅助元素。

{% include actions/targets.md %}

## 小贴士

- 关闭一个输入布尔值可以暂停其他自动化所依赖的行为，例如通知例程。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
