---
description: 将 Prosegur 智能报警系统集成到 Home Assistant 的说明。
ha_release: 2021.8
ha_domain: prosegur
---

将 [Prosegur](https://www.prosegur.com/) 智能报警系统集成到 Home Assistant。

Prosegur 是一家在伊比利亚半岛、南美和南非提供入侵防护与检测系统的公司，以保障您住宅的安全。

Prosegur 拥有一系列可通过云服务远程控制的联网报警系统。本集成通过该云服务的 API 接入，提供与其移动应用类似的功能。

目前 Home Assistant 中支持以下设备类型：
- 报警器
- 摄像头

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}
