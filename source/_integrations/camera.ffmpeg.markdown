---
title: "FFmpeg 摄像头"
description: "如何在 Home Assistant 中通过 FFmpeg 将视频源集成为摄像头的说明。"
ha_release: 0.26
ha_iot_class: Local Polling
ha_domain: ffmpeg
---

**FFmpeg 摄像头**{% term integration %}允许您通过 [FFmpeg](https://www.ffmpeg.org/) 将任何视频源作为 Home Assistant 中的摄像头使用。该视频源必须支持多个同时读取，因为对于每个并发的 Home Assistant 用户，每 10 秒都会建立一条到源的连接。通常这应该不成问题。

## 配置

要在您的安装中启用 FFmpeg 视频源，您必须首先配置 [FFmpeg 集成](/home-assistant/integrations/ffmpeg/)，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
camera:
  - platform: ffmpeg
    input: FFMPEG_SUPPORTED_INPUT
```

{% configuration %}
input:
  description: 与 FFmpeg 兼容的输入文件、流或视频源。
  required: true
  type: string
name:
  description: 覆盖摄像头的名称。
  required: false
  type: string
extra_arguments:
  description: 传递给 `ffmpeg` 的额外选项，例如图像质量或视频滤镜选项。
  required: false
  type: string
  default: "-pred 1"
{% endconfiguration %}

### 图像质量

您可以使用 [`extra_arguments`](https://www.ffmpeg.org/ffmpeg-codecs.html#jpeg2000) `-q:v 2-32` 控制图像质量，或使用无损选项 `-pred 1`。默认为无损。

如果此传感器出现问题，请参阅[故障排除部分](/home-assistant/integrations/ffmpeg/#troubleshooting)。
