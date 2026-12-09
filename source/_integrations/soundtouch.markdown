---
description: 将 Bose SoundTouch 设备集成到 Home Assistant 的说明。
ha_release: 0.34
ha_domain: soundtouch
---

**Bose SoundTouch** {% term integration %} 集成允许您从 Home Assistant 控制 [Bose SoundTouch](https://www.soundtouch.com/) 扬声器。

{% include integrations/config_flow.md %}

## 播放媒体

您可以使用 ```media_player.play_media``` 在 6 个预配置的预设之间切换

```yaml
# Play media preset
- action: media_player.play_media
  target:
    entity_id: media_player.soundtouch_living_room
  data:
    media_content_id: 1..6
    media_content_type: PLAYLIST
```

您还可以播放 HTTP（非 HTTPS）URL：

```yaml
# Play media URL
- action: media_player.play_media
  target:
    entity_id: media_player.soundtouch_living_room
  data:
    media_content_id: http://example.com/music.mp3
    media_content_type: MUSIC
```

### 文本转语音服务

只有当您的 Home Assistant 配置为 HTTP 而非 HTTPS 时，才能使用 [Google 文本转语音](/home-assistant/integrations/google_translate) 或 [Amazon Polly](/home-assistant/integrations/amazon_polly) 等 TTS 服务（这是当前设备的限制，固件升级已在计划中）。

如果您想以 SSL 方式将 Home Assistant 安装发布到互联网上，一种变通方法是将 HTTPS Web 服务器配置为反向代理（例如 [NGINX](/home-assistant/docs/ecosystem/nginx/)），并让您的 Home Assistant 配置在本地网络中保持 HTTP。这样，SoundTouch 设备将能够在本地通过 HTTP 访问 TTS 文件，而您的配置在互联网上则是 HTTPS。

{% include integrations/actions.md %}
