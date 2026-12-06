---
description: 关于如何使用 telnet 接口将 VLC 媒体播放器集成到 Home Assistant 的说明。
ha_release: 0.95
ha_domain: vlc_telnet
---

**通过 Telnet 的 VLC 媒体播放器**{% term integration %}集成允许您使用内置的 telnet 接口控制 [VLC 媒体播放器](https://www.videolan.org/vlc/index.html)。

此操作将控制网络上任何启用了 telnet 接口的 VLC 播放器实例。
要在您的 VLC 播放器上启用 telnet 接口，请阅读 [VLC 官方文档](https://wiki.videolan.org/Documentation:Modules/telnet/)。同时请记得添加防火墙规则，允许入站连接到运行 VLC 的设备上所使用的端口。

如果 VLC 运行在非英语区域设置的主机上，您在调整音量时可能会遇到一些错误。
这是由于其他国家/地区对小数点分隔符的使用不同所致。
请考虑在启动 VLC 之前将区域设置设为 `en_US`。

{% include integrations/config_flow.md %}

## 动作

使用 `media_player.play_media` 动作时，目前仅支持“music”媒体类型。

## 适用于 Home Assistant 的 VLC 应用

您可以使用官方的 [VLC 应用](https://github.com/home-assistant/addons/blob/master/vlc/DOCS.md)在您的 Home Assistant 安装上运行 VLC 媒体播放器。
使用它，您可以播放本地网络、互联网上的文件，或本地保存在 Home Assistant 安装的 `/share` 和 `/media` 文件夹中的文件和播放列表。
