---
description: 关于如何在 Home Assistant 中集成实时直播流的说明。
ha_release: '0.90'
ha_domain: stream
---

**Stream** {% term integration %} 提供了一种通过 Home Assistant 代理实时直播流的方式。大多数用户无需进行任何配置，也无需直接与该集成（integration）交互，因为它是[摄像头集成](/home-assistant/integrations/camera)所使用的内部集成。

## 配置

`stream` 集成会由 `default_config` 自动加载，并由支持它的摄像头平台启用。如果使用了 `default_config`，则无需在 {% term "`configuration.yaml`" %} 中单独添加条目。如果**没有**使用 `default_config`，请将 `stream` 集成添加到 {% term "`configuration.yaml`" %} 中以启用它。

配置示例：

```yaml
# Enables the stream integration when not using the default configuration
stream:
```

还可以配置一些额外的选项。如果指定了这些选项，那么在加载 stream 集成时将会使用它们。

{% configuration %}
ll_hls:
  description: 允许禁用低延迟 HLS（LL-HLS）
  required: false
  type: boolean
  default: true
segment_duration:
  description: 每个 HLS 分段的时长，单位为秒（介于 2 到 10 之间）
  type: float
  required: false
  default: 6
part_duration:
  description: 分段内每个部分的时长，单位为秒（介于 0.2 到 1.5 之间）
  type: float
  required: false
  default: 1
{% endconfiguration %}

## LL-HLS - 低延迟 HLS

LL-HLS 可以减少直播流的启动时间和延迟，但它对时序和网络有严格要求，并且会打开额外的浏览器连接。为避免触及浏览器限制，强烈建议使用 HTTP/2 代理（例如 NGINX 或 haproxy）以利用请求流水线（request pipelining）。LL-HLS 默认启用，但在不使用 HTTP/2 的情况下，如果打开的直播流过多，Home Assistant 前端将回退到普通 HLS。

您可以在 {% term "`configuration.yaml`" %} 中进一步调整 LL-HLS 设置，因为根据您的网络环境、摄像头，或者它们是本地还是云端，不同的取值可能会带来更好或更差的表现。

配置示例：

```yaml
# Example LL-HLS configuration.yaml entry.
stream:
  ll_hls: true
  part_duration: 0.75
  segment_duration: 6
```


## 技术细节

该集成目前支持将 H.264 和 H.265 源直播流代理为 HLS（以及 LL-HLS）协议。

请注意，虽然 H.265 可以在 Android 和 iOS 上工作，但在许多浏览器中无法使用。这是浏览器的限制，而不是 Home Assistant 的问题。Safari 原生支持 H.265，在安装了“HEVC Video Extensions”后，Windows 上的 Edge 浏览器也支持 H.265。Chrome 版本 >= 104 在使用 `--enable-features=PlatformHEVCDecoderSupport` 选项启动时也可能支持。

要测试浏览器的 HEVC 支持，请使用 [caniuse.com 的“Unprefixed tests”](https://tests.caniuse.com/?feat=hevc) 或[带有 HEVC HLS 流的 hls.js 演示应用](https://hls-js.netlify.app/demo/?src=https%3A%2F%2Fbitmovin-a.akamaihd.net%2Fcontent%2Fdataset%2Fmulti-codec%2Fhevc%2Fstream_fmp4.m3u8)。如果您的浏览器支持 H.265，那里的视频应该可以播放。不要依赖 [https://www.caniuse.com](https://www.caniuse.com) 的图表或 [https://html5test.com](https://html5test.com) 网站，它们并不准确。

`stream` 集成支持 AAC 和 MP3 音频。不支持 PCM 编解码器（例如 G.711/G.723/G.726/G.729）。
