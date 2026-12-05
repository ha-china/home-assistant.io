---
description: 如何将 Flo by Moen 集成到 Home Assistant 的说明。
ha_domain: flo
ha_release: 0.115
---

**Flo** {% term integration %} 将 [Flo by Moen 智能断水阀](https://www.moen.com/flo) 集成到 Home Assistant 中。

目前 Home Assistant 中支持以下设备类型：

- **二进制传感器**：报告是否存在任何警报。
- **传感器**：报告设备的系统模式、水流量、温度、水压和每日用水量。
- **开关**：允许您打开和关闭断水设备上的阀门。

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}
