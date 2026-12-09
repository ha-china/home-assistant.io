---
title: "现在是极昼"
condition: sun.is_midnight_sun
domain: sun
description: "测试当前是否为极昼。"
related_conditions:
  - sun.is_polar_night
  - sun.is_up
  - sun.is_night
---

**现在是极昼**（It is midnight sun）条件在极昼期间通过。极昼是高纬度地区一年中的一段时间，此时太阳在整整 24 小时内都保持在地平线以上，从不落下。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一情况。

您可以用它来调整那些通常依赖日落的自动化。例如，在明亮的季节里让遮光窗帘在夜间保持关闭，或者跳过那些只有在天黑后才有意义的自动化。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**现在是极昼**。
5. 选择**保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_midnight_sun`。它没有任何选项：

{% example %}
condition: |
  condition: sun.is_midnight_sun
{% endexample %}

只有当太阳全天候保持在地平线以上时，此条件才会通过。

## 了解更多

- 此条件不使用目标。它会检查您配置的家庭位置的太阳状态。
- 极昼只发生在高纬度地区（大致在极圈以上）的当地夏季。在远离极地的地区，此条件永远不会通过。
- 此条件跟随太阳的每日最低点，即太阳午夜：当该午夜最低点保持在地平线以上时条件通过，并在太阳午夜时该最低点再次降到地平线以下时关闭。在完整的极昼日，太阳不会越过地平线，因此[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)不会触发，[现在是夜晚](/home-assistant/conditions/sun.is_night/)也不会通过。
- 在极昼结束的那一天，太阳可能会在午夜前后短暂地降到地平线以下，然后条件才会在太阳午夜时关闭。
- 对于一年中相反的时段，即太阳整天都低于地平线时，请使用[现在是极夜](/home-assistant/conditions/sun.is_polar_night/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在极昼期间保持卧室黑暗

在极昼期间的就寝时间，关闭卧室遮光窗帘，使房间即使太阳仍然升起也能保持黑暗。

- **触发器**：时间
  - **在时间**：`22:00`
- **条件**：现在是极昼
- **动作**：关闭卷帘
  - **目标**：卧室遮光窗帘

{% details "极昼期间关闭窗帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close blackout blinds during the midnight sun"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: sun.is_midnight_sun
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.bedroom_blackout_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
