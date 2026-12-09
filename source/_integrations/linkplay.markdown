---
description: 使用 LinkPlay 集成连接并控制您的 LinkPlay 媒体播放器
ha_domain: linkplay
ha_release: 2024.8
---

Home Assistant 的 **LinkPlay** {% term integration %} 允许您控制各种基于 LinkPlay 协议的媒体播放器。该集成支持通过 [Zeroconf](/home-assistant/integrations/zeroconf) 在本地网络上自动发现设备。

{% include integrations/config_flow.md %}

## 功能

### 媒体播放器

媒体播放器实体（entity）提供来自媒体播放器集成的强大控制和播放功能，并额外提供：

- **预设播放**：使用动作 `linkplay.play_preset` 播放设备上配置的 LinkPlay 预设。
- **多房间（Multiroom）**：将多个 LinkPlay 设备组合成多房间。使用动作 `media_player.join` 和 `media_player.unjoin`。

### 按钮

按钮实体提供设备上可用的一些额外 LinkPlay 功能：

- **时间同步**：将设备的内部时钟与 Home Assistant 中的当前时间同步。
- **重启设备**：重启设备，便于故障排除和维护。


{% include integrations/actions.md %}
