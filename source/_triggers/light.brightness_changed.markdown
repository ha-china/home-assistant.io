---
title: "灯光亮度变化"
trigger: light.brightness_changed
domain: light
description: "当一个或多个灯的亮度发生变化时触发。"
related_triggers:
  - light.brightness_crossed_threshold
  - light.turned_on
---

**灯光亮度变化**触发器在灯的{% term entity %}亮度发生变化后触发。您可以用它来响应调光操作，例如在调亮房间时调整风扇速度，或将变化记录到仪表盘图表中。亮度以最大亮度的百分比来衡量，范围从 0 到 100。

阈值类型决定了新亮度必须落在哪个范围内触发器才会触发。您可以要求新亮度高于某个值、低于某个值、在某个范围内，或在某个范围之外。您也可以选择**任何变化**，以便在每次变化时都触发。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="灯光亮度变化"
   sensor="light"
   areas="客厅或卧室"
   unit_phrase_ui="固定百分比（0–100%）" %}

### 界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="固定百分比（0–100%）" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `light.brightness_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: light.brightness_changed
  target:
    entity_id: light.living_room
  options:
    threshold:
      type: above
      value:
        number: 10
{% endexample %}

只要客厅灯的亮度变化到高于 10% 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="字面百分比 0–100" %}

{% include triggers/targets.md %}

## 背景知识

- 阈值类型决定了哪些变化会触发触发器。使用**高于**或**低于**仅在亮度高于或低于某个值时触发，使用**在范围内**仅在亮度位于某个范围内时触发，使用**在范围外**仅在亮度位于某个范围之外时触发。使用**任何变化**可在每次变化时触发。
- 若只想在亮度首次越过某个特定值时作出反应，请改用[灯光亮度越过阈值](/home-assistant/triggers/light.brightness_crossed_threshold/)。
- 已关闭的灯没有亮度值，因此关闭灯不会触发该触发器。如果新亮度符合阈值条件，打开灯则会触发该触发器。
- 如果您使用实体作为阈值，它必须以百分比（`%`）为单位报告其值。单位不同或没有单位的实体将被忽略，触发器不会触发。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：将吊扇速度与吸顶灯同步

当您将吸顶灯调暗到 10% 以下时，同时降低风扇速度。这是一个经典的"场景氛围"自动化，让房间保持协调一致。

- **触发器**：灯光亮度变化
  - **目标**：客厅吸顶灯
  - **阈值类型**：低于 10%
- **动作**：设置风扇速度
  - **目标**：客厅风扇
  - **百分比**：`20`%

{% details "吸顶灯联动风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Match fan to ceiling light"
  triggers:
    - trigger: light.brightness_changed
      target:
        entity_id: light.living_room_ceiling
      options:
        threshold:
          type: below
          value:
            number: 10
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.living_room
      data:
        percentage: 20
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
