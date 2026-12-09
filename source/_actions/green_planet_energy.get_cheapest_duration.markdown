---
title: "获取最便宜的时间窗口"
action: green_planet_energy.get_cheapest_duration
domain: green_planet_energy
response: required
description: "在选定的时间范围内，查找给定时长下最便宜的时间窗口。"
related_actions:
  - green_planet_energy.get_prices
---

使用此动作可以为耗时在 0.5 到 24 小时之间的任务（例如运行洗碗机或为电池充电）查找最便宜的连续时间窗口。它会通过响应变量返回结果，因此您可以在同一自动化（automation）或脚本（script）的后续步骤中使用它。

{% include actions/ui_header.md %}

此动作返回数据而不是改变家中的某些东西，因此需要一个地方来存放其结果。请将它与模板传感器（template sensor）搭配使用，例如[为您的洗碗机找到最便宜的时间](/home-assistant/integrations/green_planet_energy/#find-the-cheapest-time-for-your-dishwasher)示例。

要从自动化或脚本中查找最便宜的时间窗口：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他东西调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Green Planet Energy: Get cheapest time window**。
6. 将 **Duration** 设置为该任务需要的小时数。
7. _可选_：设置 **Time range** 以将搜索限制在白天或夜间时段。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 任务需要多少小时。接受 0.5 到 24，步长为 0.25。
  required: true
Time range:
  description: "要搜索的时段：**Full day (00:00-24:00)**、**Day (06:00-18:00)** 或 **Night (18:00-06:00)**。默认为全天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `green_planet_energy.get_cheapest_duration`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: green_planet_energy.get_cheapest_duration
  data:
    duration: 3.5
    time_range: night
  response_variable: cheapest
{% endexample %}

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    任务需要多少小时。接受 0.5 到 24，步长为 0.25。
  required: true
  type: float
time_range:
  description: >
    要搜索的时段。接受的值为 `full_day`、`day`
    （06:00 至 18:00）和 `night`（18:00 至 06:00）。
  required: false
  type: string
  default: full_day
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应是一个映射，描述找到的最便宜的时间窗口：

- `duration`：请求的时长（小时）。
- `average_price`：该时间窗口内的平均电价（EUR/kWh）。
- `start_time`：时间窗口的开始时间，采用 ISO 8601 格式。
- `end_time`：时间窗口的结束时间，采用 ISO 8601 格式。
- `hours_until_start`：距离时间窗口开始还剩多少小时。
- `time_range`：所搜索的时间范围。

响应示例：

```yaml
duration: 6.25
average_price: 0.1985
start_time: "2026-06-20T11:00:00+02:00"
end_time: "2026-06-20T17:15:00+02:00"
hours_until_start: 13.3
time_range: day
```

## 需要了解的信息

- 时间窗口总是从整点开始，尽管价格是按 15 分钟的时段发布的。
- 如果将 **Time range** 留空，则搜索全天。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
