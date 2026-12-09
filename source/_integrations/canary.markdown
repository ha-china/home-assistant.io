---
description: 将您的 Canary 设备集成到 Home Assistant 的说明。
ha_release: '0.60'
ha_domain: canary
---

**Canary** {% term integration %} 允许您将 [Canary](https://canary.is) 设备集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- 报警
- [摄像头](#camera)
- [传感器](#sensor)

{% include integrations/config_flow.md %}

加载后，您的前端将拥有以下实体：

- 每个摄像头一个由移动触发的摄像头图像。
- 每个位置一个报警控制面板。
- 每个摄像头一个报告温度的传感器。
- 每个摄像头一个报告湿度的传感器。
- 每个摄像头一个报告空气质量的传感器。

## 摄像头

`canary` 摄像头平台允许您在 Home Assistant 中观看 [Canary](https://canary.is) 摄像头的实时视频流。这需要已配置 [`ffmpeg` 集成](/home-assistant/integrations/ffmpeg/)。

设置好 [Canary 集成](/home-assistant/integrations/canary/)后，您的 [Canary](https://canary.is) 摄像头应会自动显示。

## 传感器

`canary` 传感器平台允许您将 [Canary](https://canary.is) 设备的传感器集成到 Home Assistant 中。

要将 `canary` 传感器添加到您的安装中，请按照上述说明操作。

加载后，您将看到以下传感器：

- 每个摄像头一个报告温度的传感器。
- 每个摄像头一个报告湿度的传感器。
- 每个摄像头一个报告空气质量的传感器。
