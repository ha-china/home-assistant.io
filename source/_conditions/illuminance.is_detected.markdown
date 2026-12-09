---
title: "检测到光照水平"
condition: illuminance.is_detected
domain: illuminance
description: "测试一个或多个光照传感器是否检测到光照。"
related_conditions:
  - illuminance.is_not_detected
  - illuminance.is_value
---

**检测到光照水平**条件在一个或多个光照二元传感器当前检测到光照时通过。可使用它来为自动化设置前提条件，例如仅在壁橱灯仍然亮着时运行某个例程，或仅在房间当前明亮时发送提醒。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **检测到光照水平**。
5. 在 **目标** 下（参见[目标](#targets)），选择一个或多个光照传感器、设备、区域、楼层或标签。
6. 如果你选择了多个目标，请在 **条件通过如果** 下选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，你可以设置传感器必须持续检测到光照多长时间后条件才通过。将其保留为零，使条件在检测到光照后立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个光照传感器为目标时，控制结果如何组合。选择 **任意** 表示只要至少一个目标传感器检测到光照即通过，选择 **全部** 表示仅当每个传感器都检测到光照时才通过。
For at least:
  description: 传感器必须持续检测到光照多长时间后条件才通过。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `illuminance.is_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: illuminance.is_detected
  target:
    entity_id: binary_sensor.closet_light_sensor
{% endexample %}

当壁橱灯光传感器当前检测到光照时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当以多个光照传感器为目标时，控制结果如何组合：

    - `any`（默认）：只要至少一个目标传感器检测到光照即通过。
    - `all`：仅当每个目标传感器都检测到光照时才通过。
  required: false
  type: string
  default: any
for:
  description: 传感器必须持续检测到光照多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="light sensor" example="binary_sensor.garden_light" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有光照设备类别的二元传感器。
- 传感器对"检测到光照"的判定阈值是在设备本身上设置的。
{% include conditions/unavailable_targets.md entities="sensors" %}
- 对于数值型照度读数（单位为勒克斯），请改用[照度](/home-assistant/conditions/illuminance.is_value/)。
- 要检查相反状态，请使用[未检测到光照水平](/home-assistant/conditions/illuminance.is_not_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在灯亮时发送壁橱提醒

当每天 23:00 的晚间检查运行时，仅当壁橱灯光传感器已持续检测到光照至少 10 分钟时才发送通知，这样短暂的探访不会触发提醒。

- **触发器**：时间：23:00
- **条件**：检测到光照水平
  - **目标**：壁橱灯光传感器
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "壁橱灯提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "提醒关闭壁橱灯"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: illuminance.is_detected
      target:
        entity_id: binary_sensor.closet_light_sensor
      options:
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "壁橱灯已亮超过 10 分钟。"
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
