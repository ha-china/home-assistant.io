---
title: "获取指定日期的价格"
action: omie.get_prices_for_date
domain: omie
response: required
description: "检索西班牙、葡萄牙或两国在特定日期的 OMIE 电力现货价格。"
---

使用此动作（action）可检索西班牙、葡萄牙或两国在特定日期的日前电力现货价格。

OMIE 传感器始终反映当前价格。此动作则允许您获取任何已发布日期的价格，这在您想要提前查看时非常有用。例如，您可以比较明天的价格，或安排电器在最便宜的时段运行。

次日的价格每天大约在欧洲中部时间（CET/CEST）13:30 发布。如果您请求的日期尚未发布，该动作会报告价格不可用。同样，如果您请求的日期早于开始提供 15 分钟粒度价格的日期，该动作会报告该日期没有价格，并告知您可以请求的最早日期。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取价格：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OMIE - Spain and Portugal electricity prices: Get prices for date**。
6. 选择您想要的 **Date**，并选择要获取价格的 **Countries**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `prices`。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Date:
  description: 要获取价格的日期。
  required: true
Countries:
  description: 要获取价格的国家。可选择西班牙、葡萄牙或两者。默认选择两者。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `omie.get_prices_for_date`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: omie.get_prices_for_date
  data:
    date: "2026-07-08"
    countries:
      - es
      - pt
  response_variable: prices
{% endexample %}

这会获取指定日期西班牙和葡萄牙两国的价格。

### YAML 中的选项

{% options_yaml %}
date:
  description: >
    要获取价格的日期，格式为 YYYY-MM-DD。
  required: true
  type: date
countries:
  description: >
    要获取价格的国家。列表中包含 es、pt 或两者。
    默认为两者。
  required: true
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应中包含每个所请求国家对应的键：`es` 代表西班牙，`pt` 代表葡萄牙。如果您请求了两个国家，则两个键都存在。

每个键包含一个 15 分钟间隔的列表。每个间隔包含以下字段：

- `start`: 间隔的开始时间，采用 CET/CEST 时区。
- `end`: 间隔的结束时间，采用 CET/CEST 时区。
- `price`: 该间隔的电力现货价格，单位为 €/kWh。

响应的简化示例如下：

```yaml
es:
  - start: "2026-07-08T00:00:00+02:00"
    end: "2026-07-08T00:15:00+02:00"
    price: 0.03415
  - start: "2026-07-08T00:15:00+02:00"
    end: "2026-07-08T00:30:00+02:00"
    price: 0.03521
pt:
  - start: "2026-07-08T00:00:00+02:00"
    end: "2026-07-08T00:15:00+02:00"
    price: 0.0361
  - start: "2026-07-08T00:15:00+02:00"
    end: "2026-07-08T00:30:00+02:00"
    price: 0.0372
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
