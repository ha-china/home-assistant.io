---
title: "计数器重置"
trigger: counter.reset
domain: counter
description: "当一个或多个计数器被重置时触发。"
related_triggers:
  - counter.incremented
  - counter.decremented
  - counter.maximum_reached
  - counter.minimum_reached
---

**计数器重置**触发器在计数器{% term helper %}恢复到其初始值时触发。
当你想重新启动一个例程、清除提醒，或在用户创建的计数器回到起点时做出反应，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择要监控的计数器辅助元素（helper）。你也可以选择一个区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **计数器重置**。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置计数器必须保持重置值多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计数器时，控制触发器是为**每个**计数器触发、仅为**第一个**计数器触发，还是在**所有**目标计数器都被重置后触发。默认为**每个**。
  required: false
For at least:
  description: 计数器必须保持重置值多长时间后触发器才触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `counter.reset`。一个基本示例如下：

{% example %}
trigger: |
  trigger: counter.reset
  target:
    entity_id: counter.guest_visits
{% endexample %}

当 `counter.guest_visits` 恢复到其初始值时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计数器时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 计数器必须保持重置值多长时间后触发器才触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 当计数器恢复到其初始值时触发；如果未配置初始值，则恢复到 `0` 时触发。
- 如果计数器在 **至少持续** 时间结束之前再次发生变化，计时器将重置。
- 处于 `unknown` 或 `unavailable` 状态的计数器在重新拥有有效值之前不会满足触发条件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当计数器回到起始值时关闭提醒灯

如果你使用计数器辅助元素来跟踪重复任务，可以在计数器回到起始值时立即关闭提醒灯。

- **触发器**：计数器重置
  - **目标**：提醒计数器
- **动作**：关闭灯

{% details "当计数器回到起始值时关闭灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the reminder light when the counter returns to its starting value"
  triggers:
    - trigger: counter.reset
      target:
        entity_id: counter.reminders_today
  actions:
    - action: light.turn_off
      target:
        entity_id: light.reminder
{% endexample %}

{% enddetails %}

### 自动化：当计数器回到起始值时发送消息

如果你使用计数器辅助元素来跟踪周期性任务，可以在计数器回到起始值时发送消息，以便你知道新一轮周期已经开始。

- **触发器**：计数器重置
  - **目标**：任务计数器
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "当计数器回到起始值时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a notification when the counter returns to its starting value"
  triggers:
    - trigger: counter.reset
      target:
        entity_id: counter.tasks_today
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The task counter returned to its starting value."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
