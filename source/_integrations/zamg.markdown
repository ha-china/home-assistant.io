---
description: 在 Home Assistant 中集成 GeoSphere Austria（前身为 ZAMG）的说明。
ha_release: 0.35
ha_domain: zamg
---

**GeoSphere Austria** {% term integration %} 使用奥地利气象服务 [GeoSphere Austria](https://www.geosphere.at) 发布的气象数据。

通过此集成（integration），可以获取奥地利境内多达 228 个不同 GeoSphere 气象站的数据。该集成使用 [datahub-api](https://dataset.api.hub.geosphere.at/v1/docs/index.html)。

{% include integrations/config_flow.md %}

目前 Home Assistant 支持以下设备类型：

- **天气（Weather）** - 显示当前温度、湿度、气压和风速，但不支持天气状况（conditions），而这是 `weather` 平台的一项关键功能。
- **[传感器](#sensor)**

## 传感器

此集成提供以下传感器：

|名称|描述|
|----|-----------|
|Temperature|温度，单位 °C|
|Temperature Average|平均温度，单位 °C|
|Humidity|湿度，单位 %|
|Dew Point|露点，单位 °C|
|Dew Point Average|平均露点，单位 °C|
|Pressure|站点气压，单位 hPa|
|Pressure at Sea Level|海平面气压，单位 hPa|
|Wind Speed|风速，单位 km/h|
|Top Wind Speed|最大风速，单位 km/h|
|Wind Bearing|风向，单位 °|
|Top Wind Bearing|最大风速时的风向，单位 °|
|Sun Last 10 Minutes|过去 10 分钟的日照时长，单位 秒|
|Precipitation|降水量，单位 mm|
|Snow|积雪，单位 cm|
|Global Radiation|过去 10 分钟的总辐射，单位 W/m²|

{% note %}
并非每个气象站都支持所有传感器。
{% endnote %}
