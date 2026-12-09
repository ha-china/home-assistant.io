---
description: 如何将 GeoNet New Zealand Quakes 数据源集成到 Home Assistant 的说明。
ha_release: 0.98
ha_domain: geonetnz_quakes
---

**GeoNet NZ Quakes** {% term integration %} 集成让您可以使用新西兰 [GeoNet](https://www.geonet.org.nz/) 提供的 GeoJSON 数据源，其中包含过去 7 天内新西兰区域发生的地震信息。它会从数据源中获取事件，并根据与 Home Assistant 位置的距离进行筛选，显示这些事件的信息。

实体会随着数据源的每次更新自动生成、更新和删除。每个实体都定义了纬度和经度，会自动显示在默认地图上，或者通过定义来源 `geonetnz_quakes` 显示在地图卡片上。距离作为每个实体的状态提供，并转换为 Home Assistant 中配置的单位（公里或英里）。

<p class='img'>
  <img src='/home-assistant/images/screenshots/geonetnz-quakes-feed-map.png' />
</p>

数据每 5 分钟更新一次。

{% note %}

本集成使用的素材根据[知识共享署名 3.0 新西兰许可协议（Creative Commons Attribution 3.0 New Zealand, CC BY 3.0 NZ）](https://creativecommons.org/licenses/by/3.0/nz/)提供。仅出于在 Home Assistant 中展示素材的目的对其进行了修改。更多信息请参阅[创建者的免责声明](https://www.geonet.org.nz/disclaimer)和[数据政策](https://www.geonet.org.nz/policy)。

我们感谢新西兰 GeoNet 项目及其赞助方 EQC、GNS Science 和 LINZ 提供本集成中使用的数据/图像。

{% endnote %}

{% include integrations/config_flow.md %}

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性        | 描述 |
|-------------|-------------|
| latitude    | 地震的纬度。  |
| longitude   | 地震的经度。 |
| source      | `geonetnz_quakes`，可与 `geo_location` 自动化触发器配合使用。 |
| external_id | 数据源中用于标识地震的外部 ID。 |
| title       | 此条目的标题。 |
| mmi         | 在新西兰区域内距最近地点计算出的 MMI 震动强度。
| magnitude   | 地震的概算震级。 |
| depth       | 地震的深度（公里）。 |
| time        | 地震的发震日期和时间。 |
| locality    | 到最近地点的距离和方向。 |
| quality     | 此信息的质量：best、good、caution、deleted。 |

报告的 MMI 可能低于请求的最小 MMI。本集成将请求的 MMI 值传递给数据源，并显示获取到的所有条目，不再按 MMI 进行进一步筛选。

## 传感器

本集成会自动创建一个传感器，显示当前由本集成管理的实体数量。此外，该传感器还具有一些有用的属性，用于指示从数据源获取的数据的时效性。

<p class='img'>
  <img src='/home-assistant/images/screenshots/geonetnz-quakes-sensor.png' />
</p>

| 属性                   | 描述 |
|------------------------|-------------|
| status                 | 上次从数据源更新的状态（"OK" 或 "ERROR"）。  |
| last update            | 上次从数据源更新的时间戳。  |
| last update successful | 上次从数据源成功更新的时间戳。  |
| last timestamp         | 数据源中最新条目的时间戳。  |
| created                | 上次更新期间创建的实体数量（可选）。  |
| updated                | 上次更新期间更新的实体数量（可选）。  |
| removed                | 上次更新期间移除的实体数量（可选）。  |

## 完整配置

```yaml
# Example configuration.yaml entry
geonetnz_quakes:
  radius: 100
  mmi: 4
  minimum_magnitude: 4.5
  latitude: -41.2
  longitude: 174.7
```
