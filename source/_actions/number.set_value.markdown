---
title: "设置数字值"
action: number.set_value
domain: number
description: "设置数字实体（number entity）的值。"
---

使用此动作将数字实体设置为特定值，例如目标温度、亮度限制，或设备公开的任何其他可调节数字。

{% include actions/ui_header.md %}

要从自动化或脚本中设置数字值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的数字实体。
6. 在该目标显示的动作中，选择 **Set number value**。
7. 设置您想要应用的 **Value**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Value:
  description: 要为数字实体设置的值。它必须在该实体允许的最小值、最大值和步长范围内。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `number.set_value`。一个基本示例如下：

{% example %}
action: |
  action: number.set_value
  target:
    entity_id: number.thermostat_target
  data:
    value: 21
{% endexample %}

这会将 `number.thermostat_target` 设置为 21。

### YAML 中的选项

{% options_yaml %}
value:
  description: 要为数字实体设置的值。它必须在该实体允许的最小值、最大值和步长范围内。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于数字实体。
- 该值必须遵守实体的最小值、最大值和步长。超出允许范围的值将被拒绝。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在夜间降低目标值

每天晚上将数字实体设置为较低的值，例如在夜间降低充电限制。

- **触发器**：时间：23:00
- **动作**：Set number value
  - **目标**：充电器电流限制
  - **值**：6

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Lower the charging limit at night"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: number.set_value
        target:
          entity_id: number.charger_current_limit
        data:
          value: 6
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
