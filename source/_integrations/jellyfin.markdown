---
description: 关于如何将 Jellyfin 集成接入 Home Assistant 的说明。
ha_release: '2021.12'
ha_domain: jellyfin
---

**Jellyfin** {% term integration %} 集成将 [Jellyfin](https://jellyfin.org/) 服务器作为媒体源暴露在 Home Assistant 中。该集成已在 Jellyfin 服务器 10.6.4 及更高版本上测试通过。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: Jellyfin 服务器的 URL。请提供完整的 URL，包括协议和可选的 webroot。例如 `https://media.example.com`、`http://10.1.1.100:8096` 或 `http://home.example.com/jellyfin`。
Username:
  description: 您想要获取其媒体库的 Jellyfin 用户。
Password:
  description: 所提供用户的密码。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Audio Codec:
  description: 将音频编码编解码器设置为 Jellyfin API 支持的编解码器（aac、mp3、vorbis、wma）
{% endconfiguration_basic %}

## 实体

### 媒体播放器实体

此集成将连接到 Jellyfin 服务器的每个媒体会话设置为 Home Assistant 中的[媒体播放器](/home-assistant/integrations/media_player/)。这些实体显示媒体信息、播放进度和播放控制。

### 遥控器实体

此集成还会为每个客户端创建一个 `remote` {% term entity %} 实体，用于向其发送 [Jellyfin 遥控命令](https://github.com/jellyfin/jellyfin/blob/master/MediaBrowser.Model/Session/GeneralCommandType.cs)（如果客户端支持）。例如，可以使用以下脚本让客户端向右导航两次、向下导航一次，然后选中焦点项：

{% example %}
script: |
  alias: "Jellyfin Remote Script"
  sequence:
    - action: remote.send_command
      target:
        entity_id: remote.jellyfin_client
      data:
        delay_secs: 1.5
        command:
          - MoveRight
          - MoveRight
          - MoveDown
          - Select
{% endexample %}

{% include integrations/actions.md %}

Jellyfin 媒体播放器实体还支持以下共享的[媒体播放器动作](/home-assistant/integrations/media_player/#list-of-actions)，具体取决于 Jellyfin 客户端的功能：

- [浏览媒体](/home-assistant/actions/media_player.browse_media/)
- [搜索媒体](/home-assistant/actions/media_player.search_media/)
- [播放指定媒体](/home-assistant/actions/media_player.play_media/)
- [播放媒体](/home-assistant/actions/media_player.media_play/)
- [暂停媒体](/home-assistant/actions/media_player.media_pause/)
- [播放/暂停媒体](/home-assistant/actions/media_player.media_play_pause/)
- [停止媒体](/home-assistant/actions/media_player.media_stop/)
- [跳转媒体](/home-assistant/actions/media_player.media_seek/)
- [设置媒体播放器音量](/home-assistant/actions/media_player.volume_set/)，如果客户端支持设置音量
- [调高媒体播放器音量](/home-assistant/actions/media_player.volume_up/)和[调低媒体播放器音量](/home-assistant/actions/media_player.volume_down/)，如果客户端支持设置音量
- [静音/取消静音媒体播放器](/home-assistant/actions/media_player.volume_mute/)，如果客户端支持静音和取消静音

Jellyfin 支持[播放指定媒体](/home-assistant/actions/media_player.play_media/)动作的 `next` 和 `add` 排队选项。`play` 和 `replace` 选项会替换当前播放队列，就像未设置 `enqueue` 一样。`media_content_type` 的选择对 Jellyfin 通常无关紧要，可以在此处提供任何字符串以通过验证。

要找到您想要播放的内容的 `media_content_id`，请使用[浏览媒体](/home-assistant/actions/media_player.browse_media/)和[搜索媒体](/home-assistant/actions/media_player.search_media/)动作浏览或搜索您的媒体库。

## Jellyfin 自动化示例

以下示例展示了您可以添加到自动化或脚本中以播放 Jellyfin 媒体的动作。请将 `media_content_id` 的值替换为您自己 Jellyfin 媒体库中的 ID。

{% include docs/paste_yaml_tip.md %}

### 自动化：播放电影

在支持播放的 Jellyfin 客户端上播放一部电影。

- **动作**：播放指定媒体
  - **目标**：客厅（`media_player.living_room`）
  - **媒体内容 ID**：`a982a31451450daeda02c89952e6d7cf`
  - **媒体内容类型**：`movie`

{% details "播放电影的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: a982a31451450daeda02c89952e6d7cf
    media_content_type: movie
{% endexample %}

{% enddetails %}

### 自动化：将剧集加入队列

将一集电视剧添加到 Jellyfin 客户端的下一个播放。

- **动作**：播放指定媒体
  - **目标**：客厅（`media_player.living_room`）
  - **媒体内容 ID**：`5ae55567cae75c26671a0a6b027bdd5b`
  - **媒体内容类型**：`episode`
  - **排队**：下一个播放

{% details "将剧集加入队列的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: 5ae55567cae75c26671a0a6b027bdd5b
    media_content_type: episode
    enqueue: next
{% endexample %}

{% enddetails %}

## 已知限制

- 目前仅支持音乐、电影和电视剧媒体库。其他媒体库不会出现在媒体浏览器中。
