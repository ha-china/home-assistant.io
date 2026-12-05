---
description: 在 Home Assistant 中设置 Rollease Acmeda Automate 的说明。
ha_release: 0.111
ha_domain: acmeda
---

**Rollease Acmeda Automate** {% term integration %} 允许您通过 Rollease Acmeda Automate 集线器控制和监控窗帘。该集成直接与本地网络中的集线器通信，而不是通过云端或 RS-485 连接。设备以窗帘（cover）的形式进行监控和控制，并以传感器的形式监控电池状况。

## 支持的设备

- Automate Pulse Hub v1

{% include integrations/config_flow.md %}

## 多个集线器

多个集线器可以通过发现功能透明地协同工作，因此您无需进行任何特殊设置。

## 注意事项

如果集线器的 IP 地址发生变化，您需要重新将其注册到 Home Assistant。为避免这种情况，您可以在路由器上为集线器设置 DHCP 保留，使其始终拥有相同的 IP 地址。

该集成具有以下限制：

- 不支持同时具有位置和倾斜功能的窗帘。
- 该集成不使用集线器中配置的房间和场景，请改用 Home Assistant 中的等效功能。
