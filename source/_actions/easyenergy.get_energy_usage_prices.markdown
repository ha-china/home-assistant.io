---
title: "获取用电价格"
action: easyenergy.get_energy_usage_prices
domain: easyenergy
response: required
description: "从 easyEnergy 请求用电价格。"
related_actions:
  - easyenergy.get_gas_prices
  - easyenergy.get_energy_return_prices
---

**easyEnergy: 获取用电价格**动作会从 easyEnergy 获取您使用（购买）的能源价格，并将其作为响应数据返回。

此动作不针对实体（entity）。相反，您需要选择要使用的 easyEnergy 配置条目。

{% include actions/ui_header.md %}

要在自动化或脚本中获取用电价格：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **easyEnergy: 获取用电价格**。
6. 选择要使用的**配置条目**，并根据需要设置任意选项。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 此动作要使用的 easyEnergy 配置条目。
  required: true
VAT included:
  description: 返回的价格是否包含增值税（VAT）。
  required: true
Granularity:
  description: 电价的时间间隔大小，可以是每小时或每刻钟。
  required: false
Price type:
  description: 要获取的价格类型，可以是市场价或全包价。
  required: false
Start:
  description: 获取价格的起始日期和时间。如果省略，默认为今天。
  required: false
End:
  description: 获取价格的截止日期和时间。如果省略，默认为今天。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `easyenergy.get_energy_usage_prices`。一个基本示例如下：

{% example %}
action: |
  action: easyenergy.get_energy_usage_prices
  data:
    config_entry: "013713c172577bada2874a32dbe44feb"
    incl_vat: true
  response_variable: usage_prices
{% endexample %}

这会获取用电价格并将其存储在 `usage_prices` 响应变量中。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 此动作要使用的 easyEnergy 配置条目。
  required: true
  type: string
incl_vat:
  description: 返回的价格是否包含增值税（VAT）。
  required: true
  type: boolean
  default: true
granularity:
  description: >
    电价的时间间隔大小。使用 `hour` 表示每小时价格，
    或使用 `quarter` 表示每刻钟价格。
  required: false
  type: string
  default: hour
price_type:
  description: >
    要获取的价格类型。使用 `market` 表示纯市场价格，
    或使用 `invoice` 表示全包价。
  required: false
  type: string
  default: market
start:
  description: 获取价格的起始日期和时间。如果省略，默认为今天。
  required: false
  type: datetime
end:
  description: 获取价格的截止日期和时间。如果省略，默认为今天。
  required: false
  type: datetime
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应数据是一个包含 `prices` 列表的映射。每个条目都有一个 `timestamp`（字符串）和一个 `price`（数字）。

```yaml
prices:
  - timestamp: "2023-12-09 03:00:00+00:00"
    price: 0.08418
  - timestamp: "2023-12-09 04:00:00+00:00"
    price: 0.08758
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
