---
title: "计时器已启动"
trigger: timer.started
domain: timer
description: "当一个或多个计时器启动时触发。"
related_triggers:
  - timer.restarted
  - timer.finished
---

**Timer started**（计时器已启动）触发器在计时器从空闲状态开始运行时触发。当你希望在倒计时开始后立即执行某些操作时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监控的计时器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **Timer started**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，设置计时器必须保持启动状态多久后触发器才触发。保持默认值则立即触发。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计时器时，控制触发器何时触发。选择 **Each** 表示每次任一目标计时器启动时都触发，**First** 表示仅在第一个启动的计时器上触发，**All** 表示仅在所有目标计时器都启动后触发。
  required: false
For at least:
  description: 计时器必须保持启动状态多久后触发器才触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `timer.started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: timer.started
  target:
    entity_id: timer.entryway
{% endexample %}

当 `timer.entryway` 启动时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 计时器必须保持启动状态多久后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器适用于从 `idle` 状态启动的计时器。
- 如果恢复已暂停的计时器，请改用 [Timer restarted](/home-assistant/triggers/timer.restarted/)。
- 此处的 **For at least** 选项会在计时器启动后增加额外延迟。它与计时器自身的倒计时是分开的。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：入口计时器启动时打开门廊灯

当有人到家时启动一个较短的入口计时器，同时打开门廊灯。

- **触发器**：Timer started
  - **目标**：入口计时器
  - **Trigger when**：Each
- **动作**：打开灯

{% details "YAML example for turning on the porch light when a timer starts" %}

{% example %}
automation: |
  alias: "Turn on the porch light when the entry timer starts"
  triggers:
    - trigger: timer.started
      target:
        entity_id: timer.entryway
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：洗衣计时器启动时发送通知

当有人启动洗衣计时器时发送消息，让每个人都知道洗衣周期已开始。

- **触发器**：Timer started
  - **目标**：洗衣计时器
  - **Trigger when**：Each
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a started laundry timer notification" %}

{% example %}
automation: |
  alias: "Notify when the laundry timer starts"
  triggers:
    - trigger: timer.started
      target:
        entity_id: timer.laundry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry timer has started."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
