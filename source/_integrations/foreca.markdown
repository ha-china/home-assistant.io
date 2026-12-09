---
description: 有关如何在 Home Assistant 中集成 Foreca 天气预报的说明。
ha_release: '2026.11'
ha_domain: foreca
---

**Foreca** {% term integration %} 使用 [Foreca Weather API](https://business.foreca.com/weather-api) 为全球任意地点提供天气预报。[Foreca](https://business.foreca.com) 是一家独立的天气公司，自 1996 年以来一直为消费者和企业服务提供天气预报。

您可以使用 [Foreca Weather API Freemium](https://business.foreca.com/weather-api/free-weather-api) 订阅免费使用此集成，该订阅严格限于非商业用途。它也适用于 [Foreca 的高级套餐](https://business.foreca.com/weather-api/pricing)，这些套餐允许商业用途，并提供更高的请求限额和更多天气产品。

## 使用场景

- 当每日预报预测有雨时，延迟灌溉。
- 当每小时预报显示气温上升时，打开风扇。
- 利用每日最低气温，在霜冻之夜来临前发出警告。

## 前提条件

您需要任一订阅提供的 Foreca Weather API 密钥。

1. On the [Foreca Weather API pricing page](https://business.foreca.com/weather-api/pricing#freemium), select **Subscribe** under the subscription that suits you. **Freemium** covers everything this integration does.
2. Create your account and verify your email address.
3. On [developer.foreca.com](https://developer.foreca.com), go to **My API** and copy your API key.

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
    description: "来自 Foreca 开发者账户 **My API** 页面的 API 密钥。"
{% endconfiguration_basic %}

设置时只需提供 API 密钥，并会自动添加您的 Home Assistant 家庭位置。之后您可以添加更多位置，每个位置都有各自的设备和天气实体。

## 配置选项

{% configuration_basic %}
Location:
    description: "要获取天气数据的位置。默认为 Home Assistant 配置中设置的家庭位置。"
{% endconfiguration_basic %}

之后要添加其他位置，请在 **设置** > **设备与服务** 下的 Foreca 条目上选择 **添加位置**。一个 API 密钥可覆盖尽可能多的位置，只要不超过其请求限额即可。

## 支持的功能

### 天气

此集成为每个位置创建一个天气 {% term entity %}，提供当前天气状况、未来 14 天的每日预报以及未来 7 天的每小时预报。

当前天气状况包括气温、体感温度、露点、湿度、气压、风速、阵风风速、风向、能见度、云量和紫外线指数。

每日预报包括：

- 天气状况
- 最高和最低气温
- 最高体感温度
- 最高露点
- 总降水量及其概率
- 最大风速和阵风风速
- 风向
- 气压
- 云量
- 紫外线指数

每小时预报包括：

- 天气状况
- 气温和体感温度
- 露点
- 湿度
- 降水量及其概率
- 风速、阵风风速和风向
- 气压
- 云量
- 紫外线指数

### 传感器

每个位置还会获得三个用于当前天气状况的传感器：

- **降水强度**：当前降水速率，单位为 mm/h。
- **降水概率**：当前降水概率，单位为百分比。
- **雷暴概率**：当前雷暴概率，单位为百分比。

这些传感器来自与天气实体相同的请求，因此不会增加您的请求次数。

每个位置还会获得来自最近气象站的最新观测数据：

- **观测站**：观测数据来源的气象站名称。这是一个诊断实体。
- **观测时间**：气象站进行观测的时间。这是一个诊断实体，默认处于禁用状态。
- **观测气温**和**观测湿度**。
- **观测天气状况**：气象站报告的天气，例如晴天、雨天或雪天。默认处于禁用状态。
- **观测每小时降水量**：气象站在其最近一个完整小时内测得的降水量，单位为 mm。其 **Last reset**（上次重置）属性显示该小时的开始时间。当该小时在气象站最新观测数据之前超过两小时结束时，它会显示为未知，例如气象站跳过报告时。
- **观测降水类型**：气象站最近一个完整小时内的降水类型：雨、雨夹雪、雪、冰雹或冻雨。当该小时内没有降水、气象站无法确定类型，或每小时降水量传感器为未知时，它会显示为未知。默认处于禁用状态。
- **观测 24 小时降水量**：气象站自身在其最近 24 小时时段内的降水总量，单位为 mm。该时段通常在 UTC 06:00 结束。此传感器默认处于启用状态。
- **观测 3 小时降水量**、**观测 6 小时降水量**和**观测 12 小时降水量**：气象站自身在其最近 3、6 和 12 小时时段内的降水总量，单位为 mm。默认处于禁用状态。
- **观测体感温度**、**观测气压**、**观测风速**、**观测阵风风速**、**观测风向**、**观测能见度**和**观测积雪深度**。这些默认处于禁用状态。

降水总量传感器具有 **Last reset**（上次重置）属性，显示每个时段的开始时间。各气象站报告的时段有所不同。当气象站不报告某个时段，或该时段在气象站最新观测数据之前超过其时长加一小时结束时，该总量会显示为未知。

当附近没有气象站报告时，观测传感器会显示为 **未知**。

每个位置还会获得当前小时的 US EPA 空气质量指数：

- **空气质量指数**和**主要污染物**。
- 每种污染物各有一个指数：**一氧化碳指数**、**二氧化氮指数**、**臭氧指数**、**二氧化硫指数**、**PM10 指数**和 **PM2.5 指数**。这些默认处于禁用状态。

{% include integrations/actions.md %}

## 数据更新

此集成每 30 分钟{% term polling polls %}一次 Foreca Weather API。每次更新对每个位置使用六个请求：三个用于预报和当前天气状况，两个用于气象站传感器，一个用于空气质量传感器。对于一个位置，这大约是每天 290 个请求，远低于 Freemium 套餐每天 2,000 个请求的限额。您添加的每个位置都会单独轮询，因此该限额大约可支持 6 个位置。
由于此集成会持续轮询，以此方式使用的 Freemium 密钥不会闲置。

您可以通过禁用传感器来节省请求次数：

- 禁用一个位置的所有观测降水总量传感器，每次更新可节省一个请求。这包括默认启用的 24 小时传感器。
- 禁用其所有其他观测传感器，每次更新可节省一个请求。
- 禁用其所有空气质量传感器，每次更新可节省一个请求。

`weather.get_forecasts` 和 `foreca.get_forecasts_extra` 动作会读取此集成已获取的预报数据，因此在模板和自动化中使用它们不会产生额外请求。

`foreca.get_3_hour_forecast`、`foreca.get_minute_forecast`、`foreca.get_15_minute_forecast` 和 `foreca.get_air_quality_forecast` 动作会请求新数据，因此每次调用都会为其针对的每个 Foreca 天气实体使用一个请求。

## 已知限制

- API 为每日预报标注日期而非精确时间，因此每个每日条目会在您 Home Assistant 时区的当天开始时报告。
- Freemium 套餐仅限非商业用途，并按尽力而为原则提供，没有服务水平协议或支持。商业用途需要付费套餐。
- Freemium 密钥在 30 天内没有任何请求后会被停用。
- 可用的天气产品取决于您的 Foreca 套餐。请参阅[定价页面](https://business.foreca.com/weather-api/pricing)了解每个套餐包含的内容。

## 故障排除

{% details "Cannot authenticate account" %}

### 症状：集成报告身份验证无效

#### 解决方法

- 检查 API 密钥是否已从 **My API** 页面完整复制。
- 确认您的订阅在 [Foreca 开发者账户](https://developer.foreca.com)中仍然有效。
- 如果使用免费套餐，请确保在配置此集成之前，已使用经过验证的电子邮箱地址创建了账户。
- 已有 30 天没有任何请求的 Freemium 密钥会被停用。请在 **My API** 页面上创建一个新密钥。

{% enddetails %}

{% details "Entities show as unavailable" %}

### 症状：实体显示为不可用

#### 描述

当无法访问 API 或超出每日请求限额时，此集成会将实体标记为不可用。如果只有气象站请求或空气质量请求失败，则只有使用该请求的传感器不可用，其余传感器会继续更新。

#### 解决方法

在 **My API** 页面上检查您的剩余请求次数。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

撤销 API 密钥本身可在 Foreca 开发者账户的 **My API** 页面上完成。
