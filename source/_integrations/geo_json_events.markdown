---
description: 关于如何将 GeoJSON 数据源集成到 Home Assistant 的说明。
ha_release: 0.79
ha_domain: geo_json_events
---

**GeoJSON** {% term integration %}（集成）允许您从 GeoJSON 数据源中摄取事件。它会从数据源中检索事件，并显示按与 Home Assistant 位置的距离过滤后的事件信息。
GeoJSON 数据源中的所有条目都必须定义一个 `geometry`，通常是一个包含地理坐标的点或多边形。此外，该平台会在条目的 `properties` 中查找 `title` 键，并将其用作实体的名称。

每次从 GeoJSON 数据源更新时，实体都会自动生成、更新和删除。每个实体都定义了纬度和经度，并会自动显示在地图上。以公里为单位的距离可作为每个实体的状态。

数据每 5 分钟更新一次。

{% include integrations/config_flow.md %}

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性        | 描述                                                                                |
|-------------|-------------------------------------------------------------------------------------|
| latitude    | 事件的纬度。                                                                        |
| longitude   | 事件的经度。                                                                        |
| source      | `geo_json_events`，可与 `geo_location` 自动化触发器配合使用。                       |
| external_id | 数据源中用于标识该事件的外部 ID。                                                   |
