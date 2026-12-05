---
title: "获取指定日期的价格指数"
action: nordpool.get_price_indices_for_date
domain: nordpool
response: required
description: "检索指定日期的价格指数。"
related_actions:
  - nordpool.get_prices_for_date
---

**Nord Pool: Get price indices for date** 动作会以您选择的分辨率时间，检索任何已发布价格的日期的价格信息。

例如，您可以在基于触发器的模板传感器中使用该结果。

{% include actions/ui_header.md %}

要在自动化或脚本中获取某一天的价格指数：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Nord Pool: Get price indices for date**。
6. 选择 **Config entry** 和 **Date**。可选地，设置 **Areas**、**Currency** 和 **Resolution**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `prices`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 此动作要使用的 Nord Pool 配置条目。
  required: true
Date:
  description: 要获取价格指数的日期。仅允许从过去两个月到未来一天的日期。
  required: true
Areas:
  description: 要获取价格的一个或多个市场区域。如果留空，则使用配置条目中的区域。
  required: false
Currency:
  description: 获取价格所用的货币。如果留空，则使用配置条目中的货币。
  required: false
Resolution:
  description: 价格的分辨率时间，以分钟为单位。可选 15、30 或 60。默认为 60。
  required: false
{% endoptions_ui %}

{% note %}
公共 API 仅提供最多过去两个月的历史价格信息。尽管 Nord Pool 运行在 CET/CEST 时区，但所有数据均以 UTC 返回。明天的价格通常在 CET/CEST 时间 13:00 左右发布。提前请求会返回错误。
{% endnote %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nordpool.get_price_indices_for_date`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: nordpool.get_price_indices_for_date
  data:
    config_entry: 1234567890a
    date: "2024-11-10"
    areas:
      - "SE3"
      - "SE4"
    currency: "SEK"
    resolution: 15
  response_variable: prices
{% endexample %}

这将以瑞典克朗为单位，获取指定日期 SE3 和 SE4 区域的 15 分钟价格指数。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    此动作要使用的 Nord Pool 配置条目。
  required: true
  type: string
date:
  description: >
    要获取价格指数的日期。仅允许从过去两个月到未来一天的日期。
  required: true
  type: date
areas:
  description: >
    要获取价格的一个或多个市场区域。如果留空，则使用配置条目中的区域。
  required: false
  type: list
currency:
  description: >
    获取价格所用的货币。如果留空，则使用配置条目中的货币。
  required: false
  type: string
resolution:
  description: >
    价格的分辨率时间，以分钟为单位。可选 15、30 或 60。
    默认为 60。
  required: false
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应中每个请求的区域包含一个条目。每个区域包含一个价格区间列表，具有以下字段：

- `start`: 区间的开始日期和时间，UTC 时间。
- `end`: 区间的结束日期和时间，UTC 时间。
- `price`: 该区间的价格，以请求的货币每 MWh 计。

响应的简短示例如下：

```yaml
SE3:
  - start: "2024-11-10T00:00:00+00:00"
    end: "2024-11-10T00:15:00+00:00"
    price: 320.5
  - start: "2024-11-10T00:15:00+00:00"
    end: "2024-11-10T00:30:00+00:00"
    price: 298.1
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
