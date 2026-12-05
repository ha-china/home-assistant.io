---
title: "清空媒体播放器播放列表"
action: media_player.clear_playlist
domain: media_player
description: "移除媒体播放器播放列表中的所有项目。"
related_actions:
  - media_player.media_stop
  - media_player.play_media
---

使用此动作移除媒体播放器播放列表或队列中的所有项目。

{% include actions/ui_header.md %}

要在自动化或脚本中清空播放列表：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **Clear media player playlist**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.clear_playlist`。一个基本示例如下：

{% example %}
action: |
  action: media_player.clear_playlist
  target:
    entity_id: media_player.living_room
{% endexample %}

这将清空 `media_player.living_room` 上的播放列表。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持清空播放列表的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在深夜结束时清空队列

在设定的时间清空媒体播放器的播放列表，例如在第二天重新开始。

- **触发器**：时间：02:00
- **动作**：清空媒体播放器播放列表
  - **目标**：客厅音箱

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Clear the queue at the end of the night"
    triggers:
      - trigger: time
        at: "02:00:00"
    actions:
      - action: media_player.clear_playlist
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
