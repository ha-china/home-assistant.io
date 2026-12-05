---
description: 有关如何集成基于 FFmpeg 的噪声二进制传感器的说明
ha_release: 0.27
ha_domain: ffmpeg_noise
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**FFmpeg Noise** {% term integration %} 集成允许您在 Home Assistant 中将任何视频或音频源与 [FFmpeg](https://www.ffmpeg.org/) 一起用于各种传感器。

{% note %}

如果 `ffmpeg` 进程中断，传感器将变为不可用。要控制传感器的 FFmpeg 进程，请使用 `ffmpeg.start`、`ffmpeg.stop` 和 `ffmpeg.restart` 动作。

{% endnote %}

## 配置

要在您的安装中添加带有噪声检测的 FFmpeg，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: ffmpeg_noise
    input: FFMPEG_SUPPORTED_INPUT
```

{% configuration %}
input:
  description: 与 FFmpeg 兼容的输入文件、流或源。
  required: true
  type: string
name:
  description: 覆盖您摄像头的名称。
  required: false
  type: string
initial_state:
  description: 随 Home Assistant 一起启动 FFmpeg。
  required: false
  type: boolean
  default: true
peak:
  description: 检测噪声的阈值，单位为 dB。0 表示非常响亮，-100 表示很低。
  required: false
  type: integer
  default: -30
duration:
  description: 噪声超过峰值多长时间才会触发状态。
  required: false
  type: integer
  default: 1
reset:
  description: 在没有新的噪声超过峰值后重置状态的时间。
  required: false
  type: integer
  default: 20
extra_arguments:
  description: 传递给 `ffmpeg` 的额外选项，例如音频频率过滤。
  required: false
  type: string
output:
  description: 允许您将此传感器的音频输出发送到 Icecast 服务器或其他 FFmpeg 支持的输出，例如，在状态触发后通过 Sonos 进行流媒体播放。
  required: false
  type: string
{% endconfiguration %}

要试验这些值：

```bash
ffmpeg -i YOUR_INPUT -vn -filter:a silencedetect=n=-30dB:d=1 -f null -
```

### 故障排除

#### 一段时间后无响应

如果噪声传感器变得无响应，请确保配置中包含 `extra_arguments: -nostats`。

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: ffmpeg_noise
    input: FFMPEG_SUPPORTED_INPUT
    extra_arguments: -nostats
```
