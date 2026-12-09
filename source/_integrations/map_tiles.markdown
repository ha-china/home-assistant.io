---
description: 为 Home Assistant 地图提供底图服务。
ha_release: 2026.9
ha_domain: map_tiles
---

**Map tiles** {% term integration %} 集成为 Home Assistant 地图背后的底图提供服务，例如 [地图仪表盘](/home-assistant/dashboards/dashboards/#map-dashboard) 和 [地图卡片](/home-assistant/dashboards/map/) 中显示的地图。它提供街道、地名以及其他地图图像，您的实体就显示在这些图像之上。

地图瓦片来自 [OpenStreetMap Foundation](https://osmfoundation.org/) 的瓦片服务器，并基于其贡献者提供的 OpenStreetMap 数据。此集成会代理这些请求，并在内存中缓存最近使用的瓦片，以提升性能，并帮助地图在上游或互联网短暂中断期间仍保持可用。

此集成由 Home Assistant 自动加载，无需任何配置。在无法显示详细地图的设备上（例如某些较旧的平板电脑），Home Assistant 会显示来自相同服务器的更简单的地图。

要更改地图的外观，例如其颜色或浅色与深色版本，请使用 [地图卡片](/home-assistant/dashboards/map/#card-settings) 的 **Map style** 和 **Theme mode** 设置。
