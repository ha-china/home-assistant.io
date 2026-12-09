---
description: 将 Instituto Geográfico Nacional Sismología（地震）Feed 源集成到 Home Assistant 的说明。
ha_release: 0.92
ha_domain: ign_sismologia
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**IGN Sismología** {% term integration %} 可让你集成由西班牙 [Instituto Geográfico Nacional](https://www.ign.es/) 提供的 GeoRSS 源，其中包含伊比利亚半岛和加那利群岛地震等地震事件的信息。它会从源中检索事件，并按与 Home Assistant 位置的距离筛选后显示这些事件的信息。

每次从源更新时，实体都会自动生成、更新和移除。每个实体都定义纬度和经度，并会自动显示在默认地图上，或通过定义源 `ign_sismologia` 显示在地图卡片上。以公里为单位的距离可作为每个实体的状态使用。

<p class='img'>
  <img src='/home-assistant/images/screenshots/ign-sismologia-feed-map.png' />
</p>

数据每 5 分钟更新一次。

## 配置

要集成 IGN Sismología 源，请将以下行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: ign_sismologia
```

{% configuration %}
minimum_magnitude:
  description: 要包含的地震最小震级。
  required: false
  type: float
  default: 0.0
radius:
  description: 以 Home Assistant 坐标为中心、包含地震事件的半径（公里）。
  required: false
  type: float
  default: 50.0
latitude:
  description: 用于考虑事件范围的坐标纬度。
  required: false
  type: string
  default: 在 `configuration.yaml` 中定义的纬度
longitude:
  description: 用于考虑事件范围的坐标经度。
  required: false
  type: string
  default: 在 `configuration.yaml` 中定义的经度
{% endconfiguration %}


## 状态属性

除标准属性外，每个实体还提供以下状态属性：

| 属性             | 描述                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------- |
| latitude         | 地震的纬度。                                                                                                          |
| longitude        | 地震的经度。                                                                                                          |
| source           | `ign_sismologia`，可与 `geo_location` 自动化触发器配合使用。                                                          |
| external_id      | 源中用于标识该地震的外部 ID。                                                                                         |
| title            | 来自源的原始标题。                                                                                                    |
| region           | 事件附近具名地理区域的文本描述。                                                                                      |
| magnitude        | 报告的地震震级。                                                                                                      |
| publication_date | 此事件发生的日期和时间。                                                                                              |
| image_url        | 源中提供的地图 URL，用于标记事件位置。例如可用于通知中。                                                              |


## 完整配置

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: ign_sismologia
    radius: 100
    minimum_magnitude: 2.0
    latitude: 37.39
    longitude: -5.99
```
