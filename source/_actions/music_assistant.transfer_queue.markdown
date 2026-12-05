---
title: "转移播放队列"
action: music_assistant.transfer_queue
domain: music_assistant
description: "将一个播放器的队列转移到另一个 Music Assistant 播放器。"
related_actions:
  - music_assistant.play_media
  - music_assistant.get_queue
---

使用此动作将一个播放器的队列移动到另一个 Music Assistant 播放器。结合人体存在传感器使用，可以让音乐跟随你在家里移动。

你选择的目标播放器是队列移动到的位置。**源媒体播放器**选项设置队列的来源。如果省略该选项，则使用第一个正在播放的播放器。

{% include actions/ui_header.md %}

要在自动化或脚本中转移队列：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要将队列转移到的 Music Assistant 媒体播放器。
6. 在该目标显示的动作中，在 **Music Assistant** 下，选择 **转移队列**。
7. 填写你要使用的选项。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Source media player:
  description: 拥有你要转移的队列的源媒体播放器。如果省略，则使用第一个正在播放的播放器。
Autoplay:
  description: 启用后，队列转移完成后目标播放器将开始播放。禁用时，队列会被转移但不会开始播放。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `music_assistant.transfer_queue`。一个基本示例如下：

{% example %}
action: |
  action: music_assistant.transfer_queue
  target:
    entity_id: media_player.kitchen_speaker
  data:
    source_player: media_player.living_room_speaker
{% endexample %}

这会将队列从客厅音箱转移到厨房音箱。

### YAML 中的选项

{% options_yaml %}
source_player:
  description: 拥有你要转移的队列的源媒体播放器。如果省略，则使用第一个正在播放的播放器。
  required: false
  type: string
auto_play:
  description: 设置为 `true` 时，队列转移完成后目标播放器将开始播放。设置为 `false` 时，队列会被转移但不会开始播放。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
