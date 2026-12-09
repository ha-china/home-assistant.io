---
description: 如何在 Home Assistant 中集成 Ambient Weather Network 气象站。
ha_release: 2024.5
ha_domain: ambient_network
---

**Ambient Weather Network** {% term integration %} 通过 [Ambient Weather Network](https://ambientweather.net) 获取本地气象站信息。

与 [Ambient Weather Station](/home-assistant/integrations/ambient_station/) 集成类似，此集成从各个气象站收集传感器数据。不过，与仅允许所有者获取其所拥有气象站数据的 [Ambient Weather Station](/home-assistant/integrations/ambient_station/) 集成不同，此集成直接从 [Ambient Weather Network](https://ambientweather.net) 拉取公开数据，无需 API 密钥，但数据集有所缩减（例如不包含室内传感器）。

{% include integrations/config_flow.md %}
