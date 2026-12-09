---
title: "检测到光照"
trigger: illuminance.detected
domain: illuminance
description: "当一个或多个光照传感器开始检测到光照时触发。"
related_triggers:
  - illuminance.cleared
  - illuminance.changed
  - illuminance.crossed_threshold
---

**检测到光照**（Light level detected）触发器在一个或多个光照传感器开始检测到光照时触发。

您可以用它在黑暗区域变亮时自动执行动作，例如在储藏室的灯被意外忘关时发送通知，或者在黎明时室外传感器首次检测到日光时关闭夜灯。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Light level detected**。
5. 选择 **Add target**（参见[目标](#targets)），然后选择您要监控的光照传感器。您也可以选择区域、楼层、设备或标签。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制目标为多个传感器时触发器的行为。
7. 在 **For at least** 下，您可以设置传感器必须持续检测到光照多长时间后触发器才会触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个光照传感器时，控制触发器何时触发：

    - **Each**（默认）：任何目标传感器开始检测到光照时都会触发。
    - **First**：仅在第一个传感器开始检测到光照时触发。
    - **All**：仅在所有目标传感器都开始检测到光照后触发。
  required: false
For at least:
  description: 传感器必须持续检测到光照多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `illuminance.detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: illuminance.detected
  target:
    entity_id: binary_sensor.closet_light_sensor
  options:
    for:
      minutes: 5
{% endexample %}

这会在储藏室光照传感器开始检测到光照 5 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个光照传感器时，控制触发器何时触发：

    - `each`：任何目标传感器开始检测到光照时都会触发。
    - `first`：仅在第一个传感器开始检测到光照时触发。
    - `all`：仅在所有目标传感器都开始检测到光照后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须持续检测到光照多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="light sensor" example="binary_sensor.garden_light" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用带有光照设备类别的二进制传感器。
- 传感器判定"检测到光照"的阈值是在设备本身上设置的。
- 对于数值型照度读数（以勒克斯为单位），请改用 [Illuminance changed](/home-assistant/triggers/illuminance.changed/) 或 [Illuminance crossed threshold](/home-assistant/triggers/illuminance.crossed_threshold/)。
- 将 **For at least** 与较短的时长结合使用，以避免短暂的光线闪烁（例如车灯扫过窗户）造成误触发。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：储藏室灯忘关时发送通知

当储藏室光照传感器检测到光照超过 10 分钟时，发送通知，以免忘关的灯不被察觉。

- **触发器**：Light level detected
  - **目标**：储藏室光照传感器
  - **For at least**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a closet light reminder" %}

{% example %}
automation: |
  alias: "Notify if closet light is left on"
  triggers:
    - trigger: illuminance.detected
      target:
        entity_id: binary_sensor.closet_light_sensor
      options:
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The closet light has been on for over 10 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
