---
description: 如何在 Home Assistant 中集成 AirNow 的说明。
ha_release: 2021.2
ha_domain: airnow
---

**AirNow** {% term integration %} 集成使用 [AirNow](https://www.airnow.gov/) 网络服务作为您所在位置空气质量数据的来源。

## 设置

要生成 AirNow API 密钥，请前往 [AirNow Developer Tools](https://docs.airnowapi.org/account/request/) 页面。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "您的 AirNow API 密钥。要生成密钥，请前往 [AirNow Developer Tools](https://docs.airnowapi.org/account/request/) 页面。"
Location:
  description: "您想要获取空气质量数据的位置。在地图上选择它。默认为您 Home Assistant 的家庭位置。"
{% endconfiguration_basic %}

## 数据更新

该集成每 30 分钟{% term polling polls %}轮询一次 AirNow API。

## 故障排除

EPA AirNow API 经常不稳定，偶尔不会为特定位置返回任何结果。这会导致集成无法添加到 Home Assistant，但这种情况通常是暂时的，稍后会自行解决。

如果集成持续报告“未找到该位置的结果”且无法添加到 Home Assistant，请在提交错误报告之前执行以下操作：

1. 前往 [AirNow web services](https://docs.airnowapi.org/webservices) 页面，打开 **By Zip Code or Lat/Long** 当前观测工具，这是该集成所使用的服务。
2. 输入相同的纬度/经度，并选择 `application/json` 作为输出格式。
3. 选择 **Build**，然后选择 **Run**。

如果查询返回的结果不是 `[]`，请提交错误报告并附上查询结果（您可以清理数据以移除您的纬度和经度，但请不要移除任何字段）。这些信息将极大地帮助找出问题的根源。

{% note %}
EPA 将于 2026 年 9 月 30 日停用较旧的 **By latitude/longitude** 观测和预报服务。AirNow 集成现在使用替代的 **By Zip Code or Lat/Long** 服务，因此在检查某个位置时请使用该工具。
{% endnote %}

{% note %}
AirNow API 允许每小时 500 次数据更新，但由于观测数据每小时才更新一次，默认更新速率设置为每小时 2 次，不应触发速率限制。如果您将此 API 密钥用于其他用途，请确保总请求速率不超过每小时 500 次。
{% endnote %}
