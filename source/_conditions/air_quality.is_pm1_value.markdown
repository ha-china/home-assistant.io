---
title: "PM1 数值"
condition: air_quality.is_pm1_value
domain: air_quality
description: "测试一个或多个实体的 PM1 水平。"
related_conditions:
  - air_quality.is_pm25_value
  - air_quality.is_pm4_value
  - air_quality.is_pm10_value
---

当 PM1 传感器的读数达到特定水平时，**PM1 数值**条件通过。PM1 是指直径小于 1 微米的超细颗粒物，这些颗粒非常微小，能够深入肺部。在燃气灶上烹饪或点燃蜡烛会使 PM1 读数迅速上升。此条件让您只在超细颗粒物确实升高时才启动空气净化器，在空气平静的日子里节省能源，在关键时刻保护您的家人。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="PM1 数值"
   sensor="PM1 传感器"
   areas="客厅或卧室"
   value_long="直接设置一个固定水平，例如 `25` 表示 25 μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="以 μg/m³ 为单位的固定水平" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_pm1_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_pm1_value
  target:
    entity_id: sensor.bedroom_pm1
  options:
    threshold:
      type: above
      value:
        number: 25
    behavior: any
{% endexample %}

当卧室 PM1 传感器的读数高于 25 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="μg/m³"
   number_final="以 μg/m³ 为单位的数值"
   threshold_required="true"
   entity_unit="`μg/m³`" %}

{% include conditions/targets.md entity_type="PM1 传感器" example="sensor.living_room_pm1" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="sensors" %}
- 有关较粗颗粒物的读数，请参阅
  - [PM2.5 数值](/home-assistant/conditions/air_quality.is_pm25_value/)
  - [PM4 数值](/home-assistant/conditions/air_quality.is_pm4_value/)
  - [PM10 数值](/home-assistant/conditions/air_quality.is_pm10_value/)
- 阈值以 μg/m³ 为单位。以其他单位报告 PM1 的传感器永远不会匹配。如果您使用实体作为阈值，它也必须以 μg/m³ 为单位报告。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在 PM1 升高时于就寝时间启动卧室净化器

烹饪、蜡烛或供暖系统产生的超细颗粒物会滞留在关闭的卧室中。此自动化在就寝时间触发并检查当前的 PM1 读数。如果水平高于 25 μg/m³，空气净化器将开启，让您在睡眠时呼吸洁净空气。在空气已经清新的夜晚，净化器保持关闭，卧室保持安静。

- **触发器**：时间：22:00
- **条件**：PM1 数值
  - **目标**：卧室 PM1 传感器
  - **阈值类型**：高于 25 μg/m³
- **动作**：打开风扇
  - **目标**：卧室净化器

{% details "在 PM1 偏高时就寝时间启动净化器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedroom purifier at bedtime if PM1 is high"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: air_quality.is_pm1_value
      target:
        entity_id: sensor.bedroom_pm1
      options:
        threshold:
          type: above
          value:
            number: 25
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_purifier
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
