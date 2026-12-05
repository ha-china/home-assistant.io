---
title: "打开警报器"
action: siren.turn_on
domain: siren
description: "打开警报器。"
related_actions:
  - siren.turn_off
  - siren.toggle
---

使用此动作打开警报器或门铃，例如在您外出时门被打开时发出警报。

{% include actions/ui_header.md %}

要从自动化或脚本中打开警报器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要打开的警报器。
6. 在该目标显示的动作中，选择 **打开警报器**。
7. 可选：如果您的警报器支持，可以设置音调、音量或持续时间。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Tone:
  description: 要发出的音调。您的警报器必须支持音调，您可以使用其可用音调列表中的键或值。
  required: false
Volume:
  description: 播放的音量，从 0（不可闻）到 1（最大）。您的警报器必须支持设置音量。
  required: false
Duration:
  description: 声音播放的秒数。您的警报器必须支持设置持续时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `siren.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: siren.turn_on
  target:
    entity_id: siren.entry
{% endexample %}

这会打开 `siren.entry`。

### YAML 中的选项

{% options_yaml %}
tone:
  description: 要发出的音调。您的警报器必须支持音调，您可以使用其可用音调列表中的键或值。
  required: false
  type: string
volume_level:
  description: 播放的音量，从 0（不可闻）到 1（最大）。您的警报器必须支持设置音量。
  required: false
  type: float
duration:
  description: 声音播放的秒数。您的警报器必须支持设置持续时间。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持被打开的警报器。
- 音调、音量和持续时间选项仅在您的警报器支持时才有效。请查阅提供该警报器的集成（integration）的文档。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：外出时门打开时鸣响警报器

当门打开且家中无人时打开警报器。

- **触发器**：状态改变：前门打开
- **条件**：状态
  - **实体**：Home 地理位置区域（zone）
  - **状态**：0
- **动作**：打开警报器
  - **目标**：入口警报器

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Sound the siren when the door opens while away"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door
        to: "on"
    conditions:
      - condition: state
        entity_id: zone.home
        state: "0"
    actions:
      - action: siren.turn_on
        target:
          entity_id: siren.entry
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
