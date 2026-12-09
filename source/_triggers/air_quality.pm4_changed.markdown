---
title: "PM4 水平变化"
trigger: air_quality.pm4_changed
domain: air_quality
description: "当一个或多个 PM4 水平发生变化时触发。"
related_triggers:
  - air_quality.pm4_crossed_threshold
---

**PM4 水平变化**触发器在一个或多个空气质量传感器的 PM4（直径 4 微米或更小的颗粒物）读数发生变化后触发。PM4 颗粒来源于花粉、霉菌孢子、灰尘以及某些工业过程。它介于较细的 PM2.5 和较粗的 PM10 之间，为您提供了观察空气中悬浮颗粒的另一个视角。如果您受季节性过敏困扰，或住在多尘的道路附近，跟踪 PM4 能帮助您在鼻子察觉之前发现刺激物。

想象一下，春日午后花粉浓度上升时，您家庭办公室的空气净化器立即启动，让您保持专注，而不是伸手去拿纸巾。使用此触发器来启动过滤、记录变化，或在 PM4 读数变化时通知家庭成员。使用阈值类型来筛选哪些变化对您的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="PM4 level changed"
   sensor="PM4 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm4_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm4_changed
  target:
    entity_id: sensor.office_pm4
  options:
    threshold:
      type: above
      value:
        number: 10
{% endexample %}

只要办公室 PM4 传感器的读数变化为高于 10 μg/m³ 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³" %}

{% include triggers/targets.md entity_type="PM4 sensor" example="sensor.living_room_pm4" %}

## 了解更多

- PM4 填补了 PM2.5 与 PM10 测量之间的空白，如果您的传感器单独报告这一尺寸范围，这将非常有用。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新水平高于或低于某个值时触发，使用 **In range**（在范围内）仅在其位于某个范围内时触发，使用 **Outside range**（在范围外）仅在其位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 PM4 沿某个方向越过特定浓度时做出反应，请改用 [PM4 水平越过阈值](/home-assistant/triggers/air_quality.pm4_crossed_threshold/)。
- 阈值单位为 μg/m³。以其他单位报告 PM4 的传感器永远不会匹配。如果您使用实体作为阈值，该实体也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：办公室 PM4 变化时通知

过敏季节和多尘的日子会让居家办公难以专注。此自动化会在家庭办公室的 PM4 水平变化为高于 10 μg/m³ 的值时发送通知，让您确切知道何时该打开空气净化器或开窗通风。

- **触发器**：PM4 水平变化
  - **目标**：办公室 PM4 传感器
  - **阈值类型**：高于 10 μg/m³
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for PM4 office notification" %}

{% example %}
automation: |
  alias: "Notify on office PM4 change"
  triggers:
    - trigger: air_quality.pm4_changed
      target:
        entity_id: sensor.office_pm4
      options:
        threshold:
          type: above
          value:
            number: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "PM4 change detected"
        message: "PM4 levels in the office are above 10 μg/m³. Consider turning on the air purifier."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
