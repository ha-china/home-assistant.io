---
description: 有关如何将 Met Office 天气状况集成到 Home Assistant 的说明。
ha_release: 0.42
ha_domain: metoffice
---

Met Office 是英国的国家气象服务机构。

**Met Office** 天气{% term integration %}使用 Met Office 的 [DataHub API](https://www.metoffice.gov.uk/services/data/met-office-weather-datahub) 来获取您所选位置的预报数据。它提供一个天气实体，包含每小时、每天两次和每日的预报。

## 前提条件

1. 注册一个 [Met Office DataHub](https://datahub.metoffice.gov.uk/) 账户。
2. 注册后，[订阅](https://datahub.metoffice.gov.uk/profile/subscriptions) [Site Specific Global Spot](https://datahub.metoffice.gov.uk/pricing/site-specific) 数据集以获取您的 API 密钥。免费层订阅每天提供 360 次调用，足以使用此集成。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API Key:
  description: 订阅 Site Specific Global Spot 数据集时由 Met Office 提供的 API 密钥。
Location:
  description: 天气预报位置。默认为您的家庭位置。要使用其他位置，请在地图上拖动标记。
{% endconfiguration_basic %}

有关<abbr title="Application Programming Interface">API</abbr>的详细信息，请参阅 [DataHub API 文档](https://datahub.metoffice.gov.uk/docs/f/category/site-specific/overview)。数据获取使用 [datapoint-python](https://github.com/EJEP/datapoint-python) 库。

### 多个预报位置

如果添加多个预报，请注意免费层对允许的 API 查询次数有限制。目前这限制了此集成只能使用单个位置。多个位置需要付费方案。

预报位置的纬度和经度用于生成给定预报的唯一 ID。因此，如果添加多个预报，每个预报必须具有唯一的位置。

## 支持的功能

**Met Office** 集成提供以下实体。

此集成会为配置中按位置创建的每个条目创建多个天气实体：一个包含摘要和预报（每日、每小时和每天两次）的天气实体，以及用于单独报告每项测量数据的传感器实体。

### 天气

天气平台提供当前状况和预报，可与天气仪表盘卡片配合使用。

此集成支持三种类型的预报：

- **每小时预报**
  - **描述**：详细状况，包括温度、降水、风和云量。
  - **备注**：提供未来 3 天的信息
- **每天两次预报**
  - **描述**：显示白天和夜间的预期状况。
  - **备注**：提供未来 7 天的信息
- **每日预报**
  - **描述**：显示每日最高/最低温度和中午状况。
  - **备注**：提供未来 7 天的信息

### 传感器

提供以下当前天气数据：

- **天气**
  - **描述**：当前天气状况的单字摘要
- **温度**
  - **描述**：当前气温
  - **单位**：°C
- **风速**
  - **描述**：当前风速
  - **单位**：m/s
- **降水概率**
  - **描述**：未来一小时的降雨概率
  - **单位**：%
- **紫外线指数**
  - **描述**：标准国际尺度上的紫外线指数
  
以下传感器也已提供，但[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：

- **体感温度**
  - **描述**：考虑风和湿度的主观温度
  - **单位**：°C
- **湿度**
  - **描述**：相对湿度
  - **单位**：%
- **气压**
  - **描述**：大气压力
  - **单位**：Pa
- **风向**
  - **描述**：以度数表示的风向
  - **单位**：°（度）
- **阵风**
  - **描述**：最大阵风速度
  - **单位**：m/s
- **能见度距离**
  - **描述**：能见度距离
  - **单位**：m

#### 诊断传感器

以下诊断传感器默认处于禁用状态。

- **站点名称**
  - **描述**：距离所配置位置最近的气象站

## 数据更新

天气数据每 15 分钟从 Met Office DataHub 自动更新一次。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，您可以在 Met Office DataHub 账户中取消订阅 Site Specific Global Spot 数据集。
