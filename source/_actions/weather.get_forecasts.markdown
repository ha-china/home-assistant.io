---
title: "获取天气预报"
action: weather.get_forecasts
domain: weather
response: required
description: "从一个或多个天气实体中检索预报。"
---

使用此动作（action）从一个或多个天气实体中检索预报，例如读取明天的天气，或根据降雨概率驱动自动化（automation）。

{% include actions/ui_header.md %}

要从自动化或脚本中获取天气预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的天气实体。您也可以选择一个区域（area）、设备（device）或标签（label）。
6. 在该目标显示的动作中，选择 **Get weather forecasts**。
7. 选择要检索的 **Forecast type**。
8. 在 **Response variable** 字段中，输入一个用于存储预报数据的名称。请选择一个简短且能反映其内容的描述性名称，例如 `berlin_forecast`。您将在后续步骤中使用此名称来读取预报。
9. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Forecast type:
  description: 要检索的预报范围。可选 daily、hourly 或 twice daily。未设置时默认为 daily。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `weather.get_forecasts`。将结果存储在响应变量（response variable）中，以便在后续步骤中使用：

{% example %}
action: |
  action: weather.get_forecasts
  target:
    entity_id:
      - weather.home
      - weather.toronto_forecast
  data:
    type: hourly
  response_variable: weather_forecast
{% endexample %}

这将返回两个天气实体的小时预报。

### YAML 中的选项

{% options_yaml %}
type:
  description: 要检索的预报范围。可选 `daily`、`hourly` 或 `twice_daily`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 响应数据

{% include actions/response.md %}

响应以您指定的每个天气实体为键，包含一个 `forecast` 列表。列表中的每一项描述某一给定时间点的预报状况，并包含以下字段：

- `datetime`: 预报状况的时间。
- `is_daytime`: 预报时段是否在白天。仅对 `twice_daily` 预报设置。
- `condition`: 天气状况。
- `apparent_temperature`: 体感温度，单位由 `temperature_unit` 状态属性指示。
- `temperature`: 温度，单位由 `temperature_unit` 状态属性指示。当同时提供 `templow` 时，这是较高的温度。
- `templow`: 较低的温度，单位由 `temperature_unit` 状态属性指示。
- `dew_point`: 露点温度，单位由 `temperature_unit` 状态属性指示。
- `humidity`: 相对湿度，以百分比表示。
- `cloud_coverage`: 云量，以百分比表示。
- `precipitation`: 降水量，单位由 `precipitation_unit` 状态属性指示。
- `precipitation_probability`: 降水概率，以百分比表示。
- `pressure`: 气压，单位由 `pressure_unit` 状态属性指示。
- `uv_index`: 紫外线指数。
- `wind_bearing`: 风向，以方位角（度）或基本方位表示。
- `wind_gust_speed`: 阵风风速，单位由 `wind_speed_unit` 状态属性指示。
- `wind_speed`: 风速，单位由 `wind_speed_unit` 状态属性指示。

响应的简化示例如下：

```yaml
weather.home:
  forecast:
    - datetime: "2023-12-07T13:00:00+00:00"
      condition: cloudy
      temperature: 0.1
      dew_point: -1.9
      humidity: 86
      precipitation: 0
      precipitation_probability: 0
      wind_bearing: 241.19
      wind_speed: 16.88
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: cloudy
      temperature: 0.8
      dew_point: -2.8
      humidity: 77
      precipitation: 0
      precipitation_probability: 0
      wind_bearing: 232.41
      wind_speed: 17.82
weather.toronto_forecast:
  forecast:
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: snowy
      temperature: 0
      precipitation_probability: 40
```

## 需要了解的信息

- 天气实体可能不会提供所有字段。不可用的字段将从预报中省略。
- 天气实体仅支持其提供的预报类型，例如 daily、hourly 或 twice daily。请确保实体支持您请求的类型。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
