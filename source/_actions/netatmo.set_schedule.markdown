---
title: "设置供暖计划"
action: netatmo.set_schedule
domain: netatmo
description: "为 Netatmo 温控设备激活一个供暖计划。"
related_actions:
  - netatmo.set_preset_mode_with_end_datetime
  - netatmo.set_temperature_with_end_datetime
  - netatmo.set_temperature_with_time_period
  - netatmo.clear_temperature_setting
---

使用此动作将 Netatmo 温控设备切换到您在 Netatmo 应用中创建的某个供暖计划。您提供的计划名称必须与在 Netatmo 端配置的计划相匹配。

{% include actions/ui_header.md %}

要从自动化或脚本中激活供暖计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您要控制的 Netatmo 温控设备。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **设置供暖计划**。
7. 输入您要激活的 **计划名称**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Schedule name:
  description: 要激活的计划名称。它必须与在 Netatmo 端配置的计划相匹配。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `netatmo.set_schedule`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_schedule
  target:
    entity_id: climate.living_room
  data:
    schedule_name: Standard
{% endexample %}

这将为 `climate.living_room` 激活名为 `Standard` 的计划。

### YAML 中的选项

{% options_yaml %}
schedule_name:
  description: 要激活的计划名称。它必须与在 Netatmo 端配置的计划相匹配。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo thermostat" example="climate.living_room" %}

## 温馨提示

- 您在 Netatmo 应用中创建并命名供暖计划。此处使用的名称必须与其中一个计划完全一致。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当所有人都离开时切换到离家计划

当家中无人时激活节能计划。

- **触发器**：状态改变
  - **实体**：Home 地理位置区域
  - **到**：0
- **动作**：Netatmo：设置供暖计划
  - **目标**：客厅温控器
  - **计划**：`Away`

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch to the away schedule when everyone leaves"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: netatmo.set_schedule
        target:
          entity_id: climate.living_room
        data:
          schedule_name: Away
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
