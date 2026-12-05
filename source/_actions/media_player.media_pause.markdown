---
title: "暂停媒体"
action: media_player.media_pause
domain: media_player
description: "暂停媒体播放器上的播放。"
related_actions:
  - media_player.media_play
  - media_player.media_play_pause
  - media_player.media_stop
---

使用此动作暂停媒体播放器上的播放。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停播放：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **Pause media**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.media_pause`。一个基本示例如下：

{% example %}
action: |
  action: media_player.media_pause
  target:
    entity_id: media_player.living_room
{% endexample %}

这会暂停 `media_player.living_room` 上的播放。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持暂停功能的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门铃响起时暂停音乐

当有事情需要您注意时（例如门铃响起），暂停媒体播放器。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **To**：On
- **动作**：暂停媒体
  - **目标**：客厅音箱

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Pause the music when the doorbell rings"
    triggers:
      - trigger: state
        entity_id: binary_sensor.doorbell
        to: "on"
    actions:
      - action: media_player.media_pause
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
