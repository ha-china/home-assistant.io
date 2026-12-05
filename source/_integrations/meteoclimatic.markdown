---
description: 关于如何在 Home Assistant 中集成 Meteoclimatic 的说明。
ha_release: 2021.6
ha_domain: meteoclimatic
---

**Meteoclimatic** {% term integration %} 集成使用 [Meteoclimatic](https://www.meteoclimatic.net/) 网络服务作为您所在位置的气象数据来源。位置基于 Meteoclimatic 气象站代码（例如：`ESCAT4300000043206B`），报告的天气数据取决于每个气象站的能力。

Home Assistant 目前支持以下平台：

- 天气
- [传感器](#sensor)

它显示当前天气，以及包含每日最大值和最小值的各个传感器。

{% include integrations/config_flow.md %}

## 传感器

此集成提供以下传感器：

|名称|描述|
|----|-----------|
|每日最大湿度|过去 24 小时内的最大湿度（%）|
|每日最大气压|过去 24 小时内的最大气压（hPa）|
|每日最高温度|过去 24 小时内的最高温度（°C）|
|每日最大风速|过去 24 小时内的最大风速（km/h）|
|每日最小湿度|过去 24 小时内的最小湿度（%）|
|每日最小气压|过去 24 小时内的最小气压（hPa）|
|每日最低温度|过去 24 小时内的最低温度（°C）|
|每日降水量|过去 24 小时内的累计降水量（mm）|
|湿度|当前湿度（%）|
|气压|当前气压（hPa）|
|温度|当前温度（°C）|
|风向|当前风向（°）|
|风速|当前风速（km/h）|

警告：由于并非所有气象站都具有相同的能力，某些传感器可能不适用于某些气象站。只有在 Meteoclimatic 提供数据可用时，才会添加相应的传感器。
