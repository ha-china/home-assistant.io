---
description: 有关如何在 Home Assistant 中集成 AEMET OpenData 的说明。
ha_release: 2021.3
ha_domain: aemet
---

**AEMET** {% term integration %} 使用 [AEMET OpenData](https://opendata.aemet.es/) 作为您所在位置的当前气象数据来源。AEMET 代表“Agencia Estatal de Meteorología”，即西班牙气象局。

Home Assistant 目前支持以下实体类型：

- 图像
- 传感器
- 天气

您需要一个 API 密钥，该密钥免费，但需要[注册](https://opendata.aemet.es/centrodedescargas/altaUsuario)。
AEMET OpenData 服务完全免费，但仅限于西班牙境内。

新的 AEMET API 密钥会在 3 个月后过期，而尚未设置过期日期的旧密钥正在被逐步停用。当 AEMET 拒绝您的密钥时，Home Assistant 会要求您输入新的密钥。有关步骤，请参阅[故障排除](#troubleshooting)。

## 配置

要添加 AEMET OpenData 集成，请前往 {% my integrations title="**设置** > **设备与服务**" %}，并在列表中找到该集成。

{% configuration_basic %}
API Key:
  description: "来自网站的 API 密钥"
Location:
  description: "用于天气预报和传感器的纬度和经度"
{% endconfiguration_basic %}

要在集成不移除的情况下替换即将过期的 API 密钥：

1. 在 [AEMET OpenData 注册页面](https://opendata.aemet.es/centrodedescargas/altaUsuario)申请新的 API 密钥。
2. 前往 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **AEMET OpenData**。
3. 在该条目旁，选择三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。
4. 输入新的 API 密钥并选择 **提交**。

该集成会为每种预报模式创建一个天气实体，并为所有可用状况创建传感器。共有两种预报模式：`daily` 表示最多 6 天的每日预报，`hourly` 表示最多 3 小时的每小时预报。

对于每种状况，会创建以下传感器：

| 状况           | 描述                          |
| :------------------ | :----------------------------------- |
| condition           | 当前天气状况代码。      |
| humidity            | 相对湿度。                   |
| pressure            | 海平面气压（毫巴）。 |
| rain                | 降雨量。                         |
| rain_probability    | 降雨概率。                 |
| snow                | 降雪量。                         |
| snow_probability    | 降雪概率。                 |
| station_id          | 最近的 AEMET 气象站 ID。            |
| station_name        | 最近的 AEMET 气象站名称。            |
| station_timestamp   | AEMET 气象站数据的时间戳。     |
| storm_probability   | 风暴概率。                |
| temperature         | 当前温度。                 |
| temperature_feeling | 体感温度。                |
| town_id             | 最近的 AEMET 城镇 ID。               |
| town_name           | 最近的 AEMET 城镇名称。             |
| town_timestamp      | AEMET 城镇数据的时间戳。        |
| wind_bearing        | 风向。                        |
| wind_max_speed      | 最大风速。                      |
| wind_speed          | 风速。                          |

如果启用了雷达选项，该集成会为天气雷达创建一个图像实体。

有关 API 的详细信息，请参阅 [AEMET OpenData 文档](https://opendata.aemet.es/dist)。

## 故障排除

{% details "API 密钥无效或已过期" %}

### 症状：API 密钥无效或已过期

在 {% my integrations title="**设置** > **设备与服务**" %} 中，**AEMET OpenData** 列在**需要注意**下，并且 AEMET 实体不可用。Home Assistant 日志显示“AEMET OpenData API 密钥无效或已过期”。

#### 描述

新的 AEMET API 密钥会在 3 个月后过期。AEMET 也正在逐步停用未设置过期日期的旧密钥。在它们被完全停用之前，AEMET 会越来越频繁地拒绝这些旧密钥，因此请尽快替换旧密钥。当 AEMET 拒绝该密钥时，Home Assistant 会停止更新 AEMET 数据，并要求您提供新的密钥。

#### 解决方法

1. 在 [AEMET OpenData 注册页面](https://opendata.aemet.es/centrodedescargas/altaUsuario)申请新的 API 密钥。
2. 前往 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **AEMET OpenData**。
3. 在**需要注意**下，在您的 AEMET 条目旁，选择**重新配置**。
4. 输入新的 API 密钥并选择**提交**。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
