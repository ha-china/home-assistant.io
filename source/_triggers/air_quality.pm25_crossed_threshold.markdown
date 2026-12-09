---
title: "PM2.5 浓度越过阈值"
trigger: air_quality.pm25_crossed_threshold
domain: air_quality
description: "当一个或多个 PM2.5 浓度越过阈值时触发。"
related_triggers:
  - air_quality.pm25_changed
---

当一台或多台空气质量传感器上的 PM2.5（直径 2.5 微米或更小的颗粒物）读数越过特定数值时，**PM2.5 浓度越过阈值**触发器就会触发。PM2.5 是最受广泛关注的空气质量指标之一，因为这些细小颗粒会深入肺部并影响健康。当 PM2.5 超过 25 μg/m³ 时，空气质量已经差到足以困扰敏感人群，包括儿童以及患有哮喘或过敏的人。

让空气净化器在 PM2.5 一超过安全限值时就启动，或者在野火烟雾将室外读数推入不健康区间时自动关闭窗户。你还会在手机上收到通知，因此无论在家还是外出，都能随时了解情况。这个触发器能让你的家比你亲自操作更快地对空气质量变化做出反应。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="PM2.5 level crossed threshold"
   sensor="PM2.5 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm25_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm25_crossed_threshold
  target:
    entity_id: sensor.outdoor_pm25
  options:
    threshold:
      type: above
      value:
        number: 35
{% endexample %}

当室外 PM2.5 传感器读数升至 35 μg/m³ 以上时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³"
   example_value="35" %}

{% include triggers/targets.md entity_type="PM2.5 sensor" example="sensor.living_room_pm25" %}

{% include triggers/behavior.md %}

## 背景知识

- 阈值类型决定方向。选择**高于**时，当浓度升至阈值以上时触发。选择**低于**时，当浓度降至阈值以下时触发。
- WHO 关于 24 小时平均 PM2.5 暴露的指导值为 15 μg/m³。许多人会根据自身敏感程度和当地情况，在自动化中使用 25 到 50 μg/m³ 之间的阈值。
- 如果你想对浓度的每一次变化都做出反应，可以将此触发器与 [PM2.5 浓度变化](/home-assistant/triggers/air_quality.pm25_changed/)配合使用。
- 阈值单位为 μg/m³。以其他单位报告 PM2.5 的传感器永远无法匹配。如果你使用实体作为阈值，它也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：室外污染上升时关闭窗户

野火烟雾、汽车尾气和雾霾都会将 PM2.5 推高至不健康的水平。这个自动化会在室外 PM2.5 升至 35 μg/m³ 以上的那一刻关闭你的智能窗户，在污染物飘进屋内之前将家与污染隔绝。

- **触发器**：PM2.5 浓度越过阈值
- **目标**：室外 PM2.5 传感器
- **阈值类型**：高于 35 μg/m³
- **触发时机**：每次
- **动作**：关闭窗帘（窗户）

{% details "YAML example for closing windows on high PM2.5" %}

{% example %}
automation: |
  alias: "Close windows on high PM2.5"
  triggers:
    - trigger: air_quality.pm25_crossed_threshold
      target:
        entity_id: sensor.outdoor_pm25
      options:
        threshold:
          type: above
          value:
            number: 35
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_windows
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
