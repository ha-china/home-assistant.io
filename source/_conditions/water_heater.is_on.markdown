---
title: "热水器已开启"
condition: water_heater.is_on
domain: water_heater
description: "测试一个或多个热水器是否已开启。"
related_conditions:
  - water_heater.is_off
  - water_heater.is_operation_mode
---

当热水器（water heater）{% term entity %} 当前处于开启状态时，**热水器已开启**条件通过。使用它来控制自动化，使其仅在特定热水器或所有目标热水器已经在加热或准备加热时运行。

当您以多个热水器为目标时，条件的**条件通过条件**选项控制检查结果的组合方式。您可以要求任意一个目标热水器处于开启状态，也可以要求所有热水器都处于开启状态。

{% include conditions/ui_header.md %}

要在自动化中使用**热水器已开启**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的条件中，选择**热水器已开启**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
7. 在**至少持续**下，输入条件通过前热水器必须保持开启的时长。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个热水器为目标时，控制结果的组合方式。选择**任意**表示只要至少一个目标热水器处于开启状态即通过，或选择**全部**表示仅当所有目标热水器都处于开启状态时才通过。默认为**任意**。
For at least:
  description: 条件通过前热水器必须保持开启的时长。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**热水器已开启**表示为 `water_heater.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: water_heater.is_on
  target:
    entity_id: water_heater.utility_room
{% endexample %}

当 `water_heater.utility_room` 当前处于开启状态时，此条件通过。

要要求所有目标热水器保持开启 5 分钟：

{% example %}
condition: |
  condition: water_heater.is_on
  target:
    label_id: basement_water_heaters
  options:
    behavior: all
    for: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个热水器为目标时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前热水器必须保持开启的时长。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 背景知识

- 此条件检查热水器是否处于开启状态，无论它使用哪种运行模式。
{% include conditions/unavailable_targets.md entities="water heaters" %}
- 要在热水器开启时做出反应，而不是检查其当前状态，请使用[热水器已开启](/home-assistant/triggers/water_heater.turned_on/)触发器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当热水器开启时提高目标温度

当夜间优惠电价开始时，提高目标温度，但仅当热水器已经开启时才执行。

- **触发器**：状态改变：电价变为低谷
- **条件**：热水器已开启
  - **目标**：设备间热水器
- **动作**：设置热水器目标温度

{% details "仅在开启时设置温度的 YAML 示例" %}

{% example %}
automation: |
  alias: "Store more hot water during low-rate periods"
  triggers:
    - trigger: state
      entity_id: sensor.utility_rate
      to: "low"
  conditions:
    - condition: water_heater.is_on
      target:
        entity_id: water_heater.utility_room
  actions:
    - action: water_heater.set_temperature
      target:
        entity_id: water_heater.utility_room
      data:
        temperature: 55
{% endexample %}

{% enddetails %}

### 自动化：当所有地下室热水器重新开启时发送通知

每 30 分钟检查一次，所有目标地下室热水器是否已保持开启 5 分钟。如果是，则发送通知。

- **触发器**：时间模式：每 30 分钟
- **条件**：热水器已开启
  - **目标**：地下室热水器
  - **条件通过条件**：全部
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "全部开启检查的 YAML 示例" %}

{% example %}
automation: |
  alias: "Check that basement water heaters are running"
  triggers:
    - trigger: time_pattern
      minutes: "/30"
  conditions:
    - condition: water_heater.is_on
      target:
        label_id: basement_water_heaters
      options:
        behavior: all
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All basement water heaters have stayed on for 5 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
