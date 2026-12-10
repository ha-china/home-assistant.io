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

在初始设置期间，如果您设置了家庭位置，Home Assistant 会为该位置设置此集成。
此预报跟随您的家庭位置。
当您更改家庭位置时，预报也会随之更改。
要更改您的家庭位置，请按照[编辑家庭信息](/docs/configuration/basic/#editing-the-home-information)中的步骤操作。

要为更多地点获取预报，请为每个地点[添加一个服务](/common-tasks/general/integrations/#adding-another-instance-of-an-integration)。
**位置**地图从您的家庭位置开始。
您自行添加的预报会保留在其所在位置，即使您之后更改了家庭位置也是如此。

创建服务时，您可以输入**设备名称**并选择一个**区域**。
天气 {% term entity %} 会使用该设备名称。
如果没有名称，它会显示该地点的坐标，例如 `Met.no (59.91, 10.75)`。
对于其他地点的预报，您通常不需要 {% term area %}。
当该地点属于您的家庭时，区域会很有帮助，例如您设置为区域的度假屋。
要了解更多信息，请参阅[区域](/docs/organizing/areas/)。

## 配置选项

{% configuration_basic %}
Location:
  description: "要获取天气预报的地点。如果您更改了初始设置所设置的预报位置，它就不再跟随您的家庭位置。"
Elevation:
  description: "位置的海拔高度（米）。这会影响温度预报的准确性，尤其是在山区。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每个配置的位置创建一个 `weather` 实体。每个实体提供当前天气、每日预报和每小时预报。

该实体公开以下当前天气属性：

- 温度和露点
- 湿度和气压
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
