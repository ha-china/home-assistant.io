---
title: "获取电价"
action: green_planet_energy.get_prices
domain: green_planet_energy
response: required
description: "从 Green Planet Energy 获取即将到来的 15 分钟电价时段。"
related_actions:
  - green_planet_energy.get_cheapest_duration
---

使用此动作获取即将到来的 15 分钟电价时段。它通过响应变量返回价格，因此你可以在同一自动化或脚本的后续步骤中使用这些价格。

{% include actions/ui_header.md %}

此动作返回数据，而不会更改你家中的任何内容，因此需要有个地方存放其结果。请将其与模板传感器配合使用，就像[将即将到来的价格显示为图表](/home-assistant/integrations/green_planet_energy/#show-upcoming-prices-as-a-chart)示例中那样。

要从自动化或脚本获取价格：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **Then do** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Green Planet Energy: 获取电价**。
6. 在 **配置条目** 下，选择你的 Green Planet Energy 集成。
7. 将 **小时数** 设置为要获取的小时数。
8. 选择 **保存**。

随后，价格会存入你设置的模板传感器中，可直接在仪表盘上使用。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
配置条目:
  description: 要从中获取价格的 Green Planet Energy 集成。
  required: true
小时数:
  description: 要返回的小时数，从当前 15 分钟时段开始。接受 0.25 到 24，以 0.25 为步长。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `green_planet_energy.get_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: green_planet_energy.get_prices
  data:
    config_entry_id: 1234567890abcdef1234567890abcdef
    hours: 6
  response_variable: result
{% endexample %}

这会获取接下来 6 小时的价格，并将响应存储到 `result` 中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要从中获取价格的 Green Planet Energy 配置条目的 ID。
    先在 UI 中构建一次此动作，然后切换到 YAML 以查看你的配置条目的 ID。
  required: true
  type: string
hours:
  description: >
    要返回的小时数，从当前 15 分钟时段开始。
    接受 0.25 到 24，以 0.25 为步长。
  required: true
  type: float
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应是一个映射，包含请求的小时数和价格时段列表。超出可用数据范围（今天和明天）的时段会被省略。

- `hours_requested`：请求的小时数。
- `prices`：返回的 15 分钟价格时段列表。每个时段包括：
  - `start`：时段开始时间戳，采用 ISO 8601 格式。
  - `end`：时段结束时间戳，采用 ISO 8601 格式。
  - `price`：电价，单位为 EUR/kWh。

缩短后的响应示例：

```yaml
hours_requested: 2.0
prices:
  - start: "2026-03-24T10:00:00+01:00"
    end: "2026-03-24T10:15:00+01:00"
    price: 0.284375
  - start: "2026-03-24T10:15:00+01:00"
    end: "2026-03-24T10:30:00+01:00"
    price: 0.28125
```

## 须知

- 价格会发布今天和明天的数据。如果你请求的小时数超过这个范围，没有数据的时段会从响应中剔除，而不是以零返回。
- 明天的价格并非全天都可用。在它们发布之前，如果请求范围延伸到明天，返回的时段数会少于你请求的数量。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
