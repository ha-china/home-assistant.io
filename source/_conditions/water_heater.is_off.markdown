---
title: "热水器已关闭"
condition: water_heater.is_off
domain: water_heater
description: "测试一个或多个热水器是否处于关闭状态。"
related_conditions:
  - water_heater.is_on
  - water_heater.is_operation_mode
---

当热水器（water heater）{% term entity %} 当前处于关闭状态时，**热水器已关闭**条件通过。使用它可以确保自动化仅在某台特定热水器或所有目标热水器都未在加热时运行。

当您以多台热水器为目标时，条件的**条件通过条件**选项控制检查结果的组合方式。您可以要求任意一台目标热水器处于关闭状态，也可以要求所有热水器都处于关闭状态。

{% include conditions/ui_header.md %}

要在自动化中使用**热水器已关闭**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 在该目标显示的条件中，选择**热水器已关闭**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
7. 在**至少持续**下，输入热水器必须保持关闭多长时间条件才通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多台热水器为目标时，控制结果的组合方式。选择**任意**表示只要至少一台目标热水器处于关闭状态即通过，或选择**全部**表示只有所有目标热水器都处于关闭状态才通过。默认为**任意**。
For at least:
  description: 热水器必须保持关闭多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**热水器已关闭**表示为 `water_heater.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: water_heater.is_off
  target:
    entity_id: water_heater.utility_room
{% endexample %}

当 `water_heater.utility_room` 当前处于关闭状态时，此条件通过。

要要求每台目标热水器保持关闭 15 分钟：

{% example %}
condition: |
  condition: water_heater.is_off
  target:
    label_id: vacation_water_heaters
  options:
    behavior: all
    for: "00:15:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多台热水器为目标时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    热水器必须保持关闭多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:15:00` 表示等待 15 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="water heaters" %}
- 要检查向关闭状态的转变而非当前状态，请使用[热水器已关闭](/home-assistant/triggers/water_heater.turned_off/)触发器。
- 要要求热水器处于开启状态，请使用[热水器已开启](/home-assistant/conditions/water_heater.is_on/)条件。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当热水器关闭时切换到增强模式

当电价传感器报告低价时段时，将热水器切换到**Performance**模式，但仅当它当前处于关闭状态时。

- **触发器**：状态改变：电价变为低价
- **条件**：热水器已关闭
  - **目标**：设备间热水器
- **动作**：设置热水器运行模式

{% details "YAML example for setting boost mode only when off" %}

{% example %}
automation: |
  alias: "Use low-rate period for hot water recovery"
  triggers:
    - trigger: state
      entity_id: sensor.utility_rate
      to: "low"
  conditions:
    - condition: water_heater.is_off
      target:
        entity_id: water_heater.utility_room
  actions:
    - action: water_heater.set_operation_mode
      target:
        entity_id: water_heater.utility_room
      data:
        operation_mode: performance
{% endexample %}

{% enddetails %}

### 自动化：当所有度假热水器保持关闭时发送通知

每小时检查所有目标度假热水器是否已保持关闭 15 分钟。如果是，则发送提醒通知。

- **触发器**：时间模式：每小时
- **条件**：热水器已关闭
  - **目标**：度假热水器
  - **条件通过条件**：全部
  - **至少持续**：00:15:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for an off-state reminder" %}

{% example %}
automation: |
  alias: "Check that vacation water heaters remain off"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  conditions:
    - condition: water_heater.is_off
      target:
        label_id: vacation_water_heaters
      options:
        behavior: all
        for: "00:15:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All vacation water heaters have stayed off for 15 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
