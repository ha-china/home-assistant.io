---
title: "计数器达到最小值"
trigger: counter.minimum_reached
domain: counter
description: "当一个或多个计数器达到其最小值时触发。"
related_triggers:
  - counter.decremented
  - counter.maximum_reached
  - counter.reset
---

当计数器{% term helper %}达到其配置的最小值时，**计数器达到最小值**触发器会被触发。
当你希望自动化在计数一路减到底时做出反应，可以使用它，例如停止某个例程、关闭某个设备，或发送一条消息告知用户创建的计数已达到下限。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要监控的计数器辅助元素（helper）。你也可以选择一个区域、楼层、设备或标签。
5. 在为该目标显示的触发器中，选择**计数器达到最小值**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置计数器必须在其最小值保持多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计数器时，控制触发器是为**每个**计数器触发、仅为**第一个**计数器触发，还是在**所有**目标计数器都达到其最小值后触发。默认为**每个**。
  required: false
For at least:
  description: 计数器必须在其最小值保持多长时间后触发器才会触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `counter.minimum_reached`。一个基本示例如下：

{% example %}
trigger: |
  trigger: counter.minimum_reached
  target:
    entity_id: counter.items_left
{% endexample %}

当 `counter.items_left` 达到其最小值时，此触发器会被触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计数器时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 计数器必须在其最小值保持多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 当计数器达到其配置的最小值时，触发器会被触发。
- 如果在**至少持续**时间结束之前计数器回升到最小值以上，计时器将重置。
- 处于 `unknown` 或 `unavailable` 状态的计数器在重新拥有有效值之前，不会满足触发条件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当任务计数器达到零时关闭提醒灯

如果你创建了一个计数器辅助元素来跟踪未完成的任务，可以在计数达到其最小值时关闭提醒灯。

- **触发器**：计数器达到最小值
  - **目标**：剩余任务计数器
- **动作**：关闭灯

{% details "关闭提醒灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the reminder light when the task counter reaches its minimum"
  triggers:
    - trigger: counter.minimum_reached
      target:
        entity_id: counter.tasks_left
  actions:
    - action: light.turn_off
      target:
        entity_id: light.reminder
{% endexample %}

{% enddetails %}

### 自动化：当库存计数器持续为空时发送消息

如果你使用计数器辅助元素来跟踪需要自行补充的物资，可以在其持续处于最小值一段时间后发送一条消息。

- **触发器**：计数器达到最小值
  - **目标**：物资计数器
  - **至少持续**：01:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "物资为空提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the supply counter stays at its minimum"
  triggers:
    - trigger: counter.minimum_reached
      target:
        entity_id: counter.supplies_left
      options:
        for: "01:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The supply counter has stayed at its minimum for an hour."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
