---
description: 将 Yamaha MusicCast 接收器集成到 Home Assistant 的说明。
ha_release: 0.53
ha_domain: yamaha_musiccast
---

**Yamaha MusicCast** {% term integration %} 允许您从 Home Assistant 控制 [Yamaha MusicCast 接收器](https://usa.yamaha.com/products/audio_visual/musiccast/index.html)。

支持的设备列表可在其[网站](https://usa.yamaha.com/products/contents/audio_visual/musiccast/musiccast-compatiblity.html)上查看。

{% include integrations/config_flow.md %}

## 分组功能

Yamaha MusicCast {% term integration %} 实现了分组操作。MusicCast 系统在分组方面存在一些限制：

- 无法让同一设备（例如不同区域）的媒体播放器实体处于不同的分组中。
- 如果非主区域是某个分组的主体，则无法让同一设备的其他媒体播放器加入该分组。

## 播放媒体功能

MusicCast {% term integration %} 支持设备所支持的所有流媒体服务的 Home Assistant 媒体浏览器。对于 Deezer 等服务，您需要使用官方 MusicCast 应用登录。此外，还可以通过此动作播放本地 HTTP URL，包括 Home Assistant 的文本转语音（text-to-speech）动作。

还可以使用播放媒体动作调用 NetUSB 预设。为此，需要在动作中将 "presets:<preset_num>" 用作 `media_content_id`。

### 示例：

以下示例动作播放来自本地网络 Web 服务器（例如 Home Assistant 内置 Web 服务器）的音频文件：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  media_content_type: "music"
  media_content_id: "http://192.168.188.18:8123/local/sound_files/doorbell-front.mp3"
```

以下示例调用展示了如何调用 netusb 预设 1：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.buro
data:
  media_content_id: "presets:1"
  media_content_type: "music"
```

## 配置 / 诊断实体

根据设备支持的功能，每个 MusicCast 设备都会添加若干实体。其中一些实体与 MusicCast 设备相关，另一些则与设备的某个区域相关。所有与设备和主区域相关的实体都会分配给主区域的 Home Assistant 设备。与其他区域相关的实体将分配给相应区域的 Home Assistant 设备。

### 数字（number）实体

如果 MusicCast 设备支持，将添加以下实体：
- 均衡器（配置，区域级别）
  - 高、中、低各添加一个数字 {% term entity %}
- 音调控制（配置，区域级别）
  - 低音和高音各添加一个数字 {% term entity %}
- 对白电平（配置，区域级别）
  - 设置对白相对于整体音量的音量
- 对白提升（配置，区域级别）
  - 设置对白在环绕声系统中的垂直位置
- DTS 对白控制（配置，区域级别）
  - 控制 DTS:X 内容中对白的音量

### 选择（select）实体

如果 MusicCast 设备支持，将添加以下实体：
- 调光器（配置，设备级别）
  - 设置显示屏亮度
- 环绕声解码器类型（配置，区域级别）
  - 如果声音程序设置为环绕声解码器，可在此选择解码器类型
- 睡眠（配置，区域级别）
  - 为设备设置睡眠定时器
- 均衡器模式（配置，区域级别）
  - 某些设备支持多种不同的均衡器模式
- 音调控制模式（配置，区域级别）
  - 某些设备支持多种不同的音调控制模式
- 链接音频延迟（配置，区域级别）
  - 某些设备允许用户选择是优先保持音频与视频同步，还是优先保持分组中已链接扬声器的音频
- 链接控制（配置，区域级别）
  - 某些设备支持分组的压缩音频
- 链接音频质量（配置，区域级别）
  - 设置分组扬声器的音频质量

### 开关（switch）实体

如果 MusicCast 设备支持，将添加以下实体：
- 扬声器 A（配置，设备级别）
  - 用于打开扬声器组 A 的开关
- 扬声器 B（配置，设备级别）
  - 用于打开扬声器组 B 的开关
- 派对模式（配置，设备级别）
  - 让所有区域播放与主区域相同的内容
- 低音扩展（配置，区域级别）
  - 将低音扩展到更多扬声器（在没有低音炮的配置中特别有用）
- 额外低音（配置，区域级别）
  - 似乎与低音扩展相同，但适用于其他设备
- 增强器（配置，区域级别）
  - 增强压缩音频格式
- 纯直通（配置，区域级别）
  - 让设备直接播放音频，不进行任何额外处理
- 自适应 DRC（配置，区域级别）
  - 调整高频和低频的音量，以在低音量下获得更好的音质

## 故障排除

本节记录了已知问题及其解决方法。

### 处理 UDP 消息时的错误

Yamaha MusicCast {% term integration %} 使用设备发送到 Home Assistant 的更新进行工作，而不是每隔几秒拉取所有信息。这些消息中没有错误纠正机制，因此只能处理 100% 正确的消息。每当出现损坏的消息时，Yamaha MusicCast 集成将更新所有设备信息并记录如下错误消息：
- `Received invalid message: <message>`
- `Received non UTF-8 compliant message: b'<binary>'`

如果您频繁收到这些错误，应首先尝试将 MusicCast 设备断电，等待 30 秒后重新通电。如果问题仍未解决，可以尝试使用 LAN 网线代替 WiFi 将设备连接到网络。
