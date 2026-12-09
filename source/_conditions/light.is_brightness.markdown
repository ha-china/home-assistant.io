---
title: "灯光亮度"
condition: light.is_brightness
domain: light
description: "测试一个或多个灯的亮度。"
related_conditions:
  - light.is_on
  - light.is_off
---

当灯的{% term entity %}亮度达到您设置的阈值时，**灯光亮度**条件通过。您可以检查亮度是高于、低于还是在特定范围内。亮度以最大亮度的百分比来衡量，范围从 0 到 100。使用它可以根据灯当前的亮度（而不仅仅是开或关）来控制自动化。

当您以多个灯为目标时，条件的**条件通过条件**选项控制检查如何组合。您可以要求任意一个目标灯的亮度匹配，也可以要求所有灯都匹配。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="灯光亮度"
   sensor="light"
   areas="客厅或卧室"
   value_long="直接输入固定百分比，例如 `50` 表示 50%" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="固定百分比（0–100）" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `light.is_brightness`。一个基本示例如下：

{% example %}
condition: |
  condition: light.is_brightness
  target:
    entity_id: light.living_room
  options:
    threshold:
      type: above
      value:
        number: 50
    behavior: any
{% endexample %}

当客厅灯的亮度高于 50% 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="0–100"
   number_final="一个百分比值（0–100）"
   threshold_required="true" %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 已关闭的灯没有亮度值，因此它永远不会通过此条件，即使使用**低于**也是如此。要检查灯是否已关闭，请改用[灯已关闭](/home-assistant/conditions/light.is_off/)。
- 如果您使用实体作为阈值，它必须以百分比（`%`）为单位报告其值。单位不同或没有单位的实体将被忽略，条件不会通过。
{% include conditions/unavailable_targets.md entities="lights" %}
- 当您需要自动化在亮度越过该界限的瞬间运行时，可搭配[灯光亮度越过阈值](/home-assistant/triggers/light.brightness_crossed_threshold/)作为匹配的触发器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当房间足够暗时才启动电影场景

当按下电影之夜按钮时，仅当客厅灯的亮度低于 40% 时才启动电影场景。如果房间仍然很亮，则先提示手动调暗。

- **触发器**：状态已更改：电影之夜按钮已按下
- **条件**：灯光亮度
  - **目标**：客厅灯
  - **阈值类型**：低于 40%
  - **条件通过条件**：任意
- **动作**：激活场景
  - **目标**：电影之夜

{% details "调暗限制电影场景的 YAML 示例" %}

{% example %}
automation: |
  alias: "Movie scene only if dim"
  triggers:
    - trigger: state
      entity_id: input_button.movie_night
  conditions:
    - condition: light.is_brightness
      target:
        entity_id: light.living_room
      options:
        threshold:
          type: below
          value:
            number: 40
        behavior: any
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.movie_night
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
