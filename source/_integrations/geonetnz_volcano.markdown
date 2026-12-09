---
description: 如何将 GeoNet 新西兰火山警报级别信息源集成到 Home Assistant 的说明。
ha_release: 0.103
ha_domain: geonetnz_volcano
---

**GeoNet NZ Volcano** {% term integration %}（集成）允许您使用新西兰 [GeoNet](https://www.geonet.org.nz/) 提供的 GeoJSON 信息源，其中包含新西兰地区火山的相关信息。
它会根据与 Home Assistant 位置的距离进行筛选，显示这些火山的信息。

实体（entity）会在每次从信息源更新时自动生成并更新。每个实体将[火山警报级别](https://www.geonet.org.nz/about/volcano/val)定义为其状态。火山的纬度和经度作为属性（attribute）包含在内，以便自动显示在默认地图上。

数据每 5 分钟更新一次。

<p class='img'>
  <img src='/home-assistant/images/integrations/geonetnz_volcano/map.png' />
</p>

<p class='img'>
  <img src='/home-assistant/images/integrations/geonetnz_volcano/sensor.png' />
</p>

{% note %}
本集成所使用的素材根据[知识共享署名 3.0 新西兰许可协议（Creative Commons Attribution 3.0 New Zealand, CC BY 3.0 NZ）](http://creativecommons.org/licenses/by/3.0/nz/)提供。
对其进行修改仅出于在 Home Assistant 中展示该素材的目的。
更多信息请参阅[创作者的免责声明](https://www.geonet.org.nz/disclaimer)和[数据政策](https://www.geonet.org.nz/policy)。

我们感谢新西兰 GeoNet 项目及其赞助方 EQC、GNS Science 和 LINZ 为本集成提供的数据/图像。
{% endnote %}

{% include integrations/config_flow.md %}

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性              | 描述 |
|------------------------|-------------|
| latitude               | 火山的纬度。  |
| longitude              | 火山的经度。 |
| external_id            | 信息源中用于标识火山的外部 ID。 |
| activity               | 火山活动。 |
| hazards                | 最可能发生的灾害。 |
| distance               | 到 Home Assistant 位置的距离（单位为公里或英里）。 |
| last update            | 上次从信息源更新的时间戳。  |
| last update successful | 上次从信息源成功更新的时间戳。  |
