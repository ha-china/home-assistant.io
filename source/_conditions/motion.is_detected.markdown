---
title: "检测到移动"
condition: motion.is_detected
domain: motion
description: "测试一个或多个移动传感器是否正在检测到移动。"
related_conditions:
  - motion.is_not_detected
---

当检测到一个或多个移动传感器正在检测到移动时，**检测到移动**条件通过。在自动化中使用它来开启或关闭设备、运行安全检查，或在检测到移动时发送警报。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**检测到移动**。
5. 在**目标**下（参见[目标](#targets)），选择一个或多个移动实体、移动设备、一个区域、一个楼层或一个标签。
6. 如果你选择了多个目标，在**条件通过条件**下，选择**任意**或**全部**。
7. 在**至少持续**下，你可以设置一个或多个传感器必须持续检测到移动多长时间后条件才通过。保持为零，则传感器一开始检测到移动条件即通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个移动传感器时，控制结果的组合方式。选择**任意**表示只要至少一个目标传感器正在检测到移动即通过，或选择**全部**表示只有所有传感器都在检测到移动时才通过。
For at least:
  description: 一个或多个传感器必须持续检测到移动多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `motion.is_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: motion.is_detected
  target:
    entity_id: binary_sensor.entrance_motion
  options:
    for: "00:05:00"
{% endexample %}

当实体 `binary_sensor.entrance_motion` 持续检测到移动 5 分钟时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个移动传感器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    一个或多个移动传感器必须持续检测到移动多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motion sensor" example="binary_sensor.hallway_motion" %}

{% include conditions/behavior.md %}

## 了解更多

- 在自动化中使用**至少持续**选项时，请注意如果在该时间段内移动检测出现中断，自动化将不会运行。
- 例如，在大房间中，移动传感器可能无法检测到安静地坐在那里的人。如果你想确保检测到有人在场，请在一个区域中使用多个移动传感器，或将传感器与在场检测结合使用。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当你在书桌前时将办公室风扇设置为中速

当天气变热时，如果有人在办公室书桌前工作，此自动化会将办公室风扇设置为中速预设模式。

- **触发器**：温度超过阈值（25 ºC）
  - **目标**：办公室（按区域）
- **条件**：检测到移动
  - **目标**：办公室移动传感器
- **动作**：设置风扇预设模式（中速）
  - **目标**：办公室风扇

{% details "YAML example for setting office fan to medium when warm and if desk is occupied" %}

{% example %}
automation: |
  alias: "Set the office fan to medium on warm days if motion is detected"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        area_id: office
      threshold:
        type: above
        value:
          active_choice: number
          number: 25
          unit_of_measurement: °C
  conditions:
    - condition: motion.is_detected
      target:
        entity_id: binary_sensor.movement_office
  actions:
    - action: fan.set_preset_mode
      target:
        entity_id: fan.office_fan
      data:
        preset_mode: medium
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
