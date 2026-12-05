---
title: "播放指定媒体"
action: media_player.play_media
domain: media_player
description: "在媒体播放器上播放特定媒体。"
related_actions:
  - media_player.browse_media
  - media_player.search_media
  - media_player.select_source
---

使用此动作在媒体播放器上播放特定媒体，例如歌曲、播放列表或视频。

{% include actions/ui_header.md %}

要在自动化或脚本中播放媒体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的媒体播放器。
6. 从该目标显示的动作中，选择 **Play specified media**。
7. 选择您想要播放的 **Media**，并根据需要设置其他选项。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Media:
  description: 要播放的媒体。使用媒体选择器浏览媒体播放器上可用的内容。
Enqueue:
  description: 新媒体如何与当前队列交互，例如立即播放或添加到队列。仅适用于支持队列的媒体播放器。
  required: false
Announce:
  description: 开启后将以公告形式播放媒体，暂时中断当前播放。仅适用于支持公告的媒体播放器。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.play_media`。一个基本示例如下：

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: "https://example.com/stream/aac"
    media_content_type: music
{% endexample %}

这会在 `media_player.living_room` 上播放给定的流。

### YAML 中的选项

{% options_yaml %}
media_content_id:
  description: 媒体标识符。格式取决于媒体播放器。例如，对于 Sonos 和 Cast 可以提供 URL，但对于 iTunes 只能提供播放列表 ID。
  required: true
  type: string
media_content_type:
  description: "媒体类型，例如 music、tvshow、video、episode、channel 或 playlist。"
  required: true
  type: string
enqueue:
  description: "新媒体如何与当前队列交互，取值为 add、next、play 或 replace 之一。如果媒体播放器不支持此选项，则播放新媒体并忽略此选项。"
  required: false
  type: string
announce:
  description: 设置为 true 时以公告形式播放媒体，暂时中断当前播放并在之后恢复。如果媒体播放器不支持此功能，公告会播放，但被中断的媒体不会恢复播放。
  required: false
  type: boolean
  default: false
extra:
  description: 发送给媒体播放器的额外数据，例如标题或缩略图。支持的值取决于媒体播放器。
  required: false
  type: map
{% endoptions_yaml %}

#### extra 字典数据

`extra` 选项接受以下值。支持情况取决于媒体播放器，其中大部分仅适用于 Cast 设备。

{% configuration %}
title:
  type: string
  description: 媒体的标题。
  required: false
thumb:
  type: string
  description: 缩略图 URL。
  required: false
current_time:
  type: float
  description: 距内容开始的秒数。对于未指定位置的直播内容，流将从直播位置开始。
  required: false
autoplay:
  type: boolean
  description: 媒体是否自动播放。
  default: true
  required: false
stream_type:
  type: string
  description: "描述媒体内容的类型，取值为 NONE、BUFFERED 或 LIVE 之一。"
  required: false
subtitles:
  type: string
  description: 在 Cast 上显示的字幕文件的 URL。
  required: false
subtitles_lang:
  type: string
  description: 字幕的语言。
  required: false
subtitles_mime:
  type: string
  description: 字幕的 MIME 类型。
  required: false
subtitle_id:
  type: integer
  description: 要加载的字幕的 ID。
  required: false
enqueue:
  type: boolean
  description: 如果为 true，则将媒体加入队列而不是播放。
  default: false
  required: false
media_info:
  type: map
  description: 未明确列出的其他 MediaInformation 属性。
  required: false
metadata:
  type: map
  description: "媒体元数据对象，取值为 GenericMediaMetadata、MovieMediaMetadata、TvShowMediaMetadata、MusicTrackMediaMetadata 或 PhotoMediaMetadata 之一。"
  required: false
{% endconfiguration %}

有关 Cast 值的更多详细信息，请参阅 [Google Cast MediaData](https://developers.google.com/cast/docs/reference/messages#MediaData) 和 [MediaInformation](https://developers.google.com/cast/docs/reference/web_receiver/cast.framework.messages.MediaInformation) 文档。

{% include actions/targets.md %}

## 了解更多

- `media_content_id` 的格式以及支持的 `extra` 值取决于媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 示例：播放带有标题和缩略图的流

此示例在 Cast 设备上播放音频流，并设置标题和缩略图：

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.chromecast
  data:
    media_content_type: music
    media_content_id: "https://example.com/stream/aac"
    extra:
      thumb: "https://brands.home-assistant.io/_/homeassistant/logo.png"
      title: Home Assistant Radio
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
