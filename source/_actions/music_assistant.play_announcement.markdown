---
title: "播放公告"
action: music_assistant.play_announcement
domain: music_assistant
description: "在 Music Assistant 播放器上播放公告，并提供精细的控制选项。"
related_actions:
  - music_assistant.play_media
  - music_assistant.transfer_queue
---

使用此动作在 Music Assistant 播放器上播放公告，可以是声音，也可以是语音文本。播放声音时，请设置 URL，例如在检测到移动时播放门铃声音。播放语音文本时，请设置消息以及朗读该消息的[文本转语音（text-to-speech）](/home-assistant/integrations/tts/)实体。请设置 URL 或消息，切勿同时设置两者。

{% include actions/ui_header.md %}

要从自动化或脚本中播放公告：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要播放公告的 Music Assistant 媒体播放器。
6. 在该目标显示的动作中，在 **Music Assistant** 下，选择 **Play announcement**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Message:
  description: 要播报的文本。请同时设置一个文本转语音实体，并将 URL 留空。
Text-to-speech entity:
  description: 朗读消息的文本转语音实体。设置消息时必填。
URL:
  description: 通知声音的 URL。设置此项而不是消息。
Use pre-announce:
  description: 启用后，会在公告播放前播放一段预告音。
Pre-announce URL:
  description: 预告音的 URL。
Announce volume:
  description: 公告的强制音量级别。省略此项以使用播放器的默认音量。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `music_assistant.play_announcement`。一个基本示例如下：

{% example %}
action: |
  action: music_assistant.play_announcement
  target:
    entity_id: media_player.kitchen_speaker
  data:
    url: http://example.com/doorbell.mp3
{% endexample %}

要播报语音文本，请提供消息以及朗读该消息的文本转语音实体：

{% example %}
action: |
  action: music_assistant.play_announcement
  target:
    entity_id: media_player.kitchen_speaker
  data:
    message: Dinner is ready!
    tts_entity_id: tts.piper
{% endexample %}

### YAML 中的选项

{% options_yaml %}
message:
  description: 要播报的文本，由 `tts_entity_id` 中设置的实体朗读。请设置 `message` 或 `url`，切勿同时设置两者。
  required: false
  type: string
tts_entity_id:
  description: 朗读消息的文本转语音实体。设置 `message` 时必填。
  required: false
  type: string
url:
  description: 通知声音的 URL。请设置 `message` 或 `url`，切勿同时设置两者。
  required: false
  type: string
use_pre_announce:
  description: 设置为 `true` 时，会在公告播放前播放一段预告音。
  required: false
  type: boolean
  default: false
pre_announce_url:
  description: 预告音的 URL。
  required: false
  type: string
announce_volume:
  description: 公告的强制音量级别，范围为 1 到 100。省略此项以使用播放器的默认音量。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
