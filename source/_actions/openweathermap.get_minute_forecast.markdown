---
title: "获取逐分钟预报"
action: openweathermap.get_minute_forecast
domain: openweathermap
response: required
description: "从 OpenWeatherMap 获取未来一小时的逐分钟降水预报。"
---

使用此动作获取未来一小时的逐分钟降水预报，例如用于决定是否启动花园洒水器，或在降雨来临前给自己发送提醒。它会返回未来 60 分钟每分钟的降雨或降雪预报，作为[响应数据](/home-assistant/docs/automation/action/#action-response-data)。

{% important %}
逐分钟预报仅在 OpenWeatherMap 集成模式设置为 `v3.0` 时可用。如果模式设置为 `current`、`forecast` 或 `air pollution`，该动作将失败。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中获取逐分钟预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenWeatherMap: Get minute forecast**。
6. 选择您想要获取预报的 OpenWeatherMap 天气实体。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `weather_forecast`。
8. 选择 **Save**。

### 界面中的选项

此动作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `openweathermap.get_minute_forecast`。由于它会返回数据，您需要将结果存储在响应变量中。一个基本示例如下：

{% example %}
action: |
  action: openweathermap.get_minute_forecast
  target:
    entity_id: weather.openweathermap
  response_variable: weather_forecast
{% endexample %}

### YAML 中的选项

此动作除目标外没有其他选项。

{% include actions/targets.md domain="weather" %}

## 响应数据

{% include actions/response.md %}

该动作会返回每个目标天气实体的预报，以其实体 ID 作为键。对于每个实体，响应包含一个 `forecast` 字段，其中包含 60 个条目的列表，对应未来一小时的每一分钟。每个条目具有以下字段：

- `datetime`：预报状况的时间。
- `precipitation`：预报的降水量，单位为毫米每小时。

一个精简的响应示例如下：

```yaml
weather.openweathermap:
  forecast:
    - datetime: "2024-10-19T18:59:00+00:00"
      precipitation: 5.46
    - datetime: "2024-10-19T19:00:00+00:00"
      precipitation: 5.62
    - datetime: "2024-10-19T19:01:00+00:00"
      precipitation: 5.62
```

## 了解更多

- 预报覆盖接下来的 60 分钟，每分钟一个条目。
- `precipitation` 值为 0 表示该分钟预计没有降雨或降雪。
- 预报的准确性取决于 OpenWeatherMap 为您所在位置提供的数据。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
