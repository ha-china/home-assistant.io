---
description: 将 Arve 集成到 Home Assistant 的说明
ha_release: '2024.5'
ha_domain: arve
---

**Arve** {% term integration %} 提供监测真实空气质量数据的功能，数据来自您的 [Arve](https://www.arveair.com) 设备的测量结果。

{% include integrations/config_flow.md %}

要为 Arve 设备创建集成，您需要填写两个必填字段：
_Home Assistant access token_ 和 _Arve customer token_。
_Home Assistant access token_ 和 _Arve customer token_ 可由用户在 [Arve 网络平台](https://dashboard.arveair.com) 上获取。

## 测量实体

目前，Arve 设备具有以下测量实体：

| 实体名称 | 测量单位 |
| ----------- | ------------------- |
| AQI         |                     |
| CO2         | ppm                 |
| Humidity    | %                   |
| PM10        | µg/m³               |
| PM25        | µg/m³               |
| Temperature | °C                  |
| TVOC        |                     |

说明：

AQI - 空气质量指数；

CO2 - 以百万分率（ppm）为单位的二氧化碳测量值；

Humidity - 湿度百分比；

PM10 - 直径小于 10&nbsp;µm 的颗粒物浓度；

PM25 - 直径小于 2.5&nbsp;µm 的颗粒物浓度；

Temperature - 以摄氏度为单位的温度测量值；

TVOC - 总挥发性有机化合物指数。
