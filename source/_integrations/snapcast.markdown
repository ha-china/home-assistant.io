---
description: 将 Snapcast 集成到 Home Assistant 的说明。
ha_release: 0.13
ha_domain: snapcast
---

**Snapcast** {% term integration %} 集成允许你从 Home Assistant 控制 [Snapcast](https://github.com/badaix/snapcast)。

{% include integrations/config_flow.md %}

## 播放控制

Snapcast 媒体播放器实体可以为提供当前所选 Snapcast 流的播放器公开播放控制。

当流配置了 Snapcast 控制插件（例如 `meta_mopidy.py` 或 `meta_mpd.py`）时，Home Assistant 可以提供该流所支持的播放控制。根据播放器的不同，这些控制可能包括播放、暂停、停止、下一曲和上一曲。

不支持播放控制的流将继续提供标准的 Snapcast 音量、音源选择和分组控制。

{% include integrations/actions.md %}
