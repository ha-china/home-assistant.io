---
title: "获取逐分钟预报"
action: foreca.get_minute_forecast
domain: foreca
description: "从 Foreca 获取未来一小时每分钟的降水率。"
---

使用此动作获取未来一小时的逐分钟降水预报，例如在雨到来之前关闭天窗或推迟给花园浇水。它以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回未来 60 分钟每分钟的预报降水率。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作获取逐分钟预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要读取的数据。在 **By target** 下（参见[目标](#targets)），选择您想要预报的位置对应的 Foreca 天气实体。您也可以选择一个区域、一个设备或一个标签。
6. 从该目标显示的动作中，选择 **Get minute forecast**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `minute_forecast`。
8. 选择 **Save**。

### 界面中的选项

此动作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `foreca.get_minute_forecast`。由于它会返回数据，您需要将结果存储在一个响应变量中。一个基本示例如下：

{% example %}
action: |
  action: foreca.get_minute_forecast
  target:
    entity_id: weather.home
  response_variable: minute_forecast
{% endexample %}

### YAML 中的选项

此动作除目标外没有其他选项。

{% include actions/targets.md domain="weather" entity_type="Foreca weather entity" example="weather.home" %}

## 响应数据

此动作会返回每个目标天气实体的预报，以其实体 ID 作为键。对于每个实体，响应包含一个 `resolution` 字段和一个 `forecast` 字段。

`resolution` 是预报的时间分辨率（单位为分钟）。当预报是雷达临近预报（nowcast）时为 `1`，该预报覆盖欧洲和美国本土；其他地区为 `60`。

`forecast` 是一个最多包含 60 个条目的列表，对应未来一小时的每一分钟。API 返回的没有有效时间的分钟会被省略，因此列表可能会更短。每个条目包含以下字段：

- `datetime`：预报对应的分钟。
- `precipitation`：预报的降水率，单位为该天气实体的降水单位每小时。对于预报中没有降水率的分钟，其值为 `null`。

一个精简的响应示例如下：

{% example %}
output: |
  weather.home:
    resolution: 1
    forecast:
      - datetime: "2026-11-06T11:20:00+02:00"
        precipitation: 0
      - datetime: "2026-11-06T11:21:00+02:00"
        precipitation: 0.4
      - datetime: "2026-11-06T11:22:00+02:00"
        precipitation: 1.27
{% endexample %}

## 了解更多

- 每次调用都会从 Foreca Weather API 请求新数据，每个目标 Foreca 天气实体会产生一个请求，且每个请求都会计入您套餐的每日请求限额。全天候每隔几分钟调用一次此动作，所消耗的请求量可能会超过常规更新。
- `precipitation` 值为 0 表示该分钟预计不会下雨或下雪。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
