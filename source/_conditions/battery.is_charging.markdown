---
title: "电池正在充电"
condition: battery.is_charging
domain: battery
description: "测试一个或多个电池供电设备是否正在充电。"
related_conditions:
  - battery.is_not_charging
  - battery.is_level
  - battery.is_low
---

当电池供电设备正在充电时，**电池正在充电**条件通过。设备连接到电源（例如充电器、扩展坞或 USB 线缆）时即视为正在充电。使用**电池正在充电**可让自动化仅在设备接通电源时运行，例如将嘈杂的操作推迟到手机放上充电器后再执行，或在开始另一项例行操作前确认扫地机器人已对接并正在补电。

要直观了解所有电池状态，请打开 {% my maintenance title="**Maintenance** dashboard" %}。

{% include conditions/ui_header.md %}

要在自动化中使用**电池正在充电**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择设备所在的区域（例如卧室或办公室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**电池正在充电**。
6. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制以多个设备为目标时检查的行为方式。
7. 在**至少持续**下，设置设备在条件通过前必须持续充电多长时间。将其保留为零即可立即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
条件通过如果:
  description: 当以多个设备为目标时，控制结果的合并方式。选择 **任意** 可在至少一个目标设备正在充电时通过，或选择 **全部** 仅在每个目标设备都在充电时通过。默认是 **任意**。
至少持续:
  description: 设备在条件通过前必须持续充电多长时间。默认是 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**电池正在充电**称为 `battery.is_charging`。一个基本示例如下：

{% example %}
condition: |
  condition: battery.is_charging
  target:
    entity_id: binary_sensor.phone_battery_charging
{% endexample %}

当 `binary_sensor.phone_battery_charging` 正在充电时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个设备为目标时，控制结果的合并方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    设备在条件通过前必须持续充电多长时间。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="battery charging sensor" example="binary_sensor.phone_charging" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有电池充电设备类别的二元传感器（binary sensor）。
{% include conditions/unavailable_targets.md entities="devices" %}
- 要检查相反状态，请使用[电池未在充电](/home-assistant/conditions/battery.is_not_charging/)。
- 要改为检查电池百分比，请使用[电池电量](/home-assistant/conditions/battery.is_level/)。
- 要概览电池 {% term entities %} 的状态，请打开[**维护**仪表盘](/home-assistant/dashboards/dashboards/#dashboards-only-shown-in-the-dashboard-list-by-default)。此仪表盘可让你快速查看哪些电池需要更换。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在笔记本电脑接通电源时运行备份

此自动化会启动夜间备份，但仅在确认笔记本电脑正在充电时才会启动。这样，当你不在电源附近时，备份就绝不会耗尽电池。

- **触发器**：时间：每天 02:00
- **条件**：电池正在充电
  - **目标**：笔记本电脑电池
- **动作**：启动备份脚本

{% details "YAML example for a charge-aware nightly backup" %}

{% example %}
automation: |
  alias: "Nightly backup when laptop is charging"
  triggers:
    - trigger: time
      at: "02:00:00"
  conditions:
    - condition: battery.is_charging
      target:
        entity_id: binary_sensor.laptop_battery_charging
  actions:
    - action: script.run_nightly_backup
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
