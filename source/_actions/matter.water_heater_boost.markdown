---
title: "热水器增压"
action: matter.water_heater_boost
domain: matter
description: "在 Matter 热水器上启用增压模式，持续指定时长。"
---

使用此动作在 Matter 热水器上开启增压模式，持续指定时长。一个常见用途是提前加热更多的水，例如在大家早上起床洗澡之前。

{% include actions/ui_header.md %}

要从自动化或脚本中为热水器增压：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要增压的热水器。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **热水器增压**。
7. 设置增压的 **时长**。
8. 可选：开启 **紧急增压**，或为增压期间设置 **临时设定温度**。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 增压运行的时长，以秒为单位。例如，输入 3600 表示一小时。
Emergency boost:
  description: 在增压期间尽快加热水。默认关闭。
  required: false
Temporary setpoint:
  description: 增压期间使用的目标温度，单位为摄氏度。必须在 30 到 65 之间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `matter.water_heater_boost`。一个基本示例如下：

{% example %}
action: |
  action: matter.water_heater_boost
  target:
    entity_id: water_heater.hot_water
  data:
    duration: 3600
{% endexample %}

### YAML 中的选项

{% options_yaml %}
duration:
  description: 增压运行的时长，以秒为单位。例如，3600 表示一小时。
  required: true
  type: integer
emergency_boost:
  description: 在增压期间尽快加热水。
  required: false
  type: boolean
  default: false
temporary_setpoint:
  description: 增压期间使用的目标温度，单位为摄氏度。必须在 30 到 65 之间。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter water heater" example="water_heater.hot_water" %}

{% include actions/more_examples.md %}

### 自动化：在早晨淋浴前加热热水

在家人起床前不久加热更多的水，以便有充足的热水备用。

- **触发器**：时间
  - **在时间**：`06:00`
- **动作**：Matter: 热水器增压
  - **目标**：热水
  - **时长**：`3600`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Boost hot water in the morning"
  triggers:
    - trigger: time
      at: "06:00:00"
  actions:
    - action: matter.water_heater_boost
      target:
        entity_id: water_heater.hot_water
      data:
        duration: 3600
{% endexample %}

{% enddetails %}

## 了解更多

- 增压模式会运行您设定的时长，然后自动停止。您无需手动关闭它。

{% include actions/stuck.md %}

{% include actions/related.md %}
