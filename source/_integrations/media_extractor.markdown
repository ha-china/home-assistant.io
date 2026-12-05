---
description: 关于如何将 Media extractor 集成到 Home Assistant 的说明。
ha_release: 0.49
ha_domain: media_extractor
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Media extractor** {% term integration %} 集成会获取流媒体 URL 并将其发送到媒体播放器实体。如果进行了相应配置，此集成可以提取特定于实体的流。

{% note %}
Media extractor 不会转码流，它只是尝试查找与请求的查询相匹配的流。
{% endnote %}

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

## 格式查询

该查询可用于选择合适的媒体。
查询示例及说明：

- **bestvideo**：最佳纯视频流
- **best**：最佳视频 + 音频流
- **bestaudio[ext=m4a]**：M4A 格式的最佳音频流
- **worst**：最差视频 + 音频流
- **bestaudio[ext=m4a]/bestaudio[ext=ogg]/bestaudio**：最佳 M4A 音频，否则为最佳 OGG 音频，最后才是任意最佳音频

有关查询的更多信息，请参阅[此处](https://github.com/ytdl-org/youtube-dl#format-selection)。

## Cookies

某些受支持的视频服务在您登录后能提供更好的体验。例如，如果您使用 Twitch Turbo 或订阅了某位 Twitch 主播，登录后可以避免视频流在广告结束前显示“正在播放广告，请稍后再来”的消息。其他例子还有私有的或已购买的 YouTube 视频，只有登录后才能观看。
您可以在 Home Assistant 配置目录中添加 Netscape 格式的 cookie 文件。每次加载流时都会加载该 cookie 文件：

```config/media_extractor/cookies.txt```

要生成 cookie 文件，您可以使用浏览器扩展（例如 [Get Cookies.txt LOCALLY](https://chromewebstore.google.com/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc)）。如果您想手动创建一个，请遵循此规范：[https://curl.se/rfc/cookie_spec.html](https://curl.se/rfc/cookie_spec.html)。
