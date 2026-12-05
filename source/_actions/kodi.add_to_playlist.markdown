---
title: "添加到播放列表"
action: kodi.add_to_playlist
domain: kodi
description: "将音乐添加到默认的 Kodi 播放列表。"
related_actions:
  - kodi.call_method
---

使用此动作将音乐添加到默认的 Kodi 播放列表，例如将一张专辑或某位艺术家的所有歌曲加入队列。您可以通过 ID 添加特定条目，或让 Kodi 按名称搜索其音乐库。

{% include actions/ui_header.md %}

要从自动化或脚本中将音乐添加到播放列表：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择 Kodi 媒体播放器。
6. 在该目标显示的动作中，在 **Kodi** 下，选择 **Add to playlist**。
7. 输入 **Media type** 以及要添加的音乐的详细信息。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Media type:
  description: 要添加的媒体类型。必须为 `SONG` 或 `ALBUM`。
Media ID:
  description: 要添加的媒体条目的唯一 ID（`songid` 或 `albumid`）。如果省略，将使用媒体名称和艺术家名称来搜索 Kodi 音乐库。
  required: false
Media name:
  description: 要筛选的媒体名称。当媒体类型为 `ALBUM` 且提供了艺术家名称时，可以为 `ALL`，以添加某位艺术家的所有歌曲。
  required: false
Artist name:
  description: 要筛选的艺术家名称。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `kodi.add_to_playlist`。一个基本示例如下：

{% example %}
action: |
  action: kodi.add_to_playlist
  target:
    entity_id: media_player.kodi
  data:
    media_type: ALBUM
    media_name: "Highway to Hell"
    artist_name: "AC/DC"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
media_type:
  description: 要添加的媒体类型。必须为 `SONG` 或 `ALBUM`。
  required: true
  type: string
media_id:
  description: 要添加的媒体条目的唯一 ID（`songid` 或 `albumid`）。如果省略，将使用媒体名称和艺术家名称来搜索 Kodi 音乐库。
  required: false
  type: string
media_name:
  description: 要筛选的媒体名称。当媒体类型为 `ALBUM` 且提供了艺术家名称时，可以为 `ALL`，以添加某位艺术家的所有歌曲。
  required: false
  type: string
artist_name:
  description: 要筛选的艺术家名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
