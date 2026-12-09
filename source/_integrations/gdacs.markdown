---
description: 将全球灾害预警与协调系统（GDACS）信息源集成到 Home Assistant 的说明。
ha_release: 0.106
ha_domain: gdacs
---

**GDACS** {% term integration %} 集成让您可以使用由 [GDACS](https://www.gdacs.org/) 提供的 GeoRSS 信息源，其中包含全球重大干旱、地震、洪水、热带气旋、海啸和火山活动的信息。
它会从信息源获取警报，并根据与 Home Assistant 位置的距离进行筛选后显示这些警报的信息。
筛选条件在配置中设置，包括类别、半径（公里或英里，取决于 Home Assistant 中设置的单位系统）、纬度和经度。

实体会随着信息源的每次更新自动生成、更新和删除。每个实体都定义了纬度和经度，会自动显示在默认地图上，或者通过定义来源 `gdacs` 显示在地图卡片上。距离作为每个实体的状态提供，并转换为所配置的单位系统（公里或英里）。

<p class='img'>
  <img src='/home-assistant/images/screenshots/gdacs-alerts-feed-map.png' />
</p>

数据每 5 分钟更新一次。

{% note %}

本集成使用的资料由[全球灾害预警与协调系统（GDACS）](https://www.gdacs.org/)——联合国与欧盟委员会之间的合作框架——根据 [Creative Commons Attribution 4.0 International (CC BY 4.0) 许可协议](https://creativecommons.org/licenses/by/4.0/)提供。
这些资料仅为了在 Home Assistant 中展示而进行了修改。
更多信息请参阅[创建者的免责声明和使用条款](https://www.gdacs.org/About/termofuse.aspx)。

{% endnote %}

{% include integrations/config_flow.md %}

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性        | 描述 |
|------------------|-------------|
| latitude         | 警报位置的纬度。 |
| longitude        | 警报位置的经度。 |
| source           | `gdacs`，可与 `geo_location` 自动化触发器配合使用。 |
| external_id      | 信息源中用于标识警报的外部 ID。 |
| title            | 此条目的标题。 |
| description      | 此条目的描述。 |
| event type       | 此警报对应的事件类型（干旱、地震、洪水、热带气旋、海啸、火山）。 |
| alert level      | 警报级别（红色、橙色、绿色）。 |
| country          | 警报适用的国家。 |
| duration in week | 警报持续的整周数（仅在超过一周时显示）。 |
| from date        | 此警报开始的日期和时间。 |
| to date          | 此警报结束的日期和时间（如果仍在进行中则为当前时间）。 |
| population       | 受影响人口。 |
| severity         | 警报的严重程度。 |
| vulnerability    | 脆弱性评分（文本或数字）。 |

某些属性值取决于具体情境，不同事件类型之间的值可能无法直接比较。

## 传感器

本集成会自动创建一个传感器，显示当前由本集成管理的实体数量。此外，该传感器还具有一些实用的属性，用于指示从信息源获取的数据的时效性。

<p class='img'>
  <img src='/home-assistant/images/screenshots/gdacs-alerts-sensor.png' />
</p>

| 属性              | 描述 |
|------------------------|-------------|
| status                 | 上次从信息源更新的状态（"OK" 或 "ERROR"）。  |
| last update            | 上次从信息源更新的时间戳。  |
| last update successful | 上次从信息源成功更新的时间戳。  |
| last timestamp         | 信息源中最新条目的时间戳。  |
| created                | 上次更新期间创建的实体数量（可选）。  |
| updated                | 上次更新期间更新的实体数量（可选）。  |
| removed                | 上次更新期间移除的实体数量（可选）。  |
