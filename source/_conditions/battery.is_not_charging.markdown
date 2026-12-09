---
title: "电池未在充电"
condition: battery.is_not_charging
domain: battery
description: "检查一个或多个电池供电设备是否未在充电。"
related_conditions:
  - battery.is_charging
  - battery.is_level
  - battery.is_low
---

当电池供电设备未在主动充电时，**电池未在充电**条件通过。当设备被拔下、离开底座，或已充满电且充电器不再取电时，即为未在充电。使用**电池未在充电**可以让自动化仅在设备使用电池供电时运行，例如在手机被拔下时跳过繁重任务，或在确认扫地机器人已离开底座后再让它去清扫。

{% include conditions/ui_header.md %}

要在自动化中使用**电池未在充电**：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你想检查的内容。在**按目标**下（参见[目标](#targets)），选择设备所在的区域（例如你的卧室或办公室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**电池未在充电**。
6. 在**条件通过如果**下（参见[多目标时的行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当有多个设备作为目标时检查的行为方式。
7. 在**至少持续**下，设置设备必须连续未充电多长时间后条件才通过。保留为零则立即通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当有多个设备作为目标时，控制结果如何合并。选择**任意**表示至少一个目标设备未在充电时即通过；选择**全部**表示仅当所有目标设备都未在充电时才通过。默认值为**任意**。
For at least:
  description: 设备必须连续未充电多长时间后条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**电池未在充电**被称为 `battery.is_not_charging`。一个基本示例如下：

{% example %}
condition: |
  condition: battery.is_not_charging
  target:
    entity_id: binary_sensor.phone_battery_charging
{% endexample %}

当 `binary_sensor.phone_battery_charging` 未在充电时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当有多个设备作为目标时，控制结果如何合并。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    设备必须连续未充电多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="battery charging sensor" example="binary_sensor.phone_charging" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有电池充电设备类别的二值传感器。
{% include conditions/unavailable_targets.md entities="devices" %}
- 已充满电但充电器仍连接的设备可能会报告为未在充电，因为充电器已停止取电。如果你要确定设备已被拔下，请将此条件与[电池电量](/home-assistant/conditions/battery.is_level/)结合使用。
- 要检查相反的状态，请使用[电池正在充电](/home-assistant/conditions/battery.is_charging/)。
- 要查看电池{% term entities %}状态的概览，请打开 [**维护**仪表盘](/home-assistant/dashboards/dashboards/#dashboards-only-shown-in-the-dashboard-list-by-default)。此仪表盘可让你快速查看哪些电池需要更换。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：睡前提醒你给手机充电

如果你在准备睡觉时手机未在充电，发送一条温和的提醒，让它为第二天做好准备。

- **触发器**：时间：每天 23:00
- **条件**：电池未在充电
  - **目标**：手机电池
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "睡前充电提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind to charge phone at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: battery.is_not_charging
      target:
        entity_id: binary_sensor.phone_battery_charging
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your phone isn't charging. Don't forget to plug it in."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
