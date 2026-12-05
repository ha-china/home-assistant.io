---
title: "播放媒体"
action: media_extractor.play_media
domain: media_extractor
description: "提取媒体 URL 并在媒体播放器上播放。"
---

使用此动作从受支持的媒体页面提取可播放的流 URL，并将其发送到媒体播放器。

{% include actions/ui_header.md %}

要从自动化或脚本中提取并播放媒体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择媒体播放器。
6. 在该目标显示的动作中，在 **Media extractor** 下，选择 **Play media**。
7. 输入媒体 URL 和内容类型。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Media content ID:
  description: 要提取并播放的媒体的 URL。
  required: true
Media content type:
  description: "媒体类型，例如 **MUSIC**、**TVSHOW**、**VIDEO**、**EPISODE**、**CHANNEL** 或 **PLAYLIST MUSIC**。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `media_extractor.play_media`。一个基本示例如下：

{% example %}
action: |
  action: media_extractor.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: "https://example.com/video"
    media_content_type: video
{% endexample %}

这会提取媒体 URL 并在 `media_player.living_room` 上播放。

### YAML 中的选项

{% options_yaml %}
media_content_id:
  description: 要提取并播放的媒体的 URL。
  required: true
  type: string
media_content_type:
  description: "媒体类型，例如 `music`、`tvshow`、`video`、`episode`、`channel` 或 `playlist`。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- Media extractor 不会转码流。它会选择与所请求查询匹配的流。
- 某些媒体服务在提供 cookie 文件时效果更好，如 Media extractor 集成页面所述。

{% include actions/stuck.md %}

{% include actions/related.md %}
