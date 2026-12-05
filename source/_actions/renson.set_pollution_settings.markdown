---
title: "设置污染设置"
action: renson.set_pollution_settings
domain: renson
description: "配置 Renson 新风设备的污染设置。"
related_actions:
  - renson.set_timer_level
  - renson.set_breeze
---

**Renson: 设置污染设置** 动作用于配置您的 Renson 新风设备如何响应污染。您可以设置白天和夜间使用的通风级别，选择哪些传感器触发额外通风，并调整 CO2 阈值。

当您希望自动化改变设备的通风强度时，这会很有用，例如在夜间使用更安静的程序。

{% include actions/targets.md domain="fan" %}

{% include actions/ui_header.md %}

要在自动化或脚本中配置污染设置：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Renson 新风设备。
6. 在该目标显示的动作中，在 **Renson** 下，选择 **设置污染设置**。
7. 设置 **白天污染级别** 和 **夜间污染级别**，然后根据需要调整控制和 CO2 选项。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Day pollution level:
  description: "白天检测到污染时使用的通风级别。可选值：Level 1、Level 2、Level 3 或 Level 4。"
  required: true
Night pollution level:
  description: "夜间检测到污染时使用的通风级别。可选值：Level 1、Level 2、Level 3 或 Level 4。"
  required: true
Enable humidity control:
  description: 设备检测到高湿度时是否增加通风。
  required: false
Enable air quality control:
  description: 设备检测到空气质量差时是否增加通风。
  required: false
Enable CO2 control:
  description: 设备检测到高 CO2 水平时是否增加通风。
  required: false
CO2 threshold:
  description: CO2 水平（以百万分率计）超过该值时设备增加通风，取值范围为 400 到 2000。
  required: false
CO2 hysteresis:
  description: CO2 水平（以百万分率计）需要低于阈值多少，通风才会恢复正常，取值范围为 50 到 400。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `renson.set_pollution_settings`。一个基本示例如下：

{% example %}
action: |
  action: renson.set_pollution_settings
  target:
    entity_id: fan.ventilation
  data:
    day_pollution_level: level3
    night_pollution_level: level2
{% endexample %}

这会将白天通风级别设置为 level 3，夜间通风级别设置为 level 2。

### YAML 中的选项

{% options_yaml %}
day_pollution_level:
  description: >
    白天检测到污染时使用的通风级别。
    可选值为 `level1`、`level2`、`level3` 或 `level4`。
  required: true
  type: string
night_pollution_level:
  description: >
    夜间检测到污染时使用的通风级别。
    可选值为 `level1`、`level2`、`level3` 或 `level4`。
  required: true
  type: string
humidity_control:
  description: >
    设备检测到高湿度时是否增加通风。
  required: false
  type: boolean
  default: true
airquality_control:
  description: >
    设备检测到空气质量差时是否增加通风。
  required: false
  type: boolean
  default: true
co2_control:
  description: >
    设备检测到高 CO2 水平时是否增加通风。
  required: false
  type: boolean
  default: true
co2_threshold:
  description: >
    CO2 水平（以百万分率计）超过该值时设备增加通风，
    取值范围为 400 到 2000。
  required: false
  type: integer
  default: 600
co2_hysteresis:
  description: >
    CO2 水平（以百万分率计）需要低于阈值多少，
    通风才会恢复正常，取值范围为 50 到 400。
  required: false
  type: integer
  default: 100
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间使用更安静的程序

此自动化每天晚上降低夜间污染通风级别，使设备在您睡觉时运行得更安静。

- **触发器**：时间
  - **时间**：`22:00`
- **动作**：Renson: 设置污染设置
  - **目标**：新风设备
  - **白天污染级别**：`level3`
  - **夜间污染级别**：`level1`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Quieter ventilation at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: renson.set_pollution_settings
      target:
        entity_id: fan.ventilation
      data:
        day_pollution_level: level3
        night_pollution_level: level1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
