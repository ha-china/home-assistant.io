---
title: "播放媒体"
action: media_player.media_play
domain: media_player
description: "在媒体播放器上开始播放。"
related_actions:
  - media_player.media_pause
  - media_player.media_stop
  - media_player.media_play_pause
  - media_player.play_media
---

使用此动作在媒体播放器上开始或恢复播放。

{% include actions/ui_header.md %}

要从自动化或脚本中开始播放：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **播放媒体**。
7. 选择 **保存**。

### 界面中的选项

除目标外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.media_play`。一个基本示例如下：

{% example %}
action: |
  action: media_player.media_play
  target:
    entity_id: media_player.living_room
{% endexample %}

这将恢复 `media_player.living_room` 上的播放。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作会恢复媒体播放器上已加载的内容。要播放特定内容，请改用[播放媒体](/home-assistant/actions/media_player.play_media/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：坐下时恢复播放

当触发器触发时（例如在沙发上检测到移动时），恢复媒体播放器上的播放。

- **触发器**：状态改变
  - **实体**：沙发移动传感器
  - **到**：已检测
- **动作**：播放媒体
  - **目标**：客厅音箱

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Resume playback when motion is detected"
    triggers:
      - trigger: state
        entity_id: binary_sensor.couch_motion
        to: "on"
    actions:
      - action: media_player.media_play
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
