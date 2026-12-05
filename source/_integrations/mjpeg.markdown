---
description: 关于如何在 Home Assistant 中集成 IP 摄像头的说明。
ha_release: pre 0.7
ha_domain: mjpeg
---

**MJPEG IP Camera** {% term integration %} 集成允许您将支持以 MJPEG（Motion JPEG）流式传输视频的 IP 摄像头集成到 Home Assistant 中。

## 前提条件

要使用此集成，您至少需要知道摄像头的视频流 URL。如果您不知道，可以尝试在 [iSpy Camera Connection Database](https://www.ispyconnect.com/cameras) 中查找。

{% include integrations/config_flow.md %}

{% configuration_basic %}
MJPEG URL:
  description: 摄像头提供视频的 URL，例如 `http://192.168.1.21:2112/`
Still Image URL:
  description: 缩略图图片的 URL（如果摄像头支持该功能）。
Username:
  description: 访问摄像头的用户名。
Password:
  description: 访问摄像头的密码。
Verify SSL:
  description: 验证此摄像头的 SSL 证书。
{% endconfiguration_basic %}

此集成同时支持基本认证（basic）和摘要认证（digest），当使用用户名和密码时会自动检测使用哪种方式。

## MJPEG 和静态图片 URL 示例

- Blue Iris Cameras / Blue Iris Server:
  - MJPEG URL: `http://IP:PORT/mjpg/CAMERASHORTNAME/video.mjpeg`
  - Still Image URL: `http://IP:PORT/image/CAMERASHORTNAME`

- D-Link DCS-930L Wireless N 网络摄像头:
  - MJPEG URL: `http://IP/video/mjpg.cgi`
  - Still Image URL: `http://IP/image.jpg`

- D-Link DCS-933L Wireless N 网络摄像头:
  - MJPEG URL: `http://IP:PORT/video/mjpg.cgi`
  - Still Image URL: `http://IP:PORT/image/jpeg.cgi`

- OctoPrint (OctoPi):
  - MJPEG URL: `http://IP/webcam/?action=stream`
  - Still Image URL: `http://IP/webcam/?action=snapshot`

- 旧版 Foscam / wanscam
  - MJPEG URL: `http://IP:PORT/videostream.cgi`（640x480 分辨率请添加 `?resolution=32`，320x240 分辨率请添加 `?resolution=8`）
  - Still Image URL: `http://IP:PORT/snapshot.cgi`
