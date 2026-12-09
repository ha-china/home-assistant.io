---
title: "夜晚"
condition: sun.is_night
domain: sun
description: "测试当前是否为夜晚。"
related_conditions:
  - sun.is_set
  - sun.is_evening_twilight
  - sun.is_morning_twilight
---

**夜晚**（It is night）条件在真正的黑暗时段通过：当太阳位于地平线以下 18° 或更深时，即天文暮色也已结束、天空完全变暗的时刻。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一点。

当您希望自动化（automation）仅在深夜运行，而不仅仅是在日落后运行时，可以使用此条件。例如，将状态灯调至最低亮度，或者运行一个只有天空完全变暗时才有意义的观星场景（scene）。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **夜晚**。
5. 选择 **保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_night`。它没有任何选项：

{% example %}
condition: |
  condition: sun.is_night
{% endexample %}

只有当天空完全变暗时才会通过。

## 了解更多

- 此条件不使用目标（target）。它会检查您配置的家庭位置处的太阳状态。
- 这里的夜晚指太阳位于 -18° 或更低的高度角（天文暮色结束）。这比[太阳已落山](/home-assistant/conditions/sun.is_set/)更严格，后者在暮色期间也会通过。
- 在夏季的高纬度地区，太阳可能永远不会降到 -18° 以下。在这些日子里，此条件永远不会通过。当太阳完全不落山时，[太阳已落山](/home-assistant/conditions/sun.is_set/)也会出现同样的情况。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：深夜调暗走廊夜灯

当在完全黑暗时段检测到走廊有移动时，以低亮度而非全功率打开灯光。

- **触发器**：状态已更改
  - **实体**：走廊移动传感器
  - **到**：已检测到
- **条件**：夜晚
- **动作**：打开灯光
  - **目标**：走廊灯
  - **亮度**：`10`%

{% details "调暗夜灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim hallway light at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: sun.is_night
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 10
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
