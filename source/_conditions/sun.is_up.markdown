---
title: "太阳已升起"
condition: sun.is_up
domain: sun
description: "测试太阳是否已升起。"
related_conditions:
  - sun.is_set
  - sun.is_morning_twilight
  - sun.elevation
---

当太阳在您所在位置的地平线之上时，**太阳已升起**条件通过。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算，因此随着季节变化导致日出日落时间改变时，它依然保持准确。

您可以用它来限制自动化，使其仅在白天运行，例如在太阳已经升起时跳过门廊灯，或者只在太阳升起后才给花园浇水。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Sun is up**。
5. 选择 **Save**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_up`。它没有任何选项：

{% example %}
condition: |
  condition: sun.is_up
{% endexample %}

只要太阳位于地平线之上，此条件即通过。

## 良好实践

- 此条件不使用目标。它检查的是您所配置家庭位置的太阳状态。
- "升起"使用与日出和日落相同的地平线定义，因此条件恰好在那些时刻切换。如需相反的检查，请使用[太阳已落下](/home-assistant/conditions/sun.is_set/)。
- 这是一个时间点检查。它反映的是自动化运行那一刻太阳是否升起，而不是它是否已经升起或落下。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：天黑后才打开门廊灯

当前门检测到移动时，打开门廊灯，但仅在太阳落下后执行。

- **触发器**：状态改变
  - **实体**：前门移动传感器
  - **到**：Detected
- **条件**：Not
  - **条件**：太阳已升起
- **动作**：打开灯
  - **目标**：门廊灯

{% details "YAML example for motion lighting only after dark" %}

{% example %}
automation: |
  alias: "Porch light on motion after dark"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  conditions:
    - condition: not
      conditions:
        - condition: sun.is_up
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
