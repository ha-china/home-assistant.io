---
title: "灯光亮度越过阈值"
trigger: light.brightness_crossed_threshold
domain: light
description: "当一个或多个灯的亮度越过某个阈值时触发。"
related_triggers:
  - light.brightness_changed
  - light.turned_on
---

**灯光亮度越过阈值**（Light brightness crossed threshold）触发器在灯的{% term entity %}亮度越过您定义的区域时触发。您可以用它来响应亮度升高超过某个水平、降低低于某个水平、进入某个范围或离开某个范围的情况，例如仅在亮度升高超过 50% 时启动自动化。亮度以最大亮度的百分比衡量，范围为 0 到 100。

与[灯光亮度变化](/home-assistant/triggers/light.brightness_changed/)（每次符合阈值的更改都会触发）不同，此触发器仅在亮度越过进入该区域的时刻触发。在亮度离开该区域并再次越过进入之前，它不会再次触发。

当您以多个灯为目标时，触发器的 **Trigger when**（触发时机）选项控制其触发时机。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Light brightness crossed threshold"
   sensor="light"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed percentage (0–100%)" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed percentage (0–100%)" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `light.brightness_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: light.brightness_crossed_threshold
  target:
    entity_id: light.living_room
  options:
    threshold:
      type: above
      value:
        number: 50
{% endexample %}

当客厅灯的亮度升高超过 50% 时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal percentage 0–100"
   example_value="50" %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 值得了解

- 阈值类型决定方向。选择 **Above**（高于）时，亮度升高超过阈值时触发。选择 **Below**（低于）时，亮度降低低于阈值时触发。
- 关闭的灯没有亮度值。关闭灯不会触发此触发器，即使选择 **Below**（低于）也不会。打开灯时，如果新亮度位于该区域内，则会触发，例如以 70% 亮度打开灯会触发 **Above**（高于）50% 的触发器。
- 如果您使用实体作为阈值，它必须以百分比（`%`）报告其值。单位不同或没有单位的实体将被忽略，触发器不会触发。
- 将此触发器与[灯光亮度](/home-assistant/conditions/light.is_brightness/)条件结合使用，在后续条件中再次确认最终状态。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当吸顶灯调暗至 40% 以下时启动氛围照明

当您在晚上将吸顶灯调暗至 40% 以下时，打开装饰照明，让房间显得有层次感而不是昏暗。

- **触发器**：灯光亮度越过阈值
  - **目标**：客厅吸顶灯
  - **阈值类型**：低于 40%
  - **触发时机**：每次
- **条件**：太阳位于地平线以下
- **条件**：灯光亮度
  - **目标**：客厅吸顶灯
  - **阈值类型**：低于 40%
- **动作**：打开灯（装饰灯）

{% details "YAML example for mood lighting on dim" %}

{% example %}
automation: |
  alias: "Mood lighting on dim"
  triggers:
    - trigger: light.brightness_crossed_threshold
      target:
        entity_id: light.living_room_ceiling
      options:
        threshold:
          type: below
          value:
            number: 40
  conditions:
    - condition: sun
      after: sunset
    - condition: light.is_brightness
      target:
        entity_id: light.living_room_ceiling
      options:
        threshold:
          type: below
          value:
            number: 40
        behavior: any
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_accent
      data:
        brightness_pct: 60
        color_name: warm_white
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
