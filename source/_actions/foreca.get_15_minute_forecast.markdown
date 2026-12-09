---
title: "获取 15 分钟预报"
action: foreca.get_15_minute_forecast
domain: foreca
response: required
description: "以 15 分钟为步长获取未来三小时的 Foreca 预报。"
---

使用此动作以 15 分钟为步长获取未来三小时的详细预报，例如用于在阵雨之间安排跑步或骑行的时间，或在未来一小时内开始下雪时发出提醒。Home Assistant 的预报最细只到每小时，因此此动作以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回 15 分钟预报。

{% include actions/ui_header.md %}

要从自动化或脚本中获取 15 分钟预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要读取的数据。在 **By target** 下（参见[目标](#targets)），选择您想要预报的位置所对应的 Foreca 天气实体。您也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，选择 **Get 15-minute forecast**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `nowcast`。
8. 选择 **Save**。

### UI 中的选项

此动作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `foreca.get_15_minute_forecast`。由于它会返回数据，您需要将结果存储在一个响应变量中。一个基本示例如下：

{% example %}
action: |
  action: foreca.get_15_minute_forecast
  target:
    entity_id: weather.home
  response_variable: nowcast
{% endexample %}

### YAML 中的选项

此动作除目标外没有其他选项。

{% include actions/targets.md domain="weather" entity_type="Foreca weather entity" example="weather.home" %}

## 响应数据

{% include actions/response.md %}

此动作会返回每个目标天气实体的预报，以其实体 ID 作为键。对于每个实体，响应包含一个 `forecast` 字段，其中是一个最多 12 条的列表，对应未来三小时中每 15 分钟的一条数据。API 返回的没有有效时间的条目会被省略，因此列表可能会更短。数值使用天气实体的单位。每个条目包含 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 每小时条目的字段（降水除外），外加以下字段：

- `precipitation_rate`：降水速率，单位为每小时降水单位。
- `snow_rate`：积雪速率，单位为每小时降水单位。
- `precipitation_type`：`rain`、`mixed` 或 `snow`。
- `thunderstorm_probability`：雷暴概率，以百分比表示。
- `visibility`：能见度，以能见度单位表示。

一个精简的响应示例如下：

{% example %}
output: |
  weather.home:
    forecast:
      - datetime: "2026-11-06T11:30:00+02:00"
        condition: partlycloudy
        temperature: 3.1
        apparent_temperature: -0.7
        humidity: 76
        wind_speed: 15.98
        precipitation_probability: 1
        precipitation_rate: 0
        snow_rate: 0.0
        precipitation_type: rain
        thunderstorm_probability: 0
        visibility: 10.0
{% endexample %}

## 注意事项

- 每次调用都会从 Foreca Weather API 请求最新数据，每个目标 Foreca 天气实体会产生一个请求，且每个请求都会计入您套餐的每日请求限额。全天候每隔几分钟调用一次此动作，所消耗的请求数可能会超过常规更新。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
