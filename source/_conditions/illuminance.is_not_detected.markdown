---
title: "未检测到光照"
condition: illuminance.is_not_detected
domain: illuminance
description: "测试一个或多个光照传感器是否未检测到光照。"
related_conditions:
  - illuminance.is_detected
  - illuminance.is_value
---

当当前一个或多个光照二进制传感器处于黑暗状态时，**未检测到光照**条件通过。使用它可以在区域黑暗时控制自动化，例如仅在卧室仍然黑暗时运行唤醒例程，或仅在室外传感器报告无日光时才打开走廊灯。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Light level is not detected**。
5. 在 **Targets** 下（参见[目标](#targets)），选择一个或多个光照传感器、设备、区域、楼层或标签。
6. 如果选择了多个目标，在 **Condition passes if** 下，选择 **Any** 或 **All**。
7. 在 **For at least** 下，你可以设置传感器必须保持黑暗多长时间条件才通过。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个光照传感器时，控制结果的组合方式。选择 **Any** 表示至少有一个目标传感器处于黑暗时通过，或选择 **All** 表示仅当所有传感器都处于黑暗时通过。
For at least:
  description: 传感器必须保持黑暗多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `illuminance.is_not_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: illuminance.is_not_detected
  target:
    entity_id: binary_sensor.outdoor_light_sensor
{% endexample %}

当室外光照传感器当前处于黑暗状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个光照传感器时，控制结果的组合方式：

    - `any`（默认）：至少有一个目标传感器处于黑暗时通过。
    - `all`：仅当所有目标传感器都处于黑暗时通过。
  required: false
  type: string
  default: any
for:
  description: 传感器必须保持黑暗多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="light sensor" example="binary_sensor.garden_light" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有光照设备类别的二进制传感器。
- 传感器关于"未检测到光照"的阈值是在设备本身上设置的。
{% include conditions/unavailable_targets.md entities="sensors" %}
- 对于数值照度读数（以勒克斯为单位），请改用 [Illuminance](/home-assistant/conditions/illuminance.is_value/)。
- 要检查相反的状态，请使用 [Light level is detected](/home-assistant/conditions/illuminance.is_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在检测到移动且环境黑暗时打开走廊灯

当走廊检测到移动时，仅当室外光照传感器已处于黑暗状态至少 5 分钟时才打开走廊灯。

- **触发器**：检测到移动（走廊传感器）
- **条件**：未检测到光照
  - **目标**：室外光照传感器
  - **For at least**：00:05:00
- **动作**：打开灯
  - **目标**：light.hallway

{% details "YAML example for motion-activated lights at night" %}

{% example %}
automation: |
  alias: "Turn on hallway light when dark and motion"
  triggers:
    - trigger: motion.detected
      target:
        entity_id: binary_sensor.hallway_motion
  conditions:
    - condition: illuminance.is_not_detected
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

{% include conditions/stuck.md %}

{% include conditions/related.md %}
