---
title: "车库门已关闭"
condition: garage_door.is_closed
domain: garage_door
description: "测试一扇或多扇车库门是否已关闭。"
related_conditions:
  - garage_door.is_open
---

当一扇或多扇目标车库门当前已关闭时，**车库门已关闭**条件通过。当自动化只有在车库门关闭后才应继续时，可使用此条件。

此条件适用于依赖车库门关闭的安全检查和例行流程，例如仅在开口封闭后才布防警报或开启温控。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **车库门已关闭**。
5. 选择要检查的对象。在 **按目标** 下（参见 [目标](#targets)），选择车库门所在的区域，例如车库或车道。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见 [多目标时的行为](#behavior-with-multiple-targets)），选择 **任一** 或 **全部**。
7. 在 **至少持续** 下，输入条件通过前车库门必须保持关闭的时长。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多扇车库门为目标时，控制结果的组合方式。选择 **任一**，则至少一扇目标车库门关闭时通过；选择 **全部**，则仅当所有目标车库门都关闭时才通过。
For at least:
  description: 条件通过前车库门必须保持关闭的时长。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件引用为 `garage_door.is_closed`。基本示例如下：

{% example %}
condition: |
  condition: garage_door.is_closed
  target:
    entity_id: cover.garage_door
{% endexample %}

当 `cover.garage_door` 当前已关闭时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多扇车库门为目标时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前车库门必须保持关闭的时长。有关所有可接受格式的列表，请参阅 [自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="garage door sensor or motorized garage door" example="cover.garage_door" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有车库门设备类别的车库门门磁传感器，或具有车库设备类别的车库门窗帘（cover）。
{% include conditions/unavailable_targets.md entities="garage doors" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当车库门已关闭 10 分钟时才布防车库警报

如果你已单独创建了就寝 {% term helper %}，此自动化会等待该辅助元素开启，然后检查车库门是否已保持关闭 10 分钟，之后才布防警报。

- **触发器**：状态变化
  - **实体**：就寝模式辅助元素
  - **变为**：开启
- **条件**：车库门已关闭
  - **目标**：车库门
  - **至少持续**：00:10:00
- **动作**：布防警报（离家）

{% details "门保持关闭后布防车库警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm the garage alarm only when the garage door has been closed for 10 minutes"
  triggers:
    - trigger: state
      entity_id: input_boolean.bedtime_mode
      to: "on"
  conditions:
    - condition: garage_door.is_closed
      target:
        entity_id: cover.garage_door
      options:
        for: "00:10:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.garage_alarm
{% endexample %}

{% enddetails %}

### 自动化：仅当车库门已关闭 5 分钟时才启动车库风扇

如果你使用风扇来清除车库中的热量或废气，此自动化会等待车库门关闭 5 分钟后再启动风扇。

- **触发器**：时间
- **条件**：车库门已关闭
  - **目标**：车库门
  - **至少持续**：00:05:00
- **动作**：开启开关

{% details "门关闭后启动车库风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the garage fan after the garage door has been closed for 5 minutes"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: garage_door.is_closed
      target:
        entity_id: binary_sensor.garage_door_contact
      options:
        for: "00:05:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.garage_fan
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
