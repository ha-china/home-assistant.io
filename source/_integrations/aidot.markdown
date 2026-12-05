---
description: 将 AiDot Wi-Fi 灯与 Home Assistant 集成的说明。
ha_release: 2026.6
ha_domain: aidot
---

[AiDot](https://www.aidot.com/) {% term integration %} 集成允许您使用 Home Assistant 控制 Wi-Fi 灯。

## 支持的设备

- A19
- BR30

## 前提条件

- 您的设备需要先通过官方 AiDot 应用添加到您的账户。
- 仅支持使用用户名和密码登录。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Country:
  description: "您登录 AiDot 应用时使用的国家/地区。"
Username:
  description: "您登录 AiDot 应用时使用的用户名。"
Password:
  description: "您登录 AiDot 应用时使用的密码。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每个设备添加一个灯实体。

### 灯

所有灯均支持开启和关闭，以及调节亮度。

根据设备的不同，还可能提供以下功能：

- **色温**：以开尔文为单位调节白光的冷暖。支持的范围因设备而异（例如，2700 K 至 6500 K）。
- **RGBW 颜色**：使用红、绿、蓝和白通道调节颜色。支持 RGBW 的设备也支持色温控制。

## 数据更新

- 成功登录后，集成会从 AiDot 云端检索设备列表。
- 初次检索到设备列表后，集成每 6 小时检查一次云端，并处理任何新增或删除。
- 集成会与每个设备保持持久的 TCP 连接，并在设备状态发生变化时接收实时状态更新。

## 移除集成

{% include integrations/remove_device_service.md %}
