---
title: "递减输入数字"
action: input_number.decrement
domain: input_number
description: "将输入数字的值递减 1 个步长。"
related_actions:
  - input_number.increment
  - input_number.set_value
---

使用此动作将一个或多个输入数字按其配置的步长递减。输入数字是一种辅助元素（helper），您可以在自动化和脚本中使用它来存储和控制数值。

{% include actions/ui_header.md %}

要从自动化或脚本中递减输入数字：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要递减的输入数字。
6. 在该目标显示的动作中，在 **Input number** 下，选择 **Decrement input number**。
7. 选择 **Save**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_number.decrement`。一个基本示例如下：

{% example %}
action: |
  action: input_number.decrement
  target:
    entity_id: input_number.target_temperature
{% endexample %}

这会将 `input_number.target_temperature` 辅助元素按其配置的步长递减。

### YAML 中的选项

除了目标之外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 数值会按您为输入数字配置的 `step` 递减，且永远不会低于配置的 `min`。
- 如果输入数字具有设备类别（device class）且其状态以其他单位显示，则数值会按辅助元素自身单位的 `step` 变化。更多信息，请参见[单位转换](/home-assistant/integrations/input_number/#unit-conversion)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
