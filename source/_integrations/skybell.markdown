---
description: 关于如何在 Home Assistant 中集成您的 Skybell HD 设备的说明。
ha_release: 0.56
ha_domain: skybell
---

**SkyBell** {% term integration %} 允许您将 [Skybell.com](http://www.skybell.com/) 门铃集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](/home-assistant/integrations/skybell/#binary-sensor)
- [摄像头](/home-assistant/integrations/skybell/#camera)
- [灯](/home-assistant/integrations/skybell/#light)
- [传感器](/home-assistant/integrations/skybell/#sensor)
- [开关](/home-assistant/integrations/skybell/#switch)

目前此平台仅支持 SkyBell HD。

{% include integrations/config_flow.md %}

## 集成实体

### 二进制传感器

每个添加的配置条目都会创建以下二进制传感器：

- **按钮**：当门铃按钮被按下时。
- **运动**：当检测到运动时。

## 摄像头

有两种可用的摄像头类型："Avatar"（默认类型）显示 SkyBell 头像图像，并会定期更新为最新图像。另一种类型是 "Activity"，显示摄像头捕获的最新事件（运动、门铃或按需）的快照。

### 灯

灯支持开关和 RGB 颜色。

### 传感器

- **Chime Level**：室外铃声音量级别。（0 表示关闭）

### 开关

- **Do Not Disturb**：禁用室内铃声。
- **Motion Sensor**：打开/关闭运动感应。（启用此项会将应用内通知重置为开启）
