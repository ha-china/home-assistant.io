---
title: "黄金时刻"
condition: sun.is_golden_hour
domain: sun
description: "测试当前是否处于黄金时刻，可选指定时段。"
related_conditions:
  - sun.is_blue_hour
  - sun.is_up
  - sun.elevation
---

**黄金时刻**（It is golden hour）条件在黄金时刻期间通过，即日出和日落前后太阳位置较低、光线温暖柔和的时段。黄金时刻是太阳高度角介于地平线下 4° 到地平线上 6° 之间的时段。您可以匹配任意黄金时刻，也可以仅限定为早晨或傍晚。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它来只在温暖低角度的光线持续期间运行自动化，例如设置温馨的场景、将灯光调暗以配合室外氛围，或因低角度阳光而放下百叶窗。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **It is golden hour**。
5. 在 **Period** 下，选择 **Any**、**Morning** 或 **Evening**。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Period:
  description: |
    哪个黄金时刻使条件通过：

    - **Any**：早晨和傍晚的黄金时刻均可。这是默认值。
    - **Morning**：仅限日出前后、太阳正在升起的黄金时刻。
    - **Evening**：仅限日落前后、太阳正在下落的黄金时刻。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_golden_hour`。一个基本示例如下：

{% example %}
condition: |
  condition: sun.is_golden_hour
{% endexample %}

这会在任意黄金时刻通过。若只想匹配早晨或傍晚，请添加 `period` 选项：

{% example %}
condition: |
  condition: sun.is_golden_hour
  options:
    period: evening
{% endexample %}

### YAML 中的选项

{% options_yaml %}
period:
  description: >
    哪个黄金时刻使条件通过。接受 `any`（早晨和傍晚的黄金时刻均可）、`morning`（日出前后、太阳正在升起的黄金时刻）或 `evening`（日落前后、太阳正在下落的黄金时刻）。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 了解更多

- 此条件不使用目标。它会检查您所配置家庭位置处的太阳状态。
- 黄金时刻是太阳高度角介于 -4° 和 6° 之间的时段。若要测试太阳高度角略低于此范围（介于 -6° 和 -4° 之间），请使用[蓝色时刻](/home-assistant/conditions/sun.is_blue_hour/)。
- 早晨的黄金时刻发生在太阳升起时，傍晚的黄金时刻发生在太阳下落时。若要单独区分两者，请使用[太阳正在升起](/home-assistant/conditions/sun.is_ascending/)和[太阳正在下落](/home-assistant/conditions/sun.is_descending/)。
- 黄金时刻的长度随年份和纬度变化。在极地附近，它可能持续更久，或在某些日子不会出现，此时条件不会通过。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：傍晚黄金时刻温暖客厅

在傍晚黄金时刻检测到客厅有人移动时，以暖色打开灯具，使室内光线与室外低角度的阳光相匹配。

- **触发器**：状态改变
  - **实体**：客厅人体传感器
  - **To**：Detected
- **条件**：It is golden hour
  - **Period**：Evening 

- **动作**：打开灯
  - **目标**：客厅灯具

{% details "YAML example for warm light during golden hour" %}

{% example %}
automation: |
  alias: "Warm living room during golden hour"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_motion
      to: "on"
  conditions:
    - condition: sun.is_golden_hour
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lamps
      data:
        color_temp_kelvin: 2700
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
