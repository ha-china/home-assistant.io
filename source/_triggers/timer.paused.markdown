---
title: "计时器已暂停"
trigger: timer.paused
domain: timer
description: "当一个或多个计时器被暂停时触发。"
related_triggers:
  - timer.restarted
  - timer.started
---

**Timer paused**（计时器已暂停）触发器在正在运行的计时器被暂停时触发。当你想对被中断的倒计时做出反应时可以使用它，例如调暗灯光、暂停脚本或发送提醒。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监视的计时器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **Timer paused**。
6. 在 **Trigger when** 下（参见[行为（Behavior）](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，设置计时器必须保持暂停多长时间后触发器才触发。保留默认值则立即触发。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计时器时，控制触发器何时触发。选择 **Each** 表示每次任一目标计时器被暂停时都触发，**First** 表示仅对第一个被暂停的计时器触发，**All** 表示仅在所有目标计时器都被暂停后才触发。
  required: false
For at least:
  description: 计时器必须保持暂停多长时间后触发器才触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `timer.paused`。一个基本示例如下：

{% example %}
trigger: |
  trigger: timer.paused
  target:
    entity_id: timer.movie_break
{% endexample %}

当 `timer.movie_break` 被暂停时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 计时器必须保持暂停多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长（Durations in automations and scripts）](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 计时器被暂停时会保留其剩余时间。
- 要继续已暂停的计时器，请使用不带新时长的 [Start timer](/home-assistant/actions/timer.start/) 动作。
- 这里的 **For at least** 选项会等待计时器保持暂停达到该时长后才触发。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：入口计时器暂停时调暗走廊灯光

如果你在搬东西或在家门口帮助他人时暂停了入口计时器，可以调暗走廊灯光而不是将其关闭。

- **触发器**：Timer paused
  - **目标**：入口计时器
  - **Trigger when**：Each
- **动作**：打开灯光

{% details "YAML example for dimming a hallway light when a timer is paused" %}

{% example %}
automation: |
  alias: "Dim the hallway light when the entry timer is paused"
  triggers:
    - trigger: timer.paused
      target:
        entity_id: timer.entry
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 30
{% endexample %}

{% enddetails %}

### 自动化：洗衣计时器暂停时发送通知

如果有人暂停了洗衣计时器，发送提醒，以免忘记洗好的衣物。

- **触发器**：Timer paused
  - **目标**：洗衣计时器
  - **Trigger when**：Each
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a paused laundry timer notification" %}

{% example %}
automation: |
  alias: "Notify when the laundry timer is paused"
  triggers:
    - trigger: timer.paused
      target:
        entity_id: timer.laundry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry timer is paused."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
