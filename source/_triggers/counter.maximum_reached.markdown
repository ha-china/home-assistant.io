---
title: "计数器达到最大值"
trigger: counter.maximum_reached
domain: counter
description: "当一个或多个计数器达到其最大值时触发。"
related_triggers:
  - counter.incremented
  - counter.minimum_reached
  - counter.reset
---

当计数器{% term helper %}达到其配置的最大值时，**计数器达到最大值**触发器会被触发。
当你希望 Home Assistant 在运行中的计数达到上限时做出反应，例如发送提醒、停止重复任务，或为下一个周期重置用户创建的计数器时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要监控的计数器辅助元素（helper）。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择**计数器达到最大值**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置计数器必须在其最大值保持多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计数器时，控制触发器是为**每个**计数器触发、仅为**第一个**计数器触发，还是在**所有**目标计数器都达到最大值后触发。默认为**每个**。
  required: false
For at least:
  description: 计数器必须在其最大值保持多长时间后触发器才会触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `counter.maximum_reached`。一个基本示例如下：

{% example %}
trigger: |
  trigger: counter.maximum_reached
  target:
    entity_id: counter.chore_reminders
{% endexample %}

当 `counter.chore_reminders` 达到其最大值时，此触发器会被触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计数器时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 计数器必须在其最大值保持多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 当计数器达到其配置的最大值时，触发器会被触发。
- 如果在**至少持续**时间结束之前计数器降到最大值以下，计时器将重置。
- 处于 `unknown` 或 `unavailable` 状态的计数器在重新拥有有效值之前不会满足触发条件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当洗衣计数器达到上限时发送提醒

如果你创建了一个计数器辅助元素来跟踪错过的洗衣次数，可以在它达到上限时立即发送提醒。

- **触发器**：计数器达到最大值
  - **目标**：洗衣提醒计数器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a laundry reminder counter" %}

{% example %}
automation: |
  alias: "Notify when the laundry reminder counter reaches its maximum"
  triggers:
    - trigger: counter.maximum_reached
      target:
        entity_id: counter.laundry_reminders
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry reminder counter reached its maximum."
{% endexample %}

{% enddetails %}

### 自动化：访客计数器保持满额一段时间后重置

如果你使用计数器辅助元素来跟踪数量有限的访客停车位，可以在它保持最大值一段时间后将其重置。

- **触发器**：计数器达到最大值
  - **目标**：访客停车计数器
  - **至少持续**：00:30:00
- **动作**：重置计数器

{% details "YAML example for resetting a counter after it stays full" %}

{% example %}
automation: |
  alias: "Reset the visitor parking counter after it stays full"
  triggers:
    - trigger: counter.maximum_reached
      target:
        entity_id: counter.visitor_parking
      options:
        for: "00:30:00"
  actions:
    - action: counter.reset
      target:
        entity_id: counter.visitor_parking
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
