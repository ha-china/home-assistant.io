---
title: "设置输入数字的值"
action: input_number.set_value
domain: input_number
description: "设置输入数字的值。"
related_actions:
  - input_number.increment
  - input_number.decrement
---

使用此动作将一个或多个输入数字设置为特定值。输入数字（input number）是一种辅助元素（helper），您可以在自动化和脚本中使用它来存储和控制数值，以滑块或数字输入框的形式显示。

{% include actions/ui_header.md %}

要从自动化或脚本中设置输入数字的值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要设置的输入数字。
6. 在该目标显示的动作中，在 **Input number** 下，选择 **Set input number value**。
7. 输入您想要设置的 **Value**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Value:
  description: 要设置的目标值。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `input_number.set_value`。一个基本示例如下：

{% example %}
action: |
  action: input_number.set_value
  target:
    entity_id: input_number.target_temperature
  data:
    value: 21
{% endexample %}

这会将 `input_number.target_temperature` 辅助元素设置为 `21`。

### YAML 中的选项

{% options_yaml %}
value:
  description: 要设置的目标值。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 该值必须位于您为输入数字配置的 `min` 和 `max` 范围内，并且遵循配置的 `step`。
- 如果输入数字具有设备类别（device class），请以状态显示的单位输入该值。Home Assistant 会将其转换为辅助元素自身的单位。更多信息，请参见[单位转换](/home-assistant/integrations/input_number/#unit-conversion)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
