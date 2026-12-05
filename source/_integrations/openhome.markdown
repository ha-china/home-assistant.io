---
description: 将 Linn DS 和 Openhome 渲染器集成到 Home Assistant 的说明。
ha_release: 0.39
ha_domain: openhome
---

**Linn / OpenHome** {% term integration %} 允许你将 [Openhome 兼容渲染器](http://openhome.org/)连接到 Home Assistant，例如 [Linn Products Ltd](https://www.linn.co.uk) 的 HiFi 流媒体播放器。它允许你控制媒体播放、音量、音源，并查看当前正在播放的项目。

{% include integrations/config_flow.md %}

### 本地音频播放动作示例

```yaml
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.linn_bedroom
    data:
      media_content_id: "http://172.24.32.13/Doorbell.mp3"
      media_content_type: music
```

### 网络流媒体播放动作示例

```yaml
  - action: media_player.play_media
    target:
      entity_id: media_player.linn_bedroom
    data:
      media_content_id: "http://media-ice.musicradio.com:80/ClassicFMMP3"
      media_content_type: music
```

{% include integrations/actions.md %}
