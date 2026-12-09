---
description: 在 Home Assistant 中集成 OpenWeatherMap 的说明。
ha_release: 0.32
ha_domain: openweathermap
related:
  - docs: /common-tasks/general/#defining-a-custom-polling-interval
    title: 定义自定义轮询间隔
---

**OpenWeatherMap** {% term integration %} 集成使用 [OpenWeatherMap](https://openweathermap.org/) 作为您所在位置的气象和空气质量数据来源。

Home Assistant 目前支持以下设备类型：

- 传感器（Sensor）
- 天气（Weather）

您需要注册以获取 API 密钥：[在此注册](https://home.openweathermap.org/users/sign_up)。

## 支持的模式

此集成目前支持两种类型的 OpenWeatherMap 服务，每种服务有若干对应的模式。

### [One Call API 3.0](https://openweathermap.org/price#onecall)

- `v3.0`：当前天气、48 小时逐小时预报、8 天逐日预报

One Call API 3.0 服务需要[订阅](https://openweathermap.org/api/one-call-3)。该订阅有每天 1000 次调用的免费额度。建议在 OpenWeatherMap 网站上设置限制，以保持 API 用量低于产生费用的阈值。这可以在 [Billing plans](https://home.openweathermap.org/subscriptions) 页面的 "Calls per day" 下进行设置。

{% important %}
请选择模式 `v3.0` 以使用 One Call API 3.0。虽然 OpenWeather 推广 One Call API 4.0，但此集成不支持其端点。OpenWeather 的[迁移指南](https://openweathermap.org/api/one-call-3-migration#billing)指出，两个端点版本都包含在同一个 One Call API 订阅中。如果您的 API 密钥无法访问 3.0 端点，请联系 OpenWeather 支持以检查您账户的访问权限。或者，您可以使用下面的免费模式获取当前天气、3 小时步进的 5 天预报或空气质量数据。
{% endimportant %}

### [免费](https://openweathermap.org/price#freeaccess)

- `current`：当前天气
- `forecast`：天气预报，3 小时步进，共 5 天
- `air_pollution`：当前空气污染

免费服务需要注册，但无需订阅。注册后，可以在您个人资料的 [My API keys](https://home.openweathermap.org/api_keys) 页面找到 API 密钥。

## ⚠️ 重要弃用通知

### One Call API 2.5 弃用

此集成不再支持 One Call API 2.5。要使用 One Call 数据，请选择模式 `v3.0`，并确保您的账户有权访问 One Call API 3.0。免费的 `current`、`forecast` 和 `air_pollution` 模式是独立的服务，仍然受支持。

如果您之前使用的是 One Call API 2.5，要继续使用该服务：

- 访问 OpenWeatherMap 网站并激活可访问 One Call API 3.0 的订阅。
- 激活过程中会要求您输入信用卡信息，但除非超出免费额度，否则不会产生费用。
- 配置您的 OWM 集成以选择模式 `v3.0`。
- 注意：订阅激活可能需要长达 2 小时。

更多详情，请在 [OpenWeatherMap Subscriptions](https://home.openweathermap.org/subscriptions) 设置用量限制以避免产生费用。

{% important %}
如果您在 OpenWeatherMap 注册了新的 API 密钥，它将自动激活。这通常需要 10 分钟到 2 小时。
配置此集成时请记住，您的新 API 密钥可能尚未激活。
如果您使用的密钥与对应的服务不匹配（One Call API 3.0 与免费服务），也会出现无效 API 密钥的错误。
{% endimportant %}

{% include integrations/config_flow.md %}

| 参数 | 值 |
| :-------- | :-------------------------------------------------------- |
| API Key | 来自网站的 API 密钥 |
| Name | 集成的名称 |
| Latitude | 天气预报和传感器的纬度 |
| Longitude | 天气预报和传感器的经度 |
| Mode | <li>`v3.0`（One Call API 3.0）当前天气，外加 8 天逐日预报和 48 小时逐小时预报</li><li>`current` 仅当前天气数据，无预报</li><li>`forecast` 仅天气预报，3 小时步进，共 5 天，无当前天气数据</li><li>`air_pollution` 当前空气质量数据</li> |
| Language | 接收数据的语言（仅适用于 `sensor`） |

系统将为每个支持的天气状况创建一个 `sensor` 实体。其实体 ID 将遵循以下格式：

`sensor.<integration name>_<monitored condition>`

传感器以配置集成时所选的语言提供数据。

{% note %}
天气（Weather）实体仅以英文提供数据。Home Assistant 会自动将其翻译为前端配置的语言。
{% endnote %}

如果您想更改天气位置，需要删除并重新添加该集成。

## 支持的天气状况

### 当前天气状况

| 状况 | 描述 |
| :----------------------- | :---------------------------------------------------------------- |
| `cloud_coverage` | 云量，%。 |
| `condition` | [天气状况](/home-assistant/integrations/weather/#condition-mapping)。 |
| `dew_point` | 水滴开始凝结并可能形成露水的大气温度，ºC。 |
| `feels_like_temperature | 考虑人体对天气感知的温度，ºC。 |
| `humidity` | 湿度，%。 |
| `precipitation_kind` | 过去一小时的降水类型（雨、雪、雨夹雪、无）。 |
| `pressure` | 海平面大气压，hPa。 |
| `rain` | 降雨量，mm/h。 |
| `snow` | 降雪量，mm/h。 |
| `temperature` | 温度，ºC。 |
| `uv_index` | 紫外线指数。 |
| `visibility` | 平均能见度，m。 |
| `weather` | [天气状况](https://openweathermap.org/weather-conditions#Weather-Condition-Codes-2)的人类可读描述。 |
| `weather_code` | [天气状况](https://openweathermap.org/weather-conditions#Weather-Condition-Codes-2)的 ID。 |
| `wind_bearing` | 风向，度（气象学）。 |
| `wind_speed` | 风速，米/秒。 |

有关 API 的详细信息，请参阅 [OpenWeatherMap 文档](https://openweathermap.org/api)。

{% include integrations/actions.md %}

## 支持的空气质量传感器

### 当前空气质量传感器

| 传感器 | 描述 |
| :------------------ | :-------------------------------------------------------------------------------------- |
| `air_quality_index` | 空气质量指数，其中 1 = 良好，2 = 尚可，3 = 中等，4 = 较差，5 = 非常差。 |
| `carbon_monoxide` | CO（一氧化碳）浓度，µg/m³。 |
| `nitrogen_monoxide` | NO（一氧化氮）浓度，µg/m³。 |
| `nitrogen_dioxide` | NO2（二氧化氮）浓度，µg/m³。 |
| `ozone` | O3（臭氧）浓度，µg/m³。 |
| `sulphur_dioxide` | SO2（二氧化硫）浓度，µg/m³。 |
| `pm2_5` | PM2.5（细颗粒物）浓度，µg/m³。 |
| `pm10` | PM10（粗颗粒物）浓度，µg/m³。 |

更多详情请参阅 OpenWeatherMap [Air Pollution API 文档](https://openweathermap.org/api/air-pollution)。
