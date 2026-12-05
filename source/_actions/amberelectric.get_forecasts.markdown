---
title: "获取价格预测"
action: amberelectric.get_forecasts
domain: amberelectric
response: required
description: "从 Amber Electric 获取某个站点和通道的价格预测。"
---

使用此动作从 Amber Electric 获取您某个通道的价格预测，例如一般用电、受控负载或上网馈电。

例如，您可以使用结果在最便宜的预测时段启动电器。

{% include actions/ui_header.md %}

要在自动化或脚本中获取价格预测：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Amber Electric: Get price forecasts**。
6. 选择站点的 **Config entry** 以及要获取的 **Channel type**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要获取价格预测的 Amber Electric 站点。
  required: true
Channel type:
  description: 要获取价格预测的通道。可选 general、controlled load 或 feed-in。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amberelectric.get_forecasts`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: amberelectric.get_forecasts
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    channel_type: general
  response_variable: forecasts
{% endexample %}

这将获取 general 通道的价格预测。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要获取价格预测的 Amber Electric 站点。
  required: true
  type: string
channel_type:
  description: >
    要获取价格预测的通道。可选 general、controlled_load
    或 feed_in。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `forecasts` 列表。每个预测时段包含以下字段：

- `duration`：时段的长度（分钟）。
- `date`：时段的日期。
- `nem_date`：以国家电力市场（NEM）时间表示的时段结束时间。
- `per_kwh`：预测价格（美元/千瓦时）。
- `spot_per_kwh`：批发现货价格（美元/千瓦时）。
- `start_time`：时段的开始时间。
- `end_time`：时段的结束时间。
- `renewables`：该时段电网中可再生能源的百分比。
- `spike_status`：该时段是否预测到价格飙升。
- `descriptor`：价格的描述，例如 `low`、`neutral` 或 `high`。

响应的简化示例如下：

```yaml
forecasts:
  - duration: 30
    date: "2024-01-01"
    nem_date: "2024-01-01T12:30:00+10:00"
    per_kwh: 0.08
    spot_per_kwh: 0.04
    start_time: "2024-01-01T12:00:00+10:00"
    end_time: "2024-01-01T12:30:00+10:00"
    renewables: 45
    spike_status: "none"
    descriptor: "low"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
