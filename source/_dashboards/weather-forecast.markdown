---
type: card
title: "天气预报卡片"
sidebar_label: 天气预报
description: "天气预报卡片显示天气。非常适合放在人们挂在墙上的界面上。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
  - docs: /integrations/weather/
    title: 天气集成
  - docs: /integrations/#weather
    title: 天气集成列表
---

天气预报卡片显示天气。这张卡片在壁挂式显示屏上特别有用。

<p class='img'>
  <img src='/home-assistant/images/dashboards/weather.png' alt='天气卡片截图'>
  天气卡片截图。
</p>

{% include dashboard/edit_dashboard.md %}

## 卡片设置

{% configuration_basic %}
Entity:
  description: "要使用的 `weather` 平台的实体（entity）。"
Name:
  description: 天气平台所在位置的名称。如果未设置，名称将使用天气实体上设置的名称
Show Forecast:
  description: 如果希望在当前天气下方显示即将到来的预报，请勾选此项。
Forecast type:
  description: 选择要显示的预报类型：**每日**、**每小时**或**每天两次**。
Secondary Info Attribute:
  description: 在这里您可以指定一个次要属性，显示在当前温度下方。例如：极值、降水量、湿度。如果未设置，默认显示极值（最高/最低）（如果可用），如果不可用则显示降水量，如果降水量不可用则显示湿度。
Round temperature:
  description: 如果希望将卡片中的所有温度值四舍五入到最接近的整数，请勾选此项。
Theme:
  description: 用于此卡片的任何已加载主题的名称。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
{% endconfiguration_basic %}

{% important %}
此卡片仅适用于定义了 `weather` 实体的平台。
例如，它适用于 [OpenWeatherMap](/home-assistant/integrations/openweathermap/#weather)，但不适用于 [OpenWeatherMap Sensor](/home-assistant/integrations/openweathermap/#sensor)
{% endimportant %}

</div>

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`weather-forecast`"
  type: string
entity:
  required: true
  description: "`weather` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
show_current:
  required: false
  description: 在预报上方显示当前天气状况。
  type: boolean
  default: true
show_forecast:
  required: false
  description: 显示接下来几小时/几天的预报。
  type: boolean
  default: true
forecast_type:
  required: true
  description: 要显示的预报类型，`daily`、`hourly` 或 `twice_daily` 之一。
  type: string
secondary_info_attribute:
  required: false
  description: 在温度下方显示的属性。
  type: string
  default: 默认显示 `extrema`（如果可用），如果不可用则显示 `precipitation`，如果降水量不可用则显示 `humidity`。
round_temperature:
  required: false
  description: 将温度值四舍五入到最接近的整数。
  type: boolean
  default: false
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。更多信息请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。更多信息请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。更多信息请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 示例

```yaml
show_current: true
show_forecast: true
type: weather-forecast
entity: weather.openweathermap
forecast_type: daily
```

### 使用图标

#### 可主题化的图标

默认的天气图标可以通过[主题](/home-assistant/integrations/frontend/#themes)进行主题化。主题变量包括：

```yaml
--weather-icon-cloud-front-color
--weather-icon-cloud-back-color
--weather-icon-sun-color
--weather-icon-rain-color
--weather-icon-moon-color
```

主题配置示例：

```yaml
--weather-icon-cloud-front-color: white
--weather-icon-cloud-back-color: blue
--weather-icon-sun-color: orange
--weather-icon-rain-color: purple
```

#### 个人图标

天气图标可以通过[主题](/home-assistant/integrations/frontend/#themes)用您自己的个人图片覆盖。主题变量包括：

```yaml
--weather-icon-clear-night
--weather-icon-cloudy
--weather-icon-fog
--weather-icon-lightning
--weather-icon-lightning-rainy
--weather-icon-partlycloudy
--weather-icon-pouring
--weather-icon-rainy
--weather-icon-hail
--weather-icon-snowy
--weather-icon-snowy-rainy
--weather-icon-sunny
--weather-icon-windy
--weather-icon-windy-variant
--weather-icon-exceptional

// If your state is not above, use this format
--weather-icon-<state>
```

主题配置示例：

```yaml
--weather-icon-sunny: url("/local/sunny.png")
```
