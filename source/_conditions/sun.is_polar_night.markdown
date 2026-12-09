---
title: "极夜"
condition: sun.is_polar_night
domain: sun
description: "测试当前是否为极夜。"
related_conditions:
  - sun.is_midnight_sun
  - sun.is_night
  - sun.is_set
---

**极夜**条件在极夜期间通过。极夜是高纬度地区一年中太阳连续 24 小时保持在地平线以下、从不升起的时段。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一情况。

您可以用它来调整那些通常依赖日出的自动化。例如，在黑暗的季节运行一盏日光灯，或者在太阳从不升起的白天保持室内灯光开启。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**极夜**。
5. 选择**保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_polar_night`。它没有任何选项：

{% example %}
condition: |
  condition: sun.is_polar_night
{% endexample %}

仅当太阳全天候保持在地平线以下时，此条件才会通过。

## 了解更多

- 此条件不使用目标。它会检查您所配置家庭位置的太阳状态。
- 极夜只发生在高纬度地区（大致在极圈以上）的当地冬季。远离极地的地区，此条件永远不会通过。
- 此条件以太阳正午的每日最高点为准：当正午最高点仍低于地平线时条件通过，并在最高点再次升出地平线的那个太阳正午关闭。在完整的极夜日，太阳不会越过地平线，因此[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)不会触发，[太阳已升起](/home-assistant/conditions/sun.is_up/)也不会通过。
- 在极夜结束的那一天，太阳可能会在正午前后短暂越过地平线，而条件要到太阳正午才关闭。即使在极夜期间，当太阳恰好位于地平线附近时，正午前后仍可能有晨昏蒙影。
- 对于一年中相反的时段，即太阳全天保持在地平线以上时，请使用[极昼](/home-assistant/conditions/sun.is_midnight_sun/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在极夜期间运行日光灯

在极夜期间早晨到来时，打开一盏明亮的日光灯，即使太阳不升起，房间也能有一些光亮。

- **触发器**：时间
  - **在时间**：`8:00:00` AM
- **条件**：极夜
- **动作**：打开灯
  - **目标**：日光灯

{% details "极夜期间日光灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Daylight lamp during the polar night"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: sun.is_polar_night
  actions:
    - action: light.turn_on
      target:
        entity_id: light.daylight_lamp
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
