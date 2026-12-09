---
title: "热水器运行模式"
condition: water_heater.is_operation_mode
domain: water_heater
description: "测试一个或多个热水器是否被设置为特定运行模式。"
related_conditions:
  - water_heater.is_on
  - water_heater.is_off
  - water_heater.is_target_temperature
---

当热水器（water heater）{% term entity %} 被设置为你选择的某个运行模式时，**热水器运行模式**条件通过。当你希望自动化仅在水热水器处于特定模式（如 **Eco** 或 **Performance**）时运行，可以使用它。

当你针对多个热水器时，条件的 **Condition passes if** 选项控制检查结果的组合方式。你可以要求任意一个目标热水器匹配所选模式，也可以要求所有热水器都匹配。

{% include conditions/ui_header.md %}

要在自动化中使用 **热水器运行模式**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择要检查的内容。在 **By target** 下（参见 [Targets](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 在该目标显示的条件中，选择 **热水器运行模式**。
6. 在 **Operation mode** 下，选择一个或多个要检查的模式。仅显示目标热水器支持的模式。
7. 在 **Condition passes if** 下（参见 [Behavior](#behavior-with-multiple-targets)），选择 **Any** 或 **All**。
8. 在 **For at least** 下，输入热水器必须保持所选模式多长时间条件才通过。
9. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Operation mode:
  description: 要检查的运行模式。仅显示目标热水器支持的模式。
Condition passes if:
  description: 当针对多个热水器时，控制结果的组合方式。选择 **Any** 表示至少有一个目标热水器匹配所选模式即通过，选择 **All** 表示只有所有目标热水器都匹配才通过。默认为 **Any**。
For at least:
  description: 热水器必须保持所选模式多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**热水器运行模式** 表示为 `water_heater.is_operation_mode`。基本示例如下：

{% example %}
condition: |
  condition: water_heater.is_operation_mode
  target:
    entity_id: water_heater.utility_room
  options:
    operation_mode: eco
{% endexample %}

当 `water_heater.utility_room` 当前处于 `eco` 模式时通过。

要检查多个模式：

{% example %}
condition: |
  condition: water_heater.is_operation_mode
  target:
    entity_id: water_heater.utility_room
  options:
    operation_mode:
      - eco
      - heat_pump
{% endexample %}

### YAML 中的选项

{% options_yaml %}
operation_mode:
  description: >
    要检查的运行模式。接受单个模式字符串或模式字符串列表。仅目标热水器支持的模式有效。
  required: true
  type: [string, list]
behavior:
  description: >
    当针对多个热水器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    热水器必须保持所选模式多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 良好须知

- 可用的运行模式取决于设备。Home Assistant 仅显示目标热水器支持的模式。
- `unavailable` 和 `unknown` 不作为可选模式提供。
{% include conditions/unavailable_targets.md entities="water heaters" %}
- 若要在模式变化时做出反应而不是检查当前模式，请使用 [热水器运行模式已更改](/home-assistant/triggers/water_heater.operation_mode_changed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在 Performance 模式下运行循环

当厨房运动传感器检测到活动时，仅当杂物间热水器已处于 **Performance** 模式时才运行热水循环泵。

- **触发器**：状态已更改：厨房运动变为 on
- **条件**：热水器运行模式
  - **目标**：杂物间热水器
  - **运行模式**：Performance
- **动作**：打开开关

{% details "YAML example for recirculation in performance mode" %}

{% example %}
automation: |
  alias: "Run recirculation only in performance mode"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_motion
      to: "on"
  conditions:
    - condition: water_heater.is_operation_mode
      target:
        entity_id: water_heater.utility_room
      options:
        operation_mode: performance
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hot_water_recirculation
{% endexample %}

{% enddetails %}

### 自动化：当所有目标热水器保持 Eco 模式时发送提醒

每天晚上，检查所有目标热水器是否已保持 **Eco** 模式 5 分钟。如果是，则发送确认消息。

- **触发器**：时间：21:00:00
- **条件**：热水器运行模式
  - **目标**：带有 energy 标签的热水器
  - **运行模式**：Eco
  - **Condition passes if**：All
  - **For at least**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for an Eco mode check" %}

{% example %}
automation: |
  alias: "Confirm Eco mode each evening"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: water_heater.is_operation_mode
      target:
        label_id: energy_water_heaters
      options:
        operation_mode: eco
        behavior: all
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All targeted water heaters have stayed in Eco mode for 5 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
