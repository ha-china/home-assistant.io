---
title: "未检测到振动"
condition: vibration.is_not_detected
domain: vibration
description: "测试一个或多个振动传感器是否未检测到振动。"
related_conditions:
  - vibration.is_detected
---

当**未检测到振动**条件在一个或多个振动传感器未检测到振动时通过。在自动化中使用它，以便仅在物体保持静止时执行操作，例如在电器完成后运行例程，或在关闭机器电源前确认其处于空闲状态。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**未检测到振动**。
5. 在**目标**下（参见[目标](#targets)），选择一个或多个振动实体、设备、一个区域、一个楼层或一个标签。
6. 如果选择了多个目标，在**条件通过条件**下，选择**任意**或**全部**。
7. 在**至少持续**下，可以设置一个或多个传感器必须保持未检测到振动多长时间后条件才通过。保持为零，则传感器一停止检测到振动条件即通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个振动传感器时，控制结果的组合方式。选择**任意**表示至少有一个目标传感器未检测到振动即通过，或选择**全部**表示只有所有传感器都未检测到振动才通过。
For at least:
  description: 一个或多个传感器必须保持未检测到振动多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `vibration.is_not_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: vibration.is_not_detected
  target:
    entity_id: binary_sensor.washing_machine_vibration
  options:
    for: "00:15:00"
{% endexample %}

当传感器 `binary_sensor.washing_machine_vibration` 在 15 分钟内未检测到振动时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个振动传感器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    一个或多个振动传感器必须保持未检测到振动多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="vibration sensor" example="binary_sensor.washing_machine_vibration" %}

{% include conditions/behavior.md %}

## 了解更多

- 使用**至少持续**选项时，如果任何目标传感器在该期间检测到振动，计时器将重置。这有助于确认机器确实已完成，而不是短暂暂停。
- 振动传感器只报告移动。如果机器在其运行周期中有一段时间完全静止，条件可能会在周期实际完成之前通过。选择**至少持续**的值时请考虑这一点。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：洗衣机完成后关闭其插头

在晚上设定的时间，如果洗衣机的振动传感器已静止 15 分钟，此自动化将关闭其智能插头以节省待机功耗。

- **触发器**：时间（23:00:00）
- **条件**：未检测到振动
  - **目标**：洗衣机振动传感器
  - **至少持续**：00:15:00
- **动作**：关闭开关
  - **目标**：洗衣机插头

{% details "YAML example for turning off the washing machine plug when idle" %}

{% example %}
automation: |
  alias: "Turn off the washing machine plug when idle"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: vibration.is_not_detected
      target:
        entity_id: binary_sensor.washing_machine_vibration
      options:
        for: "00:15:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.washing_machine_plug
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
