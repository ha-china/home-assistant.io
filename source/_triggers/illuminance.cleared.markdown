---
title: "光照解除"
trigger: illuminance.cleared
domain: illuminance
description: "当一个或多个光照传感器停止检测到光照时触发。"
related_triggers:
  - illuminance.detected
  - illuminance.changed
  - illuminance.crossed_threshold
---

**光照解除**触发器在一个或多个光照传感器停止检测到光照时触发。

可以用它在区域变暗时自动执行动作，例如黄昏时室外传感器报告不再有日光时打开走廊灯，或者在房间传感器停止检测到光照时发送通知。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Light level cleared**。
5. 选择 **Add target**（参见[目标](#targets)），然后选择要监视的光照传感器。你也可以选择区域、楼层、设备或标签。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制多个传感器作为目标时触发器的行为。
7. 在 **For at least** 下，可以设置传感器必须保持黑暗多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个光照传感器作为目标时，控制触发器何时触发：

    - **Each**（默认）：任何目标传感器停止检测到光照时都会触发。
    - **First**：仅在第一个传感器停止检测到光照时触发。
    - **All**：仅在所有目标传感器都停止检测到光照后触发。
  required: false
For at least:
  description: 传感器必须保持黑暗多长时间后触发器才触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `illuminance.cleared`。基本示例如下：

{% example %}
trigger: |
  trigger: illuminance.cleared
  target:
    entity_id: binary_sensor.outdoor_light_sensor
  options:
    for:
      minutes: 2
{% endexample %}

这会在室外光照传感器停止检测到光照 2 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个光照传感器作为目标时，控制触发器何时触发：

    - `each`：任何目标传感器停止检测到光照时都会触发。
    - `first`：仅在第一个传感器停止检测到光照时触发。
    - `all`：仅在所有目标传感器都停止检测到光照后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须保持黑暗多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="light sensor" example="binary_sensor.garden_light" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用带有光照设备类别的二进制传感器。
- 传感器判定"光照解除"的阈值是在设备本身上设置的。
- 对于数值型照度读数（单位为勒克斯），请改用 [Illuminance changed](/home-assistant/triggers/illuminance.changed/) 或 [Illuminance crossed threshold](/home-assistant/triggers/illuminance.crossed_threshold/)。
- 添加一个较短的 **For at least** 延迟，以避免室外传感器被云层短暂遮挡时触发。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：黄昏时打开走廊灯

当室外光照传感器报告不再有日光至少 5 分钟时，打开走廊灯。

- **触发器**：Light level cleared
  - **目标**：室外光照传感器
  - **For at least**：00:05:00
- **动作**：打开灯
  - **目标**：light.hallway

{% details "YAML example for turning hallway lights on at dusk" %}

{% example %}
automation: |
  alias: "Turn on hallway lights at dusk"
  triggers:
    - trigger: illuminance.cleared
      target:
        entity_id: binary_sensor.outdoor_light_sensor
      options:
        for: "00:05:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
