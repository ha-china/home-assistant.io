---
description: 如何将 OpenGarage.io 设备与 Home Assistant 集成的说明。
ha_release: 0.44
ha_domain: opengarage
---

**OpenGarage** {% term integration %} 让你可以通过 Home Assistant 控制开源的 [OpenGarage.io](https://opengarage.io/) 设备。

在受支持的设备上，该集成还提供一个用于控制车库门开启器灯光的灯实体（entity）。只有当 OpenGarage 报告支持灯光时，才会创建该灯实体。

{% include integrations/config_flow.md %}
