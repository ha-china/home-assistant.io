---
description: 在 Home Assistant 中集成 National Weather Service 数据的说明。
ha_release: 0.99
ha_domain: nws
---

**NWS** {% term integration %} 使用 [National Weather Service](https://www.weather.gov) Web API 作为您所在位置气象数据的来源。

{% include integrations/config_flow.md %}

根据 [API 文档](https://www.weather.gov/documentation/services-web-api/)，API 密钥需要一个字符串，并且建议在字符串中包含一个电子邮件地址。

提供 METAR 站点代码是可选的，如果不提供，将选择距离经纬度最近的站点。如果未提供站点，附近站点的列表将以 `DEBUG` 级别打印到日志中。站点也可以在 [NOAA 网站](https://www.cnrfc.noaa.gov/metar.php)上查找。只有三个字符的代码，例如 `ADW`，应加上字母 K 前缀，即 `KADW`。

配置中的每个条目都会创建一个天气实体。每小时和白天/夜间预报通过 [`weather.get_forecasts` 动作](/home-assistant/integrations/weather#action-weatherget_forecasts)提供。每个预报所提供的时间是该预报的开始时间。配置后还会创建传感器作为已禁用的实体，用户可以启用它们。

{% include integrations/actions.md %}

## 详情

有关 API 的详细信息，请参阅 [NWS API 文档](https://www.weather.gov/documentation/services-web-api)。数据检索使用了 [pynws](https://github.com/MatthewFlamm/pynws) 库。
