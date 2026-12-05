---
description: 在 Home Assistant 中集成摄像头代理的说明。
ha_release: 0.65
ha_domain: proxy
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Camera Proxy**（摄像头代理）{% term integration %} 允许您将另一个摄像头的输出通过后处理例程，并生成一个带有后处理输出的新摄像头。

当前的后处理支持对图像/MJPEG 进行缩放和/或裁剪，以及限制最大刷新率。

当前的代理功能旨在为较慢的网络连接减少摄像头带宽。

## 配置

要在您的安装中启用此摄像头，您必须首先在 Home Assistant 中配置一个可正常工作的现有摄像头。接下来，将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
camera:
  - platform: proxy
    entity_id: camera.<existingcamera>
    max_stream_width: 360
    max_image_width: 720
```

{% configuration %}
entity_id:
  description: 要进行后处理的另一个 Home Assistant 摄像头的 ID。
  required: true
  type: string
name:
  description: 此参数允许您覆盖摄像头的名称。
  required: false
  type: string
mode:
  description: 运行模式，`resize` 或 `crop`。
  required: false
  type: string
  default: resize
max_image_width:
  description: 从摄像头获取的单张图像的最大宽度（缩放处理时将保持宽高比）。
  required: false
  type: integer
max_image_height:
  description: 从摄像头获取的单张图像的最大高度，仅用于裁剪操作。如果未提供，默认使用原始高度。
  required: false
  type: integer
max_stream_width:
  description: 摄像头 MJPEG 流的最大宽度（缩放处理时将保持宽高比）。
  required: false
  type: integer
max_stream_height:
  description: 摄像头 MJPEG 流的最大高度，仅用于裁剪操作。如果未提供，默认使用原始高度。
  required: false
  type: integer
image_top:
  description: 用作裁剪操作起点的顶部（y）坐标。
  required: false
  type: integer
  default: 0
image_left:
  description: 用作裁剪操作起点的左侧（x）坐标。
  required: false
  type: integer
  default: 0
image_quality:
  description: 用于快照结果 JPEG 的质量级别。
  required: false
  type: integer
  default: 75
stream_quality:
  description: 用于结果 MJPEG 流的质量级别。
  required: false
  type: integer
  default: 75
image_refresh_rate:
  description: 生成连续图像快照之间的最短时间（秒）。
  required: false
  type: float
force_resize:
  description: 即使结果图像会占用比原始图像更多的带宽，也强制缩放图像。
  required: false
  type: boolean
  default: false
cache_images:
  description: 保留最后一张图像，并在摄像头无响应时重新发送。
  required: false
  type: boolean
  default: false
{% endconfiguration %}

## 示例

将两个摄像头代理与一个 Foscam 摄像头一起使用的示例：

```yaml
camera:
  - platform: foscam
    ip: 192.168.1.10
    username: foscam_camera
    password: camera_password
    name: mycamera
  - platform: proxy
    entity_id: camera.mycamera
    max_stream_width: 360
    max_image_width: 480
    image_refresh_rate: 5.0
  - platform: proxy
    entity_id: camera.mycamera
    name: My cropped camera
    mode: crop
    max_image_width: 480
    max_image_height: 320
    max_stream_width: 480
    max_stream_height: 320
    image_left: 100
```
