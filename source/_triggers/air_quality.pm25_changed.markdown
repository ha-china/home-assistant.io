---
title: "PM2.5 浓度变化"
trigger: air_quality.pm25_changed
domain: air_quality
description: "当一个或多个 PM2.5 浓度发生变化时触发。"
related_triggers:
  - air_quality.pm25_crossed_threshold
---

**PM2.5 浓度变化**触发器在一个或多个空气质量传感器的 PM2.5（直径 2.5 微米或更小的颗粒物）读数发生变化后触发。PM2.5 是室内外空气质量监测中最广泛追踪的颗粒物尺寸。其来源包括烹饪、蜡烛、野火、交通尾气和灰尘。这些细小颗粒足以深入肺部，因此在野火季节、过敏季节，或任何你想关注家人呼吸空气质量的时刻，它都尤为重要。

想象一下：当附近野火导致室外颗粒物浓度骤升时，你的窗户自动关闭，把烟雾挡在它该待的室外。使用此触发器，可以在 PM2.5 传感器报告变化时打开空气净化器、关闭窗户或发送提醒。使用阈值类型来筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="PM2.5 level changed"
   sensor="PM2.5 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm25_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm25_changed
  target:
    entity_id: sensor.living_room_pm25
  options:
    threshold:
      type: above
      value:
        number: 10
{% endexample %}

只要客厅 PM2.5 传感器的读数变化为高于 10 μg/m³ 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³" %}

{% include triggers/targets.md entity_type="PM2.5 sensor" example="sensor.living_room_pm25" %}

## 背景知识

- PM2.5 是全球空气质量指数中最常引用的颗粒物尺寸。5 到 15 μg/m³ 的阈值适用于大多数家庭自动化场景。
- 阈值类型控制哪些变化会触发触发器。使用**高于**或**低于**仅在新浓度高于或低于某个值时触发，使用**在范围内**仅在其位于某个范围内时触发，使用**在范围外**仅在其位于某个范围外时触发。使用**任何变化**则在每次变化时都触发。
- 若只想在 PM2.5 沿某个方向越过特定浓度时作出反应，请改用 [PM2.5 浓度越过阈值](/home-assistant/triggers/air_quality.pm25_crossed_threshold/)。
- 阈值单位为 μg/m³。以其他单位报告 PM2.5 的传感器永远不会匹配。如果你使用实体作为阈值，该实体也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：野火季节关闭窗户

当野火烟雾袭来时，你最不希望的就是让窗户一直开着。这个自动化会在 PM2.5 浓度变化为高于 15 μg/m³ 的值时立即关闭你的电动窗户，把烟雾和细小颗粒挡在它们该待的室外。

- **触发器**：PM2.5 浓度变化
- **目标**：室外 PM2.5 传感器
- **阈值类型**：高于 15 μg/m³
- **动作**：关闭窗帘（cover）

{% details "YAML example for closing windows on PM2.5 change" %}

{% example %}
automation: |
  alias: "Close windows on PM2.5 change"
  triggers:
    - trigger: air_quality.pm25_changed
      target:
        entity_id: sensor.outdoor_pm25
      options:
        threshold:
          type: above
          value:
            number: 15
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_windows
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
