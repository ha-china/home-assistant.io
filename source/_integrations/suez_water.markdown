---
description: 在 Home Assistant 中集成 Suez Water 每日数据的说明。
ha_release: 0.97
ha_domain: suez_water
---

**Suez Water** {% term integration %} 集成会从法国水务公司 [Tout Sur Mon Eau](https://www.toutsurmoneau.fr) 网站获取您的用水数据。

## 传感器

- **Water usage yesterday**（昨日用水量）传感器在数据可用时显示昨日的用水数据。
- **Water price**（水价）传感器以欧元每立方米（€/m3）显示当前水价。

### 额外属性

`Water usage yesterday` 传感器的额外属性：

- 当前月份的每日用水量
- 上个月的每日用水量
- 最近 26 个月的每月用水量
- 最高月用水量
- 去年总用水量
- 今年总用水量

## 能源

该集成提供包含 Suez 所有可用数据的统计信息。
数据每 12 小时获取一次，并由 Suez 每天更新一次。

您可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中找到这些统计信息，并搜索 "suez_water"。
**注意：由于 Suez 的每日更新计划，当天的数据将不可用，昨天的数据可能会根据您查看的时间而延迟**

在初始设置时，该集成会拉取自水表安装以来的历史每日用水数据。

{% details "Prerequisites" %}

- 必须在您的 Home Assistant 实例中启用能源（Energy）仪表盘。如果您尚未设置，请参阅[能源仪表盘文档](/home-assistant/docs/energy/)。

{% enddetails %}

在能源仪表盘的配置中（{% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}）：

1. 为 **Water source**（水源）选择 **Add consumption**（添加消耗）。
2. 为 **consumed water**（已消耗水）选择 **Suez water Consumption**，后跟您的水表 ID（例如，`Suez water Consumption 1234567890`）。
3. 为 **total price**（总价）选择 **Suez water Cost**，后跟您的水表 ID。

### 统计详情

- **Suez water consumption**（`suez_water_water_consumption_statistics_{counter_id}`）：
  - 包含以升为单位的每日用水量
  - 为每一天提供状态（state）和总和（sum）统计

- **Suez water cost**（`suez_water_water_cost_statistics_{counter_id}`）：
  - 包含以欧元为单位的每日费用计算
  - 为每一天提供状态（state）和总和（sum）统计
  - **重要**：由于无法获取历史价格信息，历史费用是使用当前水价计算的。如果水价随时间发生了变化，计算出的历史费用可能与您的实际账单不符。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Counter ID:
  description: |
    水表 ID。它应该在设置过程中自动找到。如果未找到，请按照以下步骤查找您的水表 ID：

    1. 前往您的 _Tout Sur Mon Eau_ [用户账户页面](https://www.toutsurmoneau.fr/mon-compte-en-ligne/historique-de-consommation-tr)。您必须经过身份验证才能访问此页面。
    2. 打开浏览器的开发者工具（按 <kbd>F12</kbd> 或右键点击 > **Inspect**）。
    3. 在开发者工具中，转到 **Network**（网络）标签页。
    4. 重新加载页面。
    5. 在 **Network** 标签页中，搜索 `id_PDS=`。其后的 10 位数字就是您的水表 ID。

{% endconfiguration_basic %}

## 数据更新

该集成每 12 小时{% term polling polls %}一次您的 Suez 账户。

## 移除集成

此集成可以按照以下步骤移除：

{% include integrations/remove_device_service.md %}
