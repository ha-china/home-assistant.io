---
title: "电池电量低"
condition: battery.is_low
domain: battery
description: "测试一个或多个电池是否报告电量不足。"
related_conditions:
  - battery.is_not_low
  - battery.is_level
  - battery.is_charging
---

当电池供电设备报告其电池电量不足时，**电池电量低**条件通过。许多设备（例如门传感器、烟雾探测器和遥控器）都提供专用的低电量指示器，一旦电量降至制造商设定的阈值以下，该指示器就会开启。使用**电池电量低**可以仅在至少一个设备需要关注时运行自动化，例如在关键传感器电量不足时跳过布防例程。

如需直观查看所有电池状态，请打开 {% my maintenance title="**Maintenance** dashboard" %}。

{% include conditions/ui_header.md %}

要在自动化中使用**电池电量低**：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择你想要检查的内容。在**按目标**下（参见[目标](#targets)），选择电池供电设备所在的区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**电池电量低**。
6. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制在针对多个设备时该检查的行为方式。
7. 在**至少持续**下，设置设备必须报告低电量多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个设备时，控制结果的合并方式。选择**任意**表示只要至少一个目标设备报告电量不足即通过，选择**全部**表示仅当所有目标设备都报告电量不足时才通过。默认值为**任意**。
For at least:
  description: 设备必须持续报告电量不足多长时间后条件才通过。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**电池电量低**称为 `battery.is_low`。一个基本示例如下：

{% example %}
condition: |
  condition: battery.is_low
  target:
    entity_id: binary_sensor.front_door_sensor_battery_low
{% endexample %}

当前门传感器报告电量不足时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个设备时，控制结果的合并方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    设备必须持续报告电量不足多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="low battery sensor" example="binary_sensor.phone_battery_low" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有电池设备类别的二进制传感器。
- 设备必须提供低电量指示器。
- 低电量二进制传感器通常与电池百分比传感器是不同的实体，并且仅报告 `on`（低）或 `off`（正常）。
- 如果你的设备仅报告电池百分比，请改用带有百分比阈值的[电池电量](/home-assistant/conditions/battery.is_level/)。
{% include conditions/unavailable_targets.md entities="devices" %}
- 要检查相反的状态，请使用[电池电量不低](/home-assistant/conditions/battery.is_not_low/)。
- 如需概览你的电池 {% term entities %} 的状态，请打开[**维护**仪表盘](/home-assistant/dashboards/dashboards/#dashboards-only-shown-in-the-dashboard-list-by-default)。此仪表盘可让你快速查看哪些电池需要更换。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在使用低电量传感器布防警报前发出警告

当你让警报器布防时，此自动化会检查是否有任何门窗传感器报告电量不足。如果有，它会发送通知，以便你在布防前决定是否更换电池。

- **触发器**：状态变化：警报面板变为"布防中"
- **条件**：电池电量低
  - **目标**：门窗传感器电池
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a low-battery alarm warning" %}

{% example %}
automation: |
  alias: "Warn about low sensor batteries before arming"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home
      to: "arming"
  conditions:
    - condition: battery.is_low
      target:
        label_id: perimeter_sensors
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "One or more perimeter sensors have a low battery."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
