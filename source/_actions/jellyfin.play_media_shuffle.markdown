---
title: 随机播放媒体
action: jellyfin.play_media_shuffle
domain: jellyfin
description: "开始随机播放 Jellyfin 目录，替换当前的播放队列。"
---

使用此动作可以从您的 Jellyfin 媒体库中随机播放一个目录，例如整部剧集、电视节目或某一季。Jellyfin API 支持在开始播放时对目录进行随机排序。这会立即用随机排序后的媒体替换客户端当前的播放队列。

要按顺序播放媒体而不进行随机播放，请改用 [Play media](/home-assistant/actions/media_player.play_media/)。

{% include actions/ui_header.md %}

要从自动化或脚本中随机播放媒体：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您想要在其上播放的 Jellyfin 播放器。
6. 在该目标显示的动作中，在 **Jellyfin** 下，选择 **Play media shuffled**。
7. 填写您想要使用的选项。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Media:
  description: 要播放的媒体。浏览到您想要随机播放的目录，例如某部剧集或某一季。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `jellyfin.play_media_shuffle`。一个基本示例如下：

{% example %}
action: |
  action: jellyfin.play_media_shuffle
  target:
    entity_id: media_player.chrome
  data:
    media:
      media_content_id: 34361f3855c9c0ac39b0f7503fe86be0
{% endexample %}

此随机播放会在目标 Jellyfin 客户端上播放某部电视节目的完整一季。

### YAML 中的选项

{% options_yaml %}
media:
  description: 要播放的媒体，以映射（mapping）形式给出，其中包含您想要随机播放的目录的 `media_content_id`。
  required: true
  type: map
{% endoptions_yaml %}

## 了解更多

- 要查找您想要播放的内容的 `media_content_id`，请使用 [`media_player.browse_media`](/home-assistant/actions/media_player.browse_media/) 和 [`media_player.search_media`](/home-assistant/actions/media_player.search_media/) 动作浏览或搜索您的媒体库。
- 随机播放适用于目录，例如某部剧集、电视节目或某一季。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
