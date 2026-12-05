---
title: "播放/暂停媒体"
action: media_player.media_play_pause
domain: media_player
description: "在媒体播放器上切换播放和暂停。"
related_actions:
  - media_player.media_play
  - media_player.media_pause
  - media_player.media_stop
---

使用此动作在媒体播放器的播放和暂停状态之间切换。

{% include actions/ui_header.md %}

要在自动化或脚本中切换播放和暂停：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **播放/暂停媒体**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.media_play_pause`。一个基本示例如下：

{% example %}
action: |
  action: media_player.media_play_pause
  target:
    entity_id: media_player.living_room
{% endexample %}

这会在 `media_player.living_room` 的播放和暂停状态之间切换。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 需要了解

- 此动作仅适用于同时支持播放和暂停的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用按钮播放或暂停

每次按下按钮时切换播放状态。

- **触发器**：状态改变
  - **实体**：播放暂停辅助元素
- **动作**：播放/暂停媒体
  - **目标**：客厅音箱

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Play or pause with a button"
    triggers:
      - trigger: state
        entity_id: input_button.play_pause
    actions:
      - action: media_player.media_play_pause
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
