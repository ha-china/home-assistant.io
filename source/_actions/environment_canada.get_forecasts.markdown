---
title: "获取天气预报"
action: environment_canada.get_forecasts
domain: environment_canada
response: required
description: "从 Environment Canada 获取原始的每日和每小时天气预报数据。"
related_actions:
  - environment_canada.get_alerts
  - environment_canada.get_precipitation_forecast
  - environment_canada.set_radar_type
---

使用此动作可以从 Environment Canada 获取你的某个天气实体的原始天气预报数据。它会同时返回每日天气预报和每小时天气预报，你可以在同一个自动化或脚本的后续步骤中使用这些数据，例如构建一个包含即将到来天气状况的模板传感器。

{% include actions/ui_header.md %}

要在自动化或脚本中获取天气预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你想要读取的天气实体。
6. 在该目标显示的动作中，在 **Environment Canada** 下，选择 **Get forecasts**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `forecasts`。
8. 选择 **Save**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `environment_canada.get_forecasts`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: environment_canada.get_forecasts
  target:
    entity_id: weather.home
  response_variable: forecasts
{% endexample %}

这会将 `weather.home` 的每日和每小时天气预报存储在 `forecasts` 中。

{% include actions/targets.md domain="weather" %}

## 响应数据

{% include actions/response.md %}

响应以每个目标天气实体的实体 ID 为键。对于每个实体，响应包含两个列表：

- `daily_forecast`：每日天气预报条目。
- `hourly_forecast`：每小时天气预报条目。

每个条目都有一个 `timestamp` 字段，以及 Environment Canada 提供的天气预报字段，例如 `text_summary`、`temperature` 和降水概率。

```yaml
weather.home:
  daily_forecast:
    - timestamp: "2024-01-01T12:00:00+00:00"
      text_summary: Sunny
      temperature: 4
  hourly_forecast:
    - timestamp: "2024-01-01T13:00:00+00:00"
      temperature: 3
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
