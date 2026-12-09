---
title: "获取空气质量预报"
action: foreca.get_air_quality_forecast
domain: foreca
description: "获取 Foreca 空气质量指数预报，可按小时获取最多 85 小时，或按天获取四天。"
---

**获取空气质量预报**动作返回某个位置预报的美国 EPA 空气质量指数，可按小时获取最多 85 小时，或按天获取四天。在该指数中，数值越高表示空气越差，50 以内的数值被视为良好。完整量表请参阅 AirNow 上的 [AQI basics](https://www.airnow.gov/aqi/aqi-basics/)。例如，可以在空气清洁时给房屋通风，或在臭氧或颗粒物浓度升高之前提醒敏感人群。

Home Assistant 不将预报保存在实体中，因此未来数小时和数天的数据可通过[响应数据](/home-assistant/docs/automation/action/#action-response-data)获取。

{% include actions/targets.md domain="weather" entity_type="Foreca weather entity" example="weather.home" %}

{% include actions/ui_header.md %}

要从自动化或脚本中获取空气质量预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择要读取的数据。在 **By target** 下（参见[目标](#targets)），选择你想要获取预报的位置对应的 Foreca 天气实体。你也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，选择 **Get air quality forecast**。
7. 选择要获取的 **Forecast type**。
8. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `air_quality`。
9. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Forecast type:
  description: 要返回的预报。**Daily** 或 **Hourly**。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `foreca.get_air_quality_forecast`。由于该动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: foreca.get_air_quality_forecast
  target:
    entity_id: weather.home
  data:
    type: hourly
  response_variable: air_quality
{% endexample %}

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    要返回的预报。`daily` 或 `hourly`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

响应是一个以目标天气实体为键的映射，每个实体包含一个 `forecast` 字段。`forecast` 字段是一个列表，每小时（最多 85 小时）或每天（四天）一个条目。API 返回的没有有效时间的某小时或某天会被省略，因此列表可能会更短。每个条目包括：

- `datetime`：该小时的开始时间，或你 Home Assistant 时区中该天的开始时间。
- `aqi`：总体空气质量指数。
- `dominant_pollutant`：决定该指数的污染物：`carbon_monoxide`、`nitrogen_dioxide`、`ozone`、`pm10`、`pm25` 或 `sulphur_dioxide`。当 Foreca 未指明污染物或指明的污染物不在此列表中时，该值为 `null`。
- `aqi_co`、`aqi_no2`、`aqi_o3`、`aqi_so2`、`aqi_pm10` 和 `aqi_pm25`：每种污染物的指数。

对于 `hourly` 预报，响应类似于：

{% example %}
output: |
  weather.home:
    forecast:
      - datetime: "2026-11-09T16:00:00+02:00"
        aqi: 31
        dominant_pollutant: ozone
        aqi_co: 1
        aqi_no2: 4
        aqi_o3: 31
        aqi_so2: 0
        aqi_pm10: 9
        aqi_pm25: 17
{% endexample %}

## 注意事项

- 每次调用都会从 Foreca Weather API 请求最新数据：它所针对的每个 Foreca 天气实体会产生一个请求，并计入你套餐的每日请求限额。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
