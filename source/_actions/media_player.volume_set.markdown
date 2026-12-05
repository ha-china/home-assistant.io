---
title: "设置媒体播放器音量"
action: media_player.volume_set
domain: media_player
description: "设置媒体播放器的音量级别。"
related_actions:
  - media_player.volume_up
  - media_player.volume_down
  - media_player.volume_mute
---

使用此动作将媒体播放器设置为特定的音量级别。

{% include actions/ui_header.md %}

要从自动化或脚本中设置音量：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **设置媒体播放器音量**。
7. 设置您要应用的 **级别**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Level:
  description: 音量级别，从 0（无声）到 1（最大）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `media_player.volume_set`。一个基本示例如下：

{% example %}
action: |
  action: media_player.volume_set
  target:
    entity_id: media_player.living_room
  data:
    volume_level: 0.5
{% endexample %}

这会将 `media_player.living_room` 设置为一半音量。

### YAML 中的选项

{% options_yaml %}
volume_level:
  description: 音量级别，从 0（无声）到 1（最大）。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md %}

## 小贴士

- 音量级别是介于 0 和 1 之间的值，其中 0 为无声，1 为最大音量。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在早晨设置舒适的音量

在设定的时间将媒体播放器设置为固定音量，例如让一天轻松开始。

- **触发器**：时间：07:00
- **动作**：设置媒体播放器音量
  - **目标**：厨房音箱
  - **级别**：0.3

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Set a comfortable volume in the morning"
    triggers:
      - trigger: time
        at: "07:00:00"
    actions:
      - action: media_player.volume_set
        target:
          entity_id: media_player.kitchen
        data:
          volume_level: 0.3
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
