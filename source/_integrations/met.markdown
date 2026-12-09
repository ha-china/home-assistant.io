---
description: 如何将 Met.no 集成到 Home Assistant 的说明。
ha_release: 0.79
ha_domain: met
related:
  - docs: /integrations/weather/
    title: 天气实体
  - url: https://api.met.no/doc/TermsOfService
    title: Met.no 服务条款
---

**Meteorologisk institutt (Met.no)** {% term integration %} 使用 [Met.no](https://met.no/) 网络服务获取您所在位置的气象数据。天气预报由挪威气象局（Norwegian Meteorological Institute）和 NRK 提供。该服务免费，且不需要 API 密钥。

{% include integrations/config_flow.md %}

默认情况下，该集成使用您的 Home Assistant [家庭位置](/home-assistant/docs/configuration/basic/)。要获取其他位置的天气数据，请多次添加该集成，并为每个实例指定不同的坐标。

## 配置选项

{% configuration_basic %}
Location:
  description: "要获取天气数据的位置。"
Elevation:
  description: "位置的海拔高度（米）。这会影响温度预报的准确性，尤其是在山区。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每个配置的位置创建一个 `weather` 实体。每个实体提供当前天气、每日预报和每小时预报。

该实体公开以下当前天气属性：

- 温度和露点
- 湿度和气压
- 能见度
- 风速、阵风和风向
- 云量
- 紫外线指数

预报还包括降水量和降水概率。

## 数据更新

该集成每 55 到 65 分钟{% term polling polls %}一次天气数据。轮询间隔是随机的，以分散 Met.no API 的负载。

当您更新 Home Assistant 的家庭位置时，该集成会自动刷新跟踪家庭位置的实例的天气数据。

## 已知限制

该集成使用免费的 Met.no 公共 API。使用须遵守 [Met.no 服务条款](https://api.met.no/doc/TermsOfService)，其中包括合理使用政策和署名要求。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
