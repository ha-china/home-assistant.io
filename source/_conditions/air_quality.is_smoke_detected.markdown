---
title: "检测到烟雾"
condition: air_quality.is_smoke_detected
domain: air_quality
description: "测试一个或多个烟雾传感器是否检测到烟雾。"
related_conditions:
  - air_quality.is_smoke_cleared
---

当一个或多个烟雾传感器正在主动检测到烟雾时，**检测到烟雾**条件通过。在分秒必争的情况下，您的自动化需要基于确认的烟雾采取行动，而不是基于传感器的短暂异常。此条件可确保应急照明、警报器或紧急手机通知仅在确实存在烟雾时触发。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择您要检查的内容。在 **按目标**（见[目标](#targets)）下，选择烟雾传感器所在的区域（例如厨房或车库）。您还可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择**检测到烟雾**。
6. 在**条件通过，如果**（见[行为](#behavior-with-multiple-targets)）下，选择**任意**或**全部**，以控制当目标为多个传感器时该检查的行为。
7. 选择**保存**。

### 界面中的选项

{% options_ui %}
条件通过，如果:
  description: 当目标为多个传感器时，控制结果如何合并。选择**任意**表示只要至少一个目标传感器检测到烟雾就通过；选择**全部**表示仅当所有目标传感器都检测到烟雾时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，通过 `air_quality.is_smoke_detected` 引用此条件。基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_smoke_detected
  target:
    entity_id: binary_sensor.kitchen_smoke
{% endexample %}

当厨房烟雾传感器当前检测到烟雾时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个传感器时，控制结果如何合并。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="smoke detector" example="binary_sensor.hallway_smoke" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查是否不再检测到烟雾，请使用[烟雾已清除](/home-assistant/conditions/air_quality.is_smoke_cleared/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：检测到烟雾时每 5 分钟发送提醒

在烟雾事件期间，单条通知很容易被错过。此自动化每 5 分钟触发一次，并检查厨房烟雾传感器是否仍在检测到烟雾。只要烟雾仍然存在，您就会持续收到提醒，从而随时了解最新情况。

- **触发器**：时间模式：每 5 分钟
- **条件**：检测到烟雾
  - **目标**：厨房烟雾传感器
  - **条件通过，如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备 (`notify.my_device`)

{% details "YAML example for repeating smoke reminders" %}

{% example %}
automation: |
  alias: "Repeating smoke reminder"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: air_quality.is_smoke_detected
      target:
        entity_id: binary_sensor.kitchen_smoke
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Smoke still detected"
        message: >
          The kitchen smoke sensor is still
          detecting smoke. Check the house.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
