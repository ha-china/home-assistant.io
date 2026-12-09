---
description: 在 Home Assistant 中使用小米天气获取中国大陆城市的当前天气和预报。
ha_release: 2026.11
ha_domain: xiaomi_weather
related:
  - docs: /integrations/weather/
    title: 天气实体
---

**小米天气**（Xiaomi Weather）{% term integration %}为中国大陆的城市提供当前天气以及每日、每小时和每日两次的预报。在设置过程中，您可以在地图上选择一个位置，集成会找到匹配的城市。

您可以在仪表盘上使用[天气预报卡片](/home-assistant/dashboards/weather-forecast/)显示当前天气和预报。您还可以在自动化中使用天气信息，例如下方的[早晨下雨提醒](#automation-show-a-morning-rain-reminder)，它会在下雨时提醒您带伞。

## 前提条件

您的 Home Assistant 实例需要能够访问互联网，以便从小米天气获取数据。您不需要小米设备、账户或 API 密钥。

{% include integrations/config_flow.md %}

1. 在**选择位置**步骤中，在地图上选择中国大陆的一个位置。初始选择是您的 Home Assistant 家庭位置。
2. 如果有多个城市匹配，会出现**选择城市**步骤。请核对城市名称、地区和城市代码，然后选择匹配的城市。
3. 在**确认位置**步骤中，核对城市和坐标，然后提交以验证天气访问并完成设置。

要添加另一个城市，请再次添加该集成。每个城市只能配置一次，即使您使用不同的坐标也是如此。

### 配置选项

{% configuration_basic %}
Location:
  description: "用于获取天气数据的位置。请在地图上选择它。默认为您的 Home Assistant 家庭位置，集成会将其坐标匹配到一个城市。"
City:
  description: "用于获取天气数据的城市。仅当多个城市匹配所选坐标时才会显示此选项。"
{% endconfiguration_basic %}

所选坐标会在设置过程中保存。移动您的 Home Assistant 家庭位置不会改变此天气位置。要更改已配置的位置，请删除其集成条目并重新添加。

## 支持的功能

该集成为每个城市创建一个天气{% term entity %}。根据小米天气提供的数据，它可以提供：

- 当前天气状况和温度
- 体感温度
- 湿度和气压
- 风速和风向
- 紫外线指数
- 能见度

该实体支持以下预报类型：

- 每日：最高和最低温度、天气状况、风和降水概率
- 每小时：温度、天气状况和风
- 每日两次：分别提供白天和夜间的温度、天气状况和风

缺失的测量数据会被省略，但同一预报时段内其他可用的测量数据会被保留。没有可用日期或时间的预报时段会被省略。预报时段的数量取决于可用数据。

使用标准的[**获取天气预报**](/home-assistant/actions/weather.get_forecasts/)动作来获取每日、每小时或每日两次的预报。

## 小米天气自动化示例

您可以使用当前天气状况在 Home Assistant 中创建提醒。

{% include docs/paste_yaml_tip.md %}

### 自动化：显示早晨下雨提醒

在 07:00，检查您的小米天气实体的天气状况是否为**Rainy**（雨天），并在 Home Assistant 的通知面板中显示带伞提醒。这会检查最新报告的天气状况，而不是当天的预报。此示例仅检查**Rainy**；**Pouring**（倾盆大雨）和**Lightning, rainy**（雷雨）是单独的天气状况。

前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并使用以下设置创建一个自动化：

- **触发器**：时间：07:00
- **条件**：状态
  - **实体**：您的小米天气实体
  - **状态**：Rainy
- **动作**：创建持久通知
  - **标题**：`Morning rain reminder`
  - **消息**：`Xiaomi Weather reports rain. Remember your umbrella.`
  - **通知 ID**：`xiaomi_weather_morning_rain`

如果您使用 YAML 示例，请将 `weather.home` 替换为您的小米天气实体的 ID。其实体 ID 基于城市名称。您可以根据自己的日常安排调整时间。通知 ID 会使后续的提醒更新同一条通知。

{% details "早晨下雨提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a morning rain reminder"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: state
      entity_id: weather.home
      state: "rainy"
  actions:
    - action: persistent_notification.create
      data:
        title: "Morning rain reminder"
        message: "Xiaomi Weather reports rain. Remember your umbrella."
        notification_id: "xiaomi_weather_morning_rain"
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 15 分钟获取一次天气数据。预报请求使用最近获取的数据，不会向小米天气发起额外的请求。

## 已知限制

- 仅支持中国大陆的城市。
- 设置过程中返回的城市名称和地区可能显示为中文。
- 此集成不提供空气质量、天气预警和降水量。
- 该集成使用未公开文档的小米天气服务。该服务的变更可能会影响可用性。

## 故障排除

### 没有匹配的城市

请检查所选位置是否位于中国大陆。如果没有城市匹配，请在地图上选择一个附近的位置并重试。当列出多个城市时，请核对地区和城市代码，以区分名称相似的城市。

### 无法获取天气

请检查 Home Assistant 是否可以访问互联网，然后重试。在设置过程中，如果查询或天气请求失败，您的位置信息会被保留。

如果现有的天气实体变为不可用，该集成会自动重试，并在成功更新后将其恢复。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
