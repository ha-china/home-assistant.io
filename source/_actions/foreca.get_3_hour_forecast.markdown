---
title: "获取 3 小时预报"
action: foreca.get_3_hour_forecast
domain: foreca
description: "以 3 小时为间隔获取未来 14 天的 Foreca 预报。"
---

**获取 3 小时预报**动作以 3 小时为间隔返回未来 14 天的 Foreca 预报，作为[响应数据](/home-assistant/docs/automation/action/#action-response-data)。[`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 的逐小时预报仅覆盖 7 天，其每日预报每天只有一条数据。使用此动作可以按一天中的时段进行更远期的规划，例如两周后的周末旅行。

{% include actions/ui_header.md %}

要从自动化或脚本中获取 3 小时预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要读取的数据。在 **By target** 下（参见[目标](#targets)），选择您想要获取预报的位置所对应的 Foreca 天气实体。您也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，选择 **Get 3-hour forecast**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `three_hour_forecast`。
8. 选择 **Save**。

### UI 中的选项

此动作除了目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `foreca.get_3_hour_forecast`。由于它会返回数据，您需要将结果存储在一个响应变量中。一个基本示例如下：

{% example %}
action: |
  action: foreca.get_3_hour_forecast
  target:
    entity_id: weather.home
  response_variable: three_hour_forecast
{% endexample %}

### YAML 中的选项

此动作除了目标之外没有其他选项。

{% include actions/targets.md domain="weather" entity_type="Foreca weather entity" example="weather.home" %}

## 响应数据

此动作返回每个目标天气实体的预报，以其实体 ID 作为键。对于每个实体，响应包含一个 `forecast` 字段，其中是一个包含 112 条数据的列表，对应未来 14 天中每 3 小时的一条数据。数值使用该天气实体的单位。每条数据包含 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/#response-data) 的逐小时数据字段以及 [`foreca.get_forecasts_extra`](/home-assistant/actions/foreca.get_forecasts_extra/) 的字段。`precipitation` 和 `snow_accumulation` 是以 `datetime` 结束的 3 小时内的总量。

一个精简的响应示例如下：

{% example %}
output: |
  weather.home:
    forecast:
      - datetime: "2026-11-11T17:00:00+02:00"
        condition: rainy
        temperature: 5.7
        apparent_temperature: 2.6
        humidity: 87
        precipitation: 1.61
        precipitation_probability: 29
        precipitation_type: rain
        snow_accumulation: 0.0
        thunderstorm_probability: 0
        visibility: 25.25
{% endexample %}

## 注意事项

- 每次调用都会从 Foreca Weather API 请求最新数据：它所定位的每个 Foreca 天气实体会产生一个请求，并计入您套餐的每日请求限额。
- 如果对 Foreca 的请求失败，该动作会停止并报错 "Error fetching the 3-hour forecast."。请在您的 Foreca 开发者账户的 **My API** 页面查看剩余请求数。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
