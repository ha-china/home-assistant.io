---
title: "播放媒体"
action: music_assistant.play_media
domain: music_assistant
description: "在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。"
related_actions:
  - music_assistant.play_announcement
  - music_assistant.transfer_queue
---

使用此动作在 Music Assistant 播放器上播放媒体。它比标准的[播放媒体](/home-assistant/integrations/media_player/#action-play-media)动作提供更多控制：您可以一次将多个项目加入队列、指定特定的曲目或专辑，并开启电台模式以用相似曲目填充队列。

{% include actions/ui_header.md %}

要从自动化或脚本中播放媒体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要在其上播放媒体的 Music Assistant 媒体播放器。
6. 在该目标显示的动作中，在 **Music Assistant** 下，选择 **Play media**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Media ID(s):
  description: 您想要播放的项目的 URI 或名称。指定一个列表以播放或将多个项目加入队列。
Media type:
  description: "要播放的内容类型，例如艺术家、专辑、曲目或播放列表。省略时自动确定。"
Artist name:
  description: 当在 Media ID 字段中按名称指定曲目或专辑时，您可以选择按此艺术家名称限制结果。
Album name:
  description: 当在 Media ID 字段中按名称指定曲目时，您可以选择按此专辑名称限制结果。
Enqueue:
  description: 内容应立即播放还是添加到队列中。
Enable radio mode:
  description: 开启电台模式，根据所选内容自动生成播放列表。
Shuffle:
  description: 是否以随机顺序播放内容。仅在内容立即开始播放时适用。留空时，由队列的随机播放设置和内容类型决定。
Start item:
  description: "开始播放的项目，而不是第一个。使用 `latest` 可从最新一集开始播放播客，或输入要开始播放的曲目或剧集的 URI、ID 或部分名称（至少 3 个字符）。"
Username:
  description: 使用此 Music Assistant 用户来调整播放日志条目。如果指定的用户配置了提供者过滤，媒体项目的选择将相应地进行。例如，这会影响有声书的续播点获取。留空时，如果发出请求的 Home Assistant 用户的用户名与某个 Music Assistant 用户匹配，则默认为该用户。当您从自动化或脚本中调用此动作时，请显式设置用户名，以便将请求归属于正确的用户。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `music_assistant.play_media`。一个基本示例如下：

{% example %}
action: |
  action: music_assistant.play_media
  target:
    entity_id: media_player.kitchen_speaker
  data:
    media_id: spotify://playlist/aabbccddeeff
{% endexample %}

### YAML 中的选项

{% options_yaml %}
media_id:
  description: 您想要播放的项目的 URI 或名称。指定一个列表以播放或将多个项目加入队列。
  required: true
  type: [string, list]
media_type:
  description: "要播放的内容类型。可选：`artist`、`album`、`audiobook`、`folder`、`playlist`、`podcast`、`track` 或 `radio`。省略时自动确定。"
  required: false
  type: string
artist:
  description: 当在 `media_id` 字段中按名称指定曲目或专辑时，您可以选择按此艺术家名称限制结果。
  required: false
  type: string
album:
  description: 当在 `media_id` 字段中按名称指定曲目时，您可以选择按此专辑名称限制结果。
  required: false
  type: string
enqueue:
  description: "内容应立即播放还是添加到队列中。可选：`play`、`replace`、`next`、`replace_next` 或 `add`。"
  required: false
  type: string
radio_mode:
  description: 开启电台模式，根据所选内容自动生成播放列表。
  required: false
  type: boolean
  default: false
shuffle:
  description: 是否以随机顺序播放内容。仅在内容立即开始播放时适用。
  required: false
  type: boolean
  default: "Decided by the queue's shuffle setting and the type of content"
start_item:
  description: "开始播放的项目，而不是第一个。使用 `latest`（或 `newest`）可从最新一集开始播放播客，或提供要开始播放的曲目或剧集的 URI、ID 或部分名称（至少 3 个字符）。"
  required: false
  type: string
username:
  description: 使用此 Music Assistant 用户来调整播放日志条目。如果指定的用户配置了提供者过滤，媒体项目的选择将相应地进行。例如，这会影响有声书的续播点获取。留空时，如果发出请求的 Home Assistant 用户的用户名与某个 Music Assistant 用户匹配，则默认为该用户。当您从自动化或脚本中调用此动作时，请显式设置用户名，以便将请求归属于正确的用户。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 须知

- `media_id` 可以是曲目、艺术家或专辑名称（例如 `Queen`）、与艺术家组合的名称（例如 `Queen - Innuendo`）、流媒体提供者的 URI（例如 `spotify://artist/12345`），或流媒体提供者的 URL。
- 当您播放播客时，Music Assistant 会从最旧的一集开始将其剧集加入队列。要收听最新一集，例如在早间新闻例程中，请将 `start_item` 设置为 `latest`：

{% example %}
action: |
  action: music_assistant.play_media
  target:
    entity_id: media_player.kitchen_speaker
  data:
    media_id: spotify://podcast/aabbccddeeff
    media_type: podcast
    start_item: latest
{% endexample %}

  某些提供者（如 Spotify）刷新其剧集列表的频率较低，因此它们提供的最新一集可能落后于播客自身的订阅源。
- 要无论队列当前的随机播放设置如何都以随机顺序开始播放专辑或播放列表，请将 `shuffle` 设置为 `true`。无需先调用 `media_player.shuffle_set`：

{% example %}
action: |
  action: music_assistant.play_media
  target:
    entity_id: media_player.kitchen_speaker
  data:
    media_id: spotify://playlist/aabbccddeeff
    enqueue: replace
    shuffle: true
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
