---
title: "检测到振动"
condition: vibration.is_detected
domain: vibration
description: "测试一个或多个振动传感器是否正在检测到振动。"
related_conditions:
  - vibration.is_not_detected
---

当有一个或多个振动传感器正在检测到振动时，**检测到振动**条件通过。在自动化中使用它，以便仅在物体正在晃动或运行时执行操作，例如在家电仍在工作时推迟安静时段的例行任务，或者在机器本不该运行时却在运行时发送警报。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**检测到振动**。
5. 在**目标**下（参见[目标](#targets)），选择一个或多个振动实体、设备、一个区域、一个楼层或一个标签。
6. 如果选择了多个目标，在**条件通过条件**下，选择**任意**或**全部**。
7. 在**至少持续**下，可以设置一个或多个传感器必须持续检测到振动多长时间后条件才通过。保持为零，则传感器一开始检测到振动条件即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个振动传感器时，控制结果的组合方式。选择**任意**表示只要至少一个目标传感器检测到振动即通过，或选择**全部**表示只有所有传感器都检测到振动才通过。
For at least:
  description: 一个或多个传感器必须持续检测到振动多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `vibration.is_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: vibration.is_detected
  target:
    entity_id: binary_sensor.dishwasher_vibration
  options:
    for: "00:05:00"
{% endexample %}

当实体 `binary_sensor.dishwasher_vibration` 持续检测到振动达 5 分钟时，此条件通过。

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
    一个或多个振动传感器必须持续检测到振动多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="vibration sensor" example="binary_sensor.washing_machine_vibration" %}

{% include conditions/behavior.md %}

## 了解更多

- 使用**至少持续**选项时，如果传感器在该期间内停止检测到振动，计时器将重置。这有助于在执行操作前确认机器确实在运行。
- 振动传感器报告的是移动，而不是引起移动的原因。在繁忙的位置，附近活动产生的短暂振动可能使条件通过，因此请根据实际情况选择传感器的放置位置和**至少持续**的值。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：睡前提醒洗碗机仍在运行

在睡前，如果洗碗机的振动传感器显示它仍在运行，此自动化会发送提醒，以便您决定是继续等待还是不管它。

- **触发器**：时间（22:30:00）
- **条件**：检测到振动
  - **目标**：洗碗机振动传感器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a dishwasher-still-running reminder" %}

{% example %}
automation: |
  alias: "Remind if the dishwasher is still running at bedtime"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: vibration.is_detected
      target:
        entity_id: binary_sensor.dishwasher_vibration
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The dishwasher is still running.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
