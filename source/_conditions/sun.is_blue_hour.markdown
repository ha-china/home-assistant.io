---
title: "处于蓝调时刻"
condition: sun.is_blue_hour
domain: sun
description: "测试当前是否处于蓝调时刻，可选指定特定时段。"
related_conditions:
  - sun.is_golden_hour
  - sun.is_evening_twilight
  - sun.is_morning_twilight
---

**处于蓝调时刻**条件在蓝调时刻（blue hour）期间通过。蓝调时刻是晨昏蒙影中较深的部分，即日出前和日落后天空呈现浓郁蓝色的时段。蓝调时刻是太阳高度角位于地平线以下 6° 到 4° 之间的时段，紧接在黄金时刻（golden hour）之下。您可以匹配任意蓝调时刻，也可以将其限定为早晨或傍晚。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它在那段短暂的蓝色光线窗口期间运行自动化，例如在天空变暗时打开花园或小径照明，或在太阳完全落下后启动一个宁静的傍晚场景。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**处于蓝调时刻**。
5. 在**时段**下，选择**任意**、**早晨**或**傍晚**。
6. 选择**保存**。

### 界面中的选项

{% options_ui %}
Period:
  description: |
    哪个蓝调时刻通过该条件：

    - **任意**：早晨和傍晚的蓝调时刻均通过。这是默认值。
    - **早晨**：仅日出前的蓝调时刻，此时太阳正在升起。
    - **傍晚**：仅日落后的蓝调时刻，此时太阳正在下落。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_blue_hour`。一个基本示例如下：

{% example %}
condition: |
  condition: sun.is_blue_hour
{% endexample %}

这会在任意蓝调时刻通过。若要仅匹配早晨或傍晚，请添加 `period` 选项：

{% example %}
condition: |
  condition: sun.is_blue_hour
  options:
    period: evening
{% endexample %}

### YAML 中的选项

{% options_yaml %}
period:
  description: >
    哪个蓝调时刻通过该条件。接受 `any`（早晨和傍晚的蓝调时刻均通过）、`morning`（日出前的蓝调时刻，此时太阳正在升起）或 `evening`（日落后的蓝调时刻，此时太阳正在下落）。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 了解更多

- 此条件不使用目标。它会检查您配置的家庭位置处的太阳状态。
- 蓝调时刻是太阳高度角位于 -6° 到 -4° 之间的时段。若要测试太阳高度角是否略高于此范围（-4° 到 6° 之间），请使用[处于黄金时刻](/home-assistant/conditions/sun.is_golden_hour/)。
- 蓝调时刻位于民用晨昏蒙影之内。若要使用更宽泛的晨昏蒙影时段，请使用[处于早晨晨昏蒙影](/home-assistant/conditions/sun.is_morning_twilight/)和[处于傍晚晨昏蒙影](/home-assistant/conditions/sun.is_evening_twilight/)。
- 蓝调时刻的长度随年份和您的纬度而变化。在极地附近，它可能持续更长时间，或在某些日子不会出现，此时该条件不会通过。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在傍晚蓝调时刻打开花园灯

当有人在傍晚蓝调时刻在家时，打开花园灯，让院子在天空变暗时保持照明。

- **触发器**：状态改变
  - **实体**：Alex person
  - **到**：Home
- **条件**：处于蓝调时刻
  - **时段**：傍晚
- **动作**：打开灯
  - **目标**：花园灯

{% details "YAML example for garden lights during blue hour" %}

{% example %}
automation: |
  alias: "Garden lights during blue hour"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "home"
  conditions:
    - condition: sun.is_blue_hour
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garden
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
