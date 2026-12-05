---
title: "切换输入布尔值"
action: input_boolean.toggle
domain: input_boolean
description: "在开和关之间切换输入布尔值。"
related_actions:
  - input_boolean.turn_on
  - input_boolean.turn_off
---

使用此动作切换一个或多个输入布尔值。如果输入布尔值处于开启状态，则会将其关闭；如果处于关闭状态，则会将其开启。输入布尔值是一种切换辅助元素（helper），可用于自动化和脚本中。

{% include actions/ui_header.md %}

要从自动化或脚本中切换输入布尔值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要切换的输入布尔值。
6. 在该目标显示的动作中，在 **Input boolean** 下，选择 **Toggle input boolean**。
7. 选择 **Save**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_boolean.toggle`。一个基本示例如下：

{% example %}
action: |
  action: input_boolean.toggle
  target:
    entity_id: input_boolean.guest_mode
{% endexample %}

这将切换 `input_boolean.guest_mode` 辅助元素。

{% include actions/targets.md %}

## 小贴士

- 切换功能非常适合单个按钮或遥控器按键，每次按下时切换某种行为的开与关。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
