---
description: 将 Google Air Quality 集成到 Home Assistant 的说明。
ha_release: 2025.12
ha_domain: google_air_quality
---

**Google Air Quality** {% term integration %} 通过 Google Air Quality API 提供空气质量数据。

## 前提条件

您需要一个 API 密钥。请按照[Google 开发者文档](https://developers.google.com/maps/documentation/air-quality/get-api-key)中的说明创建 API 密钥。
此外，您还必须创建一个*结算账号*。在撰写本文档时，Google 每月允许免费调用 10,000 次 API。

{% important %}
此集成每 60 分钟轮询一次。以下是根据坐标数量每月执行的 API 调用次数概览：

坐标 | 每月 API 调用次数
----------- | -------------------
1           | 800
2           | 1,600
3           | 2,400
4           | 3,200
5           | 4,000
10          | 8,000
12          | 9,600

请注意，每次重启 Home Assistant 都会对每个坐标/条目产生一次额外的 API 调用。

您可以为结算账号设置[预算](https://cloud.google.com/billing/docs/how-to/budgets)。这不会限制您的费用，但当达到预算时您可以收到提醒。
您可能还想设置[通过通知停用结算](https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications)。在产生费用与收到预算通知之间，仍可能产生费用。

请务必监控费用。如果您发出过多请求，将会被收费。集成无法替您监控这一点。
{% endimportant %}

{% include integrations/config_flow.md %}


### 配置参数

{% configuration_basic %}
API key:
  description: "前提条件中所述的 API 密钥。"
HTTP Referrer:
  description: "仅当 API 密钥设置了网站应用限制时才需要填写此项。"
Name:
  description: "此位置的显示名称，例如 Home 或 Work。"
Latitude:
  description: "您所在位置的纬度。"
Longitude:
  description: "您所在位置的经度。"
{% endconfiguration_basic %}

#### 自定义本地空气质量指数

如果您想在设置集成时设置自定义的本地空气质量指数（AQI），可以在此可选部分中进行。
{% configuration_basic %}
Enable custom local AQI:
  description: "打开后，此位置将使用自定义的本地 AQI。"
Country:
  description: "您所在位置的国家。"
Custom local AQI:
  description: "自定义的本地 AQI。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

如果所选区域支持，集成将创建以下传感器。
有关本地空气质量的更多详细信息，请参见[此处](https://developers.google.com/maps/documentation/air-quality/laqis)

- **通用空气质量指数（UAQI）**  
  *由 Google 提供的全球空气质量指数。范围从 0（最差）到 100（最佳）。*

- **UAQI 类别**  
  *UAQI 的描述性类别。可能的值包括：空气质量极佳、空气质量良好、空气质量中等、空气质量较差、空气质量糟糕。*

- **UAQI 主要污染物**  
  *对 UAQI 值影响最大的污染物。可能的值包括：PM2.5、PM10、臭氧（O₃）、二氧化氮（NO₂）、二氧化硫（SO₂）、一氧化碳（CO）*

- **本地空气质量指数**  
  *按区域校准的 AQI 值。*

- **本地类别**  
  *本地 AQI 的描述性类别。其值可能与 UAQI 类别中设置的值不同。*

- **本地主要污染物**  
  *对本地 AQI 影响最大的污染物。其值可能与 UAQI 主要污染物中设置的值不同。*

- **氨（CH₃）**  
  *氨的浓度。*

- **苯（C₆H₆）**  
  *苯的浓度。*

- **一氧化碳（CO）**  
  *一氧化碳的浓度。*

- **二氧化氮（NO₂）**  
  *二氧化氮的浓度。*

- **一氧化氮（NO）**  
  *二氧化氮的浓度。*

- **非甲烷总烃（NMHC）**  
  *非甲烷总烃的浓度。*

- **臭氧（O₃）**  
  *地面臭氧的浓度。*

- **PM2.5**  
  *直径小于 2.5 µm 的颗粒物。*

- **PM10**  
  *直径小于 10 µm 的颗粒物。*

- **二氧化硫（SO₂）**  
  *二氧化硫的浓度。*


## 移除集成

{% include integrations/remove_device_service.md %}
