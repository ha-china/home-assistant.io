---
title: "月相"
condition: moon.is_phase
domain: moon
description: "测试月亮当前是否处于特定月相。"
related_conditions:
  - moon.is_waxing
  - moon.is_waning
---

当月亮当前处于你选择的月相（例如满月或新月）时，**月相**条件通过。Home Assistant 根据日期计算月相，因此不需要账户、不需要互联网连接，也不需要位置信息。

可以用它根据农历月来控制自动化，例如只在满月当晚运行某个场景，或者除非是新月否则跳过某个例行任务。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**月相**。
5. 在**月相**下，选择要测试的月相。
6. 选择**保存**。

### 界面中的选项

{% options_ui %}
Phase:
  description: |
    条件要测试的月相。从**新月**、**满月**到**残月**，八个相位中选择一个。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `moon.is_phase`。使用 `phase` 选项设置要测试的月相：

{% example %}
condition: |
  condition: moon.is_phase
  options:
    phase: full_moon
{% endexample %}

当月亮为满月时，此条件通过。

### YAML 中的选项

{% options_yaml %}
phase:
  description: >
    要测试的月相。接受 `new_moon`、`waxing_crescent`、`first_quarter`、`waxing_gibbous`、`full_moon`、`waning_gibbous`、`last_quarter` 或 `waning_crescent` 之一。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此条件不使用目标。它检查的是月相，而月相在地球上任何地方都相同，因此不依赖于你的[家庭位置](/home-assistant/docs/configuration/basic/)。
- 这是一个时间点检查。它反映的是自动化运行那一刻的月相。
- 月相基于日期计算，因此每天最多变化一次。
- 如果要测试月亮的盈亏趋势而不是单一月相，请使用[月亮渐盈](/home-assistant/conditions/moon.is_waxing/)或[月亮渐亏](/home-assistant/conditions/moon.is_waning/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：满月花园灯

天黑后在花园中检测到移动时，打开花园灯，但仅在满月当晚执行。

- **触发器**：状态改变
  - **实体**：花园移动二进制传感器
  - **到**：On
- **条件**：月相
  - **月相**：满月
- **动作**：打开灯
  - **目标**：花园灯

{% details "满月花园灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Full moon garden lights"
  triggers:
    - trigger: state
      entity_id: binary_sensor.garden_motion
      to: "on"
  conditions:
    - condition: moon.is_phase
      options:
        phase: full_moon
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garden
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
