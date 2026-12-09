---
title: "风扇已关闭"
trigger: fan.turned_off
domain: fan
description: "当一个或多个风扇关闭时触发。"
related_triggers:
  - fan.turned_on
---

当你想在风扇停止后做出反应时，**风扇已关闭**触发器（trigger）非常有用。可以用它来结束相关的例程、将另一台设备恢复到正常状态，或者在风扇在你意料之外关闭时发送提醒。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监控的风扇。你也可以选择区域（area）、楼层、设备（device）或标签（label）。
5. 在该目标显示的触发器中，选择 **Fan turned off**。
6. 在 **Trigger when** 下（参见[行为（Behavior）](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，设置风扇必须保持关闭多长时间后触发器才会触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个风扇时，控制触发器是为**每个（Each）**风扇触发、仅**第一个（First）**风扇触发，还是在**所有（All）**目标风扇都关闭后触发。
  required: false
For at least:
  description: 风扇必须保持关闭多长时间后触发器才会触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `fan.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: fan.turned_off
  target:
    entity_id: fan.kitchen
  options:
    behavior: each
    for: "00:10:00"
{% endexample %}

当 `fan.kitchen` 已关闭 10 分钟时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个风扇时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 风扇必须保持关闭多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长（Durations in automations and scripts）](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 处于 `unknown` 或 `unavailable` 状态的风扇不算作已关闭。
- 如果风扇在 **For at least** 时间结束前重新开启，计时器会重置。
- 如果想在风扇启动时做出反应，请使用[风扇已开启（Fan turned on）](/home-assistant/triggers/fan.turned_on/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：风扇停止后将走廊灯恢复为正常状态

你可能会在风扇运行时调高走廊灯的亮度，以便夜间上厕所更方便。当风扇停止时，此自动化会将灯恢复到平时的设置。

- **触发器**：风扇已关闭
- **目标**：浴室风扇
- **Trigger when**：Each
- **For at least**：00:00:00
- **动作**：打开灯

{% details "YAML example for restoring the hallway light" %}

{% example %}
automation: |
  alias: "Restore hallway light after bathroom fan"
  triggers:
    - trigger: fan.turned_off
      target:
        entity_id: fan.bathroom
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 30
{% endexample %}

{% enddetails %}

### 自动化：夜间婴儿房风扇停止时发送通知

如果你在夜间依赖空气流通来保持舒适，通知可以告诉你婴儿房风扇何时已停止几分钟。

- **触发器**：风扇已关闭
  - **目标**：婴儿房风扇
  - **Trigger when**：Each
  - **For at least**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a nursery fan alert" %}

{% example %}
automation: |
  alias: "Nursery fan stopped overnight"
  triggers:
    - trigger: fan.turned_off
      target:
        entity_id: fan.nursery
      options:
        behavior: each
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The nursery fan has been off for 5 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
