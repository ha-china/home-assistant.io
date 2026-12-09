---
title: "获取额外预报数据"
action: nws.get_forecasts_extra
domain: nws
response: required
description: "获取天气预报的额外数据。"
---

**National Weather Service (NWS)：获取额外预报数据**动作可从 National Weather Service 获取标准 [`weather.get_forecasts`](/home-assistant/integrations/weather#action-weatherget_forecasts) 动作不会返回的额外预报数据，例如详细和简短的文字描述。

当您希望自动化或脚本来显示 National Weather Service 的文字预报时，这会很有用，例如类似“降雨概率 50%，其余时间局部多云，最高气温 75°F。”这样的句子。

{% include actions/targets.md domain="weather" %}

{% include actions/ui_header.md %}

要在自动化或脚本中获取额外预报数据：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **National Weather Service (NWS)：获取额外预报数据**。
6. 选择天气实体作为目标，然后选择**预报类型**。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Forecast type:
  description: 天气预报的范围。可以是每小时或每天两次。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nws.get_forecasts_extra`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: nws.get_forecasts_extra
  target:
    entity_id: weather.khou
  data:
    type: twice_daily
  response_variable: weather_forecast
{% endexample %}

这会获取额外预报数据并将其存储在 `weather_forecast` 变量中。

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    天气预报的范围。可以是 `hourly` 或 `twice_daily`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应是目标天气实体的映射，每个实体包含一个 `forecast` 字段。`forecast` 字段是给定时间点的预报状况列表。每个条目可以包含：

- `datetime`：预报状况的开始时间。
- `short_description`：天气状况的简短描述。
- `is_daytime`：预报时段是否在白天。仅为 `twice_daily` 预报设置。
- `detailed_description`：预报的详细文字描述。仅为 `twice_daily` 预报设置。

对于 `twice_daily` 预报，响应类似于以下内容：

{% example %}
output: |
  weather.khou:
    forecast:
      - datetime: "2023-02-17T14:00:00+00:00"
        is_daytime: true
        detailed_description: >-
          50% chance of rain, otherwise partly cloudy with a high of 75°F.
        short_description: "Partly sunny then slight chance showers and thunderstorms"
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
