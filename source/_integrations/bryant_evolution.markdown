---
description: 关于如何使用 System Access Module 集成 Bryant Evolution HVAC 系统的说明。
featured: false
ha_release: 2024.8
ha_domain: bryant_evolution
---

**Bryant Evolution** {% term integration %}（集成）可让您控制 Bryant Evolution HVAC 系统。

## 前提条件

- 需要将 System Access Module 连接到 HVAC 系统（例如 Bryant SYSTXBBRCT01）。

安装步骤：

1. 将 System Access Module 连接到运行 Home Assistant 的设备，例如使用 RS-232 转 USB 适配器。
2. 在 Home Assistant 中安装 Bryant Evolution 集成，并传入设备所连接的串口名称（例如 `/dev/ttyUSB0`）

{% include integrations/config_flow.md %}
