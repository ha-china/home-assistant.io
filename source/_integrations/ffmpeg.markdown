---
description: 关于如何在 Home Assistant 中集成 FFmpeg 的说明。
ha_release: 0.29
ha_domain: ffmpeg
---

**FFmpeg** {% term integration %} 允许其他 Home Assistant 集成处理视频和音频流。

此集成支持 3.0.0 及以上所有版本的 FFmpeg。如果您运行 Home Assistant Operating System 或使用 Home Assistant Container，则已为您预装。在其他所有情况下，请确保您的系统上已安装 FFmpeg。

## 配置

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
ffmpeg:
```

{% configuration %}
ffmpeg_bin:
  description: "`ffmpeg` 二进制文件的名称或路径。"
  required: false
  default: "`ffmpeg`"
  type: string
{% endconfiguration %}

### 故障排除

在大多数情况下，`ffmpeg` 会自动检测读取视频或音频流或文件所需的所有选项。但在极少数情况下，您可能需要设置一些选项来帮助 `ffmpeg`。

首先，在 Home Assistant 之外检查您的流是否可以由 `ffmpeg` 播放（使用选项 `-an` 或 `-vn` 来禁用视频或音频流）：

```bash
ffmpeg -i INPUT -an -f null -
```

现在您应该能够看到出了什么问题。以下列表包含一些常见问题及解决方案：

- `[rtsp @ ...] UDP timeout, retrying with TCP`：您需要在配置中设置 RTSP 传输方式：`input: -rtsp_transport tcp -i INPUT`
- `[rtsp @ ...] Could not find codec parameters for stream 0 (Video: ..., none): unspecified size`：FFmpeg 需要更多数据或时间来进行自动检测（默认为 5 秒）。您可以设置 `analyzeduration` 和/或 `probesize` 选项，尝试给 FFmpeg 更多的余地。如果找到了所需的值，可以这样设置：`input: -analyzeduration xy -probesize xy -i INPUT`。更多信息请参见[这里](https://www.ffmpeg.org/ffmpeg-formats.html#Description)。

#### USB 摄像头

`INPUT` 需要一个有效的源。USB 摄像头是测试视频设置的简便方法。例如，要获取连接到系统的所有可用 USB 摄像头，可以在 Linux 机器上使用 v4l2 工具。

```bash
$ v4l2-ctl --list-devices
UVC Camera (046d:0825) (usb-0000:00:14.0-1):
  /dev/video1

Integrated Camera (usb-0000:00:14.0-10):
  /dev/video0
```

使用您的 USB 设备 `/dev/video1` 录制测试视频：

```bash
$ ffmpeg -i /dev/video1 -codec:v libx264 -qp 0 lossless.mp4
[...]
Input #0, video4linux2,v4l2, from '/dev/video1':
  Duration: N/A, start: 43556.376974, bitrate: 147456 kb/s
    Stream #0:0: Video: rawvideo (YUY2 / 0x32595559), yuyv422, 640x480, 147456 kb/s, 30 fps, 30 tbr, 1000k tbn, 1000k tbc
[...]
Output #0, mp4, to 'lossless.mp4':
  Metadata:
    encoder         : Lavf57.41.100
    Stream #0:0: Video: h264 (libx264) ([33][0][0][0] / 0x0021), yuv422p, 640x480, q=-1--1, 30 fps, 15360 tbn, 30 tbc
    Metadata:
      encoder         : Lavc57.48.101 libx264
    Side data:
      cpb: bitrate max/min/avg: 0/0/0 buffer size: 0 vbv_delay: -1
Stream mapping:
  Stream #0:0 -> #0:0 (rawvideo (native) -> h264 (libx264))
Press [q] to stop, [?] for help
frame=  223 fps= 40 q=-1.0 Lsize=   16709kB time=00:00:07.40 bitrate=18497.5kbits/s dup=58 drop=0 speed=1.32x
```

{% include integrations/actions.md %}

## FFmpeg 自动化示例

通过 FFmpeg 动作，您可以决定 FFmpeg 移动和噪声传感器何时分析其流。

{% include docs/paste_yaml_tip.md %}

### 自动化：离开时开始移动分析

当您离开家时，您想了解车道摄像头上的移动情况。此自动化会在您离开时启动 FFmpeg 移动传感器。

- **触发器**：离开地理区域（zone）
  - **目标**：您
  - **地理区域**：Home
- **动作**：FFmpeg: Start
  - **实体**：车道移动（`binary_sensor.driveway_motion`）

{% details "YAML example for starting motion analysis when you leave" %}

{% example %}
automation: |
  alias: "Start driveway motion analysis when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: ffmpeg.start
      data:
        entity_id: binary_sensor.driveway_motion
{% endexample %}

{% enddetails %}

### 自动化：到家时停止移动分析

当您在家时，不需要来自车道摄像头的移动警报。停止传感器还可以节省 FFmpeg 占用的处理能力。

- **触发器**：进入地理区域（zone）
  - **目标**：您
  - **地理区域**：Home
- **动作**：FFmpeg: Stop
  - **实体**：车道移动（`binary_sensor.driveway_motion`）

{% details "YAML example for stopping motion analysis when you get home" %}

{% example %}
automation: |
  alias: "Stop driveway motion analysis when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: ffmpeg.stop
      data:
        entity_id: binary_sensor.driveway_motion
{% endexample %}

{% enddetails %}
