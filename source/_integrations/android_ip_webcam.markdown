---
description: 将 Android 设备作为 IP 网络摄像头连接到 Home Assistant
ha_release: '0.40'
ha_domain: android_ip_webcam
---

**Android IP Webcam** {% term integration %} 与 Android IP Webcam 连接，可将任何 Android 手机或平板电脑变成具有多种查看选项的网络摄像头。

该 {% term integration %} 被设置为 MJPEG 摄像头，所有设置都以开关形式置于 Home Assistant 中。你还可以集成该应用所暴露的传感器。如果你有多部手机，可以在一个列表中使用所有选项。

目前 Home Assistant 中支持以下 {% term device %} 类型：

- 二元传感器
- 摄像头
- 传感器
- 开关

## 设置

下载 [Android IP Webcam 应用](https://play.google.com/store/apps/details?id=com.pas.webcam) 并启动该应用。当你按下“Start Server”时，它将开始从你的手机传输视频，设备的 IP 地址将显示在屏幕上。

{% include integrations/config_flow.md %}

{% note %}
如果你希望在 Home Assistant 中查看传感器状态，需要在 Android 应用中启用日志记录（`Data logging` > `Enable data logging`）。在此启用之前，{% term sensor %} 的 {% term states %} 会保持为 `unknown`。
{% endnote %}
