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

During onboarding, Home Assistant sets up this integration for your home location, if you set one.
This forecast follows your home location.
When you change your home location, the forecast changes with it.
To change your home location, follow the steps in [Editing the home information](/docs/configuration/basic/#editing-the-home-information).

To get forecasts for more places, [add a service](/common-tasks/general/integrations/#adding-another-instance-of-an-integration) for each place.
The **Location** map starts at your home location.
A forecast that you add yourself stays at its place, even when you change your home location later.

When the service is created, you can enter a **Device name** and select an **Area**.
The weather {% term entity %} gets the device name.
Without a name, it shows the coordinates of the place, for example `Met.no (59.91, 10.75)`.
For a forecast of another place, you usually don't need an {% term area %}.
An area helps when the place is part of your home, for example a holiday home that you set up as an area.
To learn more, refer to [Areas](/docs/organizing/areas/).

## 配置选项

{% configuration_basic %}
Location:
  description: "The place to get the weather forecast for. If you change the location of the forecast that onboarding set up, it no longer follows your home location."
Elevation:
  description: "位置的海拔高度（米）。这会影响温度预报的准确性，尤其是在山区。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每个配置的位置创建一个 `weather` 实体。每个实体提供当前天气、每日预报和每小时预报。

该实体公开以下当前天气属性：

- Temperature and dew point
- Humidity and pressure
- Wind speed, wind gust, and wind bearing
- Cloud coverage
- UV index

预报还包括降水量和降水概率。

## 数据更新

该集成每 55 到 65 分钟{% term polling polls %}一次天气数据。轮询间隔是随机的，以分散 Met.no API 的负载。

当您更新 Home Assistant 的家庭位置时，该集成会自动刷新跟踪家庭位置的实例的天气数据。

## 已知限制

该集成使用免费的 Met.no 公共 API。使用须遵守 [Met.no 服务条款](https://api.met.no/doc/TermsOfService)，其中包括合理使用政策和署名要求。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
