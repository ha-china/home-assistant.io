---
description: 将 NSW Rural Fire Service Incidents（新南威尔士州乡村消防局事件）源集成到 Home Assistant 的说明。
ha_release: 0.81
ha_domain: nsw_rural_fire_service_feed
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**NSW Rural Fire Service Incidents** {% term integration %}（集成）可让您集成由 [NSW Rural Fire Service](https://www.rfs.nsw.gov.au/fire-information/fires-near-me) 提供的 GeoJSON 源，其中包含有关丛林火灾、草地火灾、危险物品削减（hazard reductions）等的信息。它会从源中检索事件，并根据与 Home Assistant 位置的距离进行筛选，显示这些事件的信息。

<p class='img'>
  <img src='/home-assistant/images/screenshots/nsw-rural-fire-service-feed-entities.png' />
</p>

实体（entity）会在每次从源更新时自动生成、更新和删除。每个实体都定义了纬度和经度，并会自动显示在地图上。以公里为单位的距离可作为每个实体的状态（state）。

<p class='img'>
  <img src='/home-assistant/images/screenshots/nsw-rural-fire-service-feed-map.png' />
</p>

例如，您可以使用实体的信息，根据火灾事件的接近程度和严重程度来触发动作。如果您的所在区域发生火灾，您可以设置自动化（automation）来关闭窗户、启动洒水装置，或提醒自己清理排水沟。

数据每 5 分钟更新一次。

## 配置

要集成 NSW Rural Fire Service Incidents 源，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: nsw_rural_fire_service_feed
```

{% configuration %}
radius:
  description: 以 Home Assistant 坐标为中心、包含事件的距离范围（公里）。
  required: false
  type: float
  default: 20.0
categories:
  description: 源中找到的事件类别名称列表。只有匹配其中任一类别的源事件才会被包含。有效类别为 'Emergency Warning'、'Watch and Act'、'Advice'、'Not Applicable'。
  required: false
  type: list
  default: 无。任何事件无论其类别如何都会被包含。
latitude:
  description: 作为事件考虑范围中心的坐标纬度。
  required: false
  type: string
  default: 在您的 `configuration.yaml` 中定义的纬度
longitude:
  description: 作为事件考虑范围中心的坐标经度。
  required: false
  type: string
  default: 在您的 `configuration.yaml` 中定义的经度
{% endconfiguration %}

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性               | 描述                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| latitude           | 事件的纬度。                                                                       |
| longitude          | 事件的经度。                                                                      |
| source             | `nsw_rural_fire_service_feed`，可与 `geo_location` 自动化触发器配合使用。 |
| external_id        | 源中用于标识该事件的外部 ID。                          |
| category           | 'Emergency Warning'、'Watch and Act'、'Advice'、'Not Applicable' 之一。                        |
| location           | 事件发生地点的详细信息。                                             |
| publication_date   | 此事件最后一次更新的日期和时间。                                              |
| council_area       | 此事件发生的市政区（council area）。                                                |
| status             | 'Under Control'、'Being Controlled'、'Out of Control' 之一。                                   |
| type               | 事件类型，例如 'Bush Fire'、'Grass Fire' 或 'Hazard Reduction'。                     |
| fire               | 如果此事件是火灾则为 `True`，否则为 `False`。                                           |
| size               | 面积（公顷）                                                                                 |
| responsible_agency | 负责此事件的机构。                                                           |

## 高级配置示例

根据您个人面临的丛林火灾风险情况，您可能需要调整半径，并定义您真正感兴趣的火灾警告类别。

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: nsw_rural_fire_service_feed
    entity_namespace: "nsw_fire_service_feed"
    radius: 10
    categories:
      - 'Emergency Warning'
      - 'Watch and Act'
      - 'Advice'
```
