---
title: "计时器已取消"
trigger: timer.cancelled
domain: timer
description: "在一个或多个计时器被取消时触发。"
related_triggers:
  - timer.finished
  - timer.started
---

**Timer cancelled**（计时器已取消）触发器在计时器在倒计时归零之前被取消时触发。当你希望对手动取消与倒计时结束做出不同反应时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要关注的计时器。你也可以选择一个区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **Timer cancelled**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，设置计时器被取消后需经过多长时间才触发。保持默认值即可立即触发。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计时器时，控制触发器何时触发。选择 **Each** 表示每次任一目标计时器被取消时都触发，**First** 表示仅在第一个被取消的计时器上触发，**All** 表示仅在所有目标计时器都被取消后触发。
  required: false
For at least:
  description: 计时器被取消后需经过多长时间才触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `timer.cancelled`。一个基本示例如下：

{% example %}
trigger: |
  trigger: timer.cancelled
  target:
    entity_id: timer.laundry
{% endexample %}

当 `timer.laundry` 被取消时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 计时器被取消后需经过多长时间才触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 取消计时器会将其重置为配置的起始时长。
- 被取消的计时器不会触发 **Timer finished** 触发器。
- 这里的 **For at least** 选项会在计时器被取消后增加额外延迟。它不会替代计时器自身的倒计时。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：茶水计时器被取消时发送通知

如果因为计划有变而取消了厨房计时器，你可以发送一条快速提醒，以免有人还在等待一个永远不会到来的提示。

- **触发器**：Timer cancelled
  - **目标**：茶水计时器
  - **Trigger when**：Each
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a cancelled tea timer notification" %}

{% example %}
automation: |
  alias: "Notify when the tea timer is cancelled"
  triggers:
    - trigger: timer.cancelled
      target:
        entity_id: timer.tea
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The tea timer was cancelled."
{% endexample %}

{% enddetails %}

### 自动化：淋浴计时器被取消时关闭浴室风扇

如果你提前停止了淋浴计时器，可能也希望风扇停止运行，而不是继续运行完原本的完整时长。

- **触发器**：Timer cancelled
  - **目标**：淋浴计时器
  - **Trigger when**：Each
- **动作**：关闭风扇

{% details "YAML example for stopping the bathroom fan after a cancelled timer" %}

{% example %}
automation: |
  alias: "Turn off bathroom fan when the shower timer is cancelled"
  triggers:
    - trigger: timer.cancelled
      target:
        entity_id: timer.shower
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
