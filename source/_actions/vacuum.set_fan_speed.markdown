---
title: "设置吸尘器风速"
action: vacuum.set_fan_speed
domain: vacuum
description: "设置清扫时的风速/吸力级别。"
---

**设置吸尘器风速**动作可在吸尘器运行时或清扫开始前更改其风速或吸力级别。

当您想为较脏的房间使用更强吸力、在晚间使用更安静的模式，或为不同的日程安排使用不同的清扫强度时，可以使用此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开或创建一个自动化。
3. 添加一个动作并搜索 **Set vacuum cleaner fan speed**。
4. 选择目标吸尘器，然后选择或输入所需的风速/吸力。
5. 保存自动化。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.set_fan_speed
  target:
    entity_id: vacuum.cleaner
  data:
    fan_speed: turbo
{% endexample %}

这会将 `vacuum.cleaner` 设置为 `turbo`。

`fan_speed` 的值（标签或数字）取决于平台。允许的值通常可以在吸尘器的说明书或实体（entity）属性中找到。

### YAML 中的选项

{% options_yaml %}
target:
  description: Vacuum entity to control.
  required: false
  type: map
fan_speed:
  description: Fan speed as a label (like 'eco', 'turbo') or percentage (0-100).
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 有些平台使用命名的速度；有些则使用数值。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：工作日清扫时使用强力模式

在工作日清扫开始前，此自动化会将吸尘器设置为更强的风速，以便在房屋无人时进行更深入的清洁。

- **触发器**：时间：09:00
- **动作**：设置风速
  - **目标**：主吸尘器
  - **风速**：turbo

{% details "YAML example for increasing vacuum suction before cleaning" %}

{% example %}
automation: |
  alias: "Weekday vacuum turbo mode"
  triggers:
    - trigger: time
      at: "09:00:00"
  actions:
    - action: vacuum.set_fan_speed
      target:
        entity_id: vacuum.main_floor
      data:
        fan_speed: turbo
    - action: vacuum.start
      target:
        entity_id: vacuum.main_floor
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
