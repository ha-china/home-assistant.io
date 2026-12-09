---
title: "获取额外预报值"
action: foreca.get_forecasts_extra
domain: foreca
response: required
description: "检索标准预报中没有位置的 Foreca 预报值，例如降水类型、雪、太阳辐射、日照、日出以及每日预报的范围。"
---

**获取额外预报值**动作返回标准 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作没有对应字段的预报值，例如降水类型、积雪量和积雪深度、太阳辐射、日照时长、日出和日落时间，以及每天预报的可信度。

例如，可以用它根据预期的太阳辐射规划太阳能充电，在早晨通勤前预警道路积雪，或者当哪怕四分之一的预报场景出现霜冻时保护植物。

{% include actions/targets.md domain="weather" entity_type="Foreca weather entity" example="weather.home" %}

{% include actions/ui_header.md %}

要在自动化或脚本中获取额外预报值：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要读取的数据。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的 Foreca 天气实体。您也可以选择一个区域、一个设备或一个标签。
6. 从该目标显示的动作中，选择 **Get extra forecast values**。
7. 选择要检索的 **Forecast type**。
8. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `extra_forecast`。
9. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Forecast type:
  description: 要返回其值的预报。可以是每日或每小时。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `foreca.get_forecasts_extra`。由于此动作返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: foreca.get_forecasts_extra
  target:
    entity_id: weather.home
  data:
    type: daily
  response_variable: extra_forecast
{% endexample %}

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    要返回其值的预报。可以是 `daily` 或 `hourly`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应是目标天气实体的映射，每个实体包含一个 `forecast` 字段。`forecast` 字段是一个列表，每小时或每天一个条目，与 `weather.get_forecasts` 的条目相对应。数值使用天气实体的单位。预报中不包含的值为 `null`，因此在计算或比较中使用该值之前请先检查。

每个每小时条目包括：

- `datetime`：数值对应的时间。
- `precipitation_type`：`rain`、`mixed` 或 `snow`。
- `snow_accumulation`：在以 `datetime` 结束的一小时内降落的雪的厚度，单位为降水单位。
- `snow_depth`：地面上的积雪深度，单位为降水单位。
- `solar_radiation`：地面处的太阳辐射，单位为 W/m²。
- `thunderstorm_probability`：雷暴的概率，以百分比表示。
- `visibility`：能见度，单位为能见度单位。

每个每日条目包括：

- `datetime`：您 Home Assistant 时区中一天的开始。
- `apparent_templow`：最低体感温度。
- `max_humidity` 和 `min_humidity`：最高和最低相对湿度，以百分比表示。
- `min_dew_point`：最低露点。
- `min_visibility`：最低能见度。
- `snow_accumulation`：当天降落的雪的厚度，单位为降水单位。
- `snow_depth`：地面上的积雪深度，单位为降水单位。
- `sunshine_duration`：日照时数。
- `solar_radiation_sum`：一天内到达地面的太阳能量，单位为 Wh/m²。
- `sunrise` 和 `sunset`：日出和日落时间，UTC 格式。
- `confidence`：Foreca 对预报的信心程度：`good`、`normal` 或 `low`。
- `temperature_ensemble` 和 `templow_ensemble`：Foreca 集合预报各场景中最高和最低温度的分布范围。键 `p000`、`p025`、`p050`、`p075` 和 `p100` 分别为最低值、下四分位数、中位数、上四分位数和最高值。
- `precipitation_ensemble`：各场景中当天降水量的分布范围，单位为降水单位。键 `p010` 到 `p090` 分别为第 10、25、50、75 和 90 百分位数。

对于 `daily` 预报，响应类似于以下内容：

{% example %}
output: |
  weather.home:
    forecast:
      - datetime: "2026-11-06T00:00:00+02:00"
        apparent_templow: -4.34
        max_humidity: 99
        min_humidity: 58
        min_dew_point: -0.99
        min_visibility: 10.0
        snow_accumulation: 0.0
        snow_depth: 0.0
        sunshine_duration: 5.35
        solar_radiation_sum: 921
        sunrise: "2026-11-06T05:54:46+00:00"
        sunset: "2026-11-06T14:11:42+00:00"
        confidence: good
        temperature_ensemble:
          p000: 3.69
          p025: 4.02
          p050: 4.02
          p075: 4.02
          p100: 4.36
        templow_ensemble:
          p000: -1.28
          p025: -0.94
          p050: -0.61
          p075: -0.44
          p100: 0.38
        precipitation_ensemble:
          p010: 0
          p025: 0
          p050: 0
          p075: 0
          p090: 0
{% endexample %}

## 值得了解的信息

- 此动作读取集成（integration）已经获取的预报，因此不会使用额外的请求。
- 积雪量和积雪深度是雪的厚度，而不是其水当量。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
