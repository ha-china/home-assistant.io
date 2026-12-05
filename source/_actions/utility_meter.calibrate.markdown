---
title: "校准"
action: utility_meter.calibrate
domain: utility_meter
description: "将公用事业仪表传感器设置为特定值。"
related_actions:
  - utility_meter.reset
---

使用此操作校准公用事业仪表（utility meter），方法是将其中的一个传感器设置为特定值。当您希望仪表与实际读数一致时，此操作非常实用，例如与实体电表或水表上显示的数字对齐。

{% include actions/ui_header.md %}

要从自动化或脚本中校准公用事业仪表：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要校准的公用事业仪表传感器。
6. 在该目标显示的动作中，在 **Utility Meter** 下，选择 **Calibrate**。
7. 设置用于校准传感器的 **Value**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Value:
  description: 要为仪表传感器设置的值。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `utility_meter.calibrate`。一个基本示例如下：

{% example %}
action: |
  action: utility_meter.calibrate
  target:
    entity_id: sensor.energy_monthly
  data:
    value: 100
{% endexample %}

### YAML 中的选项

{% options_yaml %}
value:
  description: 要为仪表传感器设置的值。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="sensor" %}

## 了解更多

- 如果您的仪表不使用费率，您可以通过以 `value: 0` 运行此操作来重置它。
- 请分别校准每个费率传感器。如果您的仪表跟踪多个费率，请针对您要设置的特定传感器。
{% include actions/stuck.md %}

{% include actions/related.md %}
