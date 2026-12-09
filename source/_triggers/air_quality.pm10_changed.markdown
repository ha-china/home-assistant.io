---
title: "PM10 水平变化"
trigger: air_quality.pm10_changed
domain: air_quality
description: "当一个或多个 PM10 水平发生变化时触发。"
related_triggers:
  - air_quality.pm10_crossed_threshold
---

**PM10 水平变化**触发器在一个或多个空气质量传感器的 PM10（直径 10 微米或更小的颗粒物）读数发生变化后触发。PM10 包括灰尘、花粉、霉菌孢子以及其他粗颗粒，它们会因风、交通、施工以及吸尘或扫地等家务活动而被扬起。春季花粉、大风天，或隔壁的装修工程，都会使 PM10 读数攀升。

想象一下，当附近建筑工地的灰尘飘进来时，你的扫地机器人自动出发进行清扫，而无需你操心。使用此触发器可以在 PM10 读数变化时启动空气净化器、关闭窗户或发送提醒。使用阈值类型来筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="PM10 level changed"
   sensor="PM10 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm10_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm10_changed
  target:
    entity_id: sensor.hallway_pm10
  options:
    threshold:
      type: above
      value:
        number: 20
{% endexample %}

只要走廊 PM10 传感器的读数变化为高于 20 μg/m³ 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³" %}

{% include triggers/targets.md entity_type="PM10 sensor" example="sensor.living_room_pm10" %}

## 背景知识

- PM10 水平往往在春季花粉季节、附近施工或大风天时飙升。对于大多数家庭自动化，10 到 25 μg/m³ 的阈值效果较好。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新水平高于或低于某个值时触发，使用 **In range**（在范围内）仅在其位于某个范围内时触发，使用 **Outside range**（在范围外）仅在其位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 PM10 沿某个方向越过特定浓度时作出反应，请改用 [PM10 水平越过阈值](/home-assistant/triggers/air_quality.pm10_crossed_threshold/)。
- 阈值单位为 μg/m³。以其他单位报告 PM10 的传感器永远不会匹配。如果你使用实体（entity）作为阈值，它也必须以 μg/m³ 为单位报告。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：灰尘水平上升时运行扫地机器人

附近的施工项目或春季大风天会让灰尘四处飞扬。当走廊的 PM10 水平变化为高于 25 μg/m³ 的值时，此自动化会派出扫地机器人清扫灰尘，让你无需操心。

- **触发器**：PM10 水平变化
- **目标**：走廊 PM10 传感器
- **阈值类型**：高于 25 μg/m³
- **动作**：启动吸尘器

{% details "YAML example for PM10-triggered vacuuming" %}

{% example %}
automation: |
  alias: "Vacuum on PM10 change"
  triggers:
    - trigger: air_quality.pm10_changed
      target:
        entity_id: sensor.hallway_pm10
      options:
        threshold:
          type: above
          value:
            number: 25
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.robot
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
