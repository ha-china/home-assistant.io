---
title: "电池电量不低"
condition: battery.is_not_low
domain: battery
description: "测试一个或多个电池是否未报告电量过低。"
related_conditions:
  - battery.is_low
  - battery.is_level
  - battery.is_charging
---

当电池供电设备未报告电池电量过低时，**电池电量不低**条件通过。许多设备（例如门传感器、烟雾探测器和遥控器）会提供一个专用的低电量指示器，一旦电量低于制造商设定的阈值，该指示器就会打开。在运行自动化之前，可以使用**电池电量不低**确认设备仍有足够的电量，例如仅当所有传感器状态良好时才启动按计划进行的测试。

要查看所有电池状态的可视化概览，请打开 {% my maintenance title="**维护**仪表盘" %}。

{% include conditions/ui_header.md %}

要在自动化中使用**电池电量不低**：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择电池供电设备所在的区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。
5. 在该目标显示的条件中，选择**电池电量不低**。
6. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当目标包含多个设备时该检查的行为方式。
7. 在**至少持续**下，设置设备必须持续报告正常电池状态多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标包含多个设备时，控制结果的合并方式。选择**任意**，只要至少一个目标设备未报告电池电量过低即通过；选择**全部**，仅当所有目标设备都未报告电池电量过低时才通过。默认值为**任意**。
For at least:
  description: 设备必须持续报告正常电池状态多长时间后条件才通过。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**电池电量不低**称为 `battery.is_not_low`。基本示例如下：

{% example %}
condition: |
  condition: battery.is_not_low
  target:
    entity_id: binary_sensor.front_door_sensor_battery_low
{% endexample %}

当前门传感器未报告电池电量过低时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标包含多个设备时，控制结果的合并方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    设备必须持续报告正常电池状态多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="low battery sensor" example="binary_sensor.phone_battery_low" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是设备类别为 `battery` 的二进制传感器。
- 设备必须提供低电量指示器。
- 低电量二进制传感器通常是与电池百分比传感器分开的实体，并且仅报告 `on`（电量低）或 `off`（正常）。
- 如果你的设备仅报告电池百分比，请改用[电池电量水平](/home-assistant/conditions/battery.is_level/)并设置百分比阈值。
{% include conditions/unavailable_targets.md entities="devices" %}
- 要检查相反状态，请使用[电池电量低](/home-assistant/conditions/battery.is_low/)。
- 要概览电池{% term entities %}的状态，请打开[**维护**仪表盘](/home-assistant/dashboards/dashboards/#dashboards-only-shown-in-the-dashboard-list-by-default)。此仪表盘可让你快速查看哪些电池需要更换。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当所有电池状态正常时运行烟雾探测器测试

此自动化每月运行一次烟雾探测器测试，但仅当所有探测器都报告电池状态正常时才运行。如果任一探测器电量过低，则跳过测试，以便你先更换电池。

- **触发器**：时间：每月第一天 10:00
- **条件**：电池电量不低
  - **目标**：烟雾探测器电池
  - **条件通过如果**：全部
- **动作**：运行烟雾探测器测试脚本

{% details "感知电池状态的每月测试的 YAML 示例" %}

{% example %}
automation: |
  alias: "Monthly smoke detector test when batteries are healthy"
  triggers:
    - trigger: time
      at: "10:00:00"
  conditions:
    - condition: template
      value_template: "{{ now().day == 1 }}"
    - condition: battery.is_not_low
      target:
        label_id: smoke_detectors
      options:
        behavior: all
  actions:
    - action: script.test_smoke_detectors
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
