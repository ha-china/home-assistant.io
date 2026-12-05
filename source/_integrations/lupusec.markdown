---
description: 将 Lupusec 家庭安防与 Home Assistant 集成的说明。
ha_release: 0.83
ha_domain: lupusec
---

**Lupus Electronics LUPUSEC** {% term integration %}（集成）允许用户集成其 Lupusec 报警控制面板，并最终集成所有已连接的传感器和其他设备。有关 LUPUS-Electronics 安防系统的更多信息，请访问其[网站](https://www.lupus-electronics.de)。

支持的设备：

- Lupusec XT1
- Lupusec XT2 Plus
- Lupusec XT3

以下设备由底层的 `lupupy` Python 库支持，并已集成到 Home Assistant 中。

- **报警控制面板**：显示报警状态，并控制布防、撤防和在家模式。
- **二进制传感器**：显示二进制传感器（binary sensor）的状态。支持门磁、窗磁、水浸和烟雾传感器。
- **开关**：关闭和打开您的 Lupus 电源开关。

{% include integrations/config_flow.md %}
