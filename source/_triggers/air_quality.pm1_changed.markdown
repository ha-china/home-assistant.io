---
title: "PM1 水平变化"
trigger: air_quality.pm1_changed
domain: air_quality
description: "当一个或多个 PM1 水平发生变化时触发。"
related_triggers:
  - air_quality.pm1_crossed_threshold
---

**PM1 水平变化**触发器在一个或多个空气质量传感器的 PM1（直径 1 微米或更小的颗粒物）读数发生变化后触发。PM1 颗粒属于超细颗粒，来源于燃烧、机动车尾气和工业排放。由于其体积极小，它们可以深入渗透到肺部和血液中。在燃气灶上做饭、附近的交通，甚至数英里外的野火，都会使您家中的 PM1 水平升高。

想象一下，当颗粒物水平发生变化时，您婴儿房的空气净化器立即加速运转，无需您做任何事情，就能为小宝宝保持尽可能清洁的空气。使用此触发器来启动空气净化器、调节 HVAC 过滤，或记录颗粒物数量的变化。使用阈值类型来筛选哪些变化对您的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="PM1 level changed"
   sensor="PM1 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm1_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm1_changed
  target:
    entity_id: sensor.living_room_pm1
  options:
    threshold:
      type: above
      value:
        number: 5
{% endexample %}

只要客厅 PM1 传感器的读数变化为高于 5 μg/m³ 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³" %}

{% include triggers/targets.md entity_type="PM1 sensor" example="sensor.living_room_pm1" %}

## 背景知识

- PM1 颗粒是常见可测量的颗粒物中最小的，对呼吸系统健康尤为重要。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新水平高于或低于某个值时触发，使用 **In range**（在范围内）仅在其位于某个范围内时触发，使用 **Outside range**（在范围外）仅在其位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 PM1 沿某个方向越过特定浓度时作出反应，请改用 [PM1 水平越过阈值](/home-assistant/triggers/air_quality.pm1_crossed_threshold/)。
- 阈值单位为 μg/m³。以其他单位报告 PM1 的传感器永远不会匹配。如果您使用实体作为阈值，该实体也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当 PM1 变化时提升空气净化器

烹饪或交通产生的超细颗粒会飘散到每个房间，而幼小的肺部最为脆弱。此自动化会在婴儿房的 PM1 水平变化为高于 5 μg/m³ 的值时，提高空气净化器的速度，为小宝宝保持尽可能清洁的空气。

- **触发器**：PM1 水平变化
  - **目标**：婴儿房 PM1 传感器
  - **阈值类型**：高于 5 μg/m³
- **动作**：设置风扇速度
  - **目标**：婴儿房空气净化器
  - **百分比**：`80`%

{% details "YAML example for PM1-driven air purifier boost" %}

{% example %}
automation: |
  alias: "Boost purifier on PM1 change"
  triggers:
    - trigger: air_quality.pm1_changed
      target:
        entity_id: sensor.nursery_pm1
      options:
        threshold:
          type: above
          value:
            number: 5
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.nursery_air_purifier
      data:
        percentage: 80
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
