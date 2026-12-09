---
title: "获取能源价格"
action: energyzero.get_energy_prices
domain: energyzero
response: required
description: "从 EnergyZero 请求能源价格。"
related_actions:
  - energyzero.get_gas_prices
---

**EnergyZero: Get energy prices** 动作会从 EnergyZero 获取您所选时段的动态能源价格。

您可以按小时或每 15 分钟的间隔获取市场电价或全包电价。默认情况下，无论您在[集成选项](/home-assistant/integrations/energyzero/#options)中选择了哪种**电价间隔**，该动作都会返回每小时的市场价格。为此动作选择价格类型或间隔不会更改您的集成选项或传感器。

例如，您可以使用结果在模板传感器中显示价格。

{% include actions/ui_header.md %}

要在自动化或脚本中获取能源价格：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **EnergyZero: Get energy prices**。
6. 选择要使用的 **Config entry**，并选择是否包含增值税（VAT）。
7. 可选：选择 **Price type** 和 **Interval**，并设置 **Start** 和 **End**。例如，选择 **All-in** 和 **Quarter-hourly** 以获取每 15 分钟的全包价格。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 用于此动作的 EnergyZero 配置条目。
  required: true
Including VAT:
  description: 打开以在所选的市场价格或全包价格中包含增值税。默认启用。
  required: true
Price type:
  description: 选择 **Market**（默认）以获取市场价格，或选择 **All-in** 以获取 EnergyZero 的全包价格。
  required: false
Interval:
  description: 选择 **Hourly**（默认）以获取每小时价格，或选择 **Quarter-hourly** 以获取每 15 分钟的价格。这与为您的传感器配置的间隔无关。
  required: false
Start:
  description: 获取价格的起始日期和时间。如果省略，默认为今天。
  required: false
End:
  description: 获取价格的截止日期和时间。如果省略，默认为今天。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `energyzero.get_energy_prices`。请将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: energyzero.get_energy_prices
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    incl_vat: true
  response_variable: energy_prices
{% endexample %}

这会获取今天的每小时市场价格（包含增值税）。要获取每 15 分钟的全包价格，请在 `data` 下添加 `price_type: all_in` 和 `interval: quarter`。将 `incl_vat: false` 设置为在任一价格类型中排除增值税。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    用于此动作的 EnergyZero 配置条目。
  required: true
  type: string
incl_vat:
  description: >
    设置为 true 以在所选的市场价格或全包价格中包含增值税，设置为 false 以排除增值税。
  required: true
  default: true
  type: boolean
price_type:
  description: >
    要获取的电价类型：`market` 表示市场价格，`all_in` 表示 EnergyZero 的全包价格。
  required: false
  default: market
  type: string
interval:
  description: >
    电价间隔：`hour` 表示每小时价格，`quarter` 表示每 15 分钟的价格。这与为您的传感器配置的间隔无关。
  required: false
  default: hour
  type: string
start:
  description: >
    获取价格的起始日期和时间。如果省略，默认为今天。
  required: false
  type: datetime
end:
  description: >
    获取价格的截止日期和时间。如果省略，默认为今天。
  required: false
  type: datetime
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含所选价格类型和间隔的 `prices` 列表。每个条目包含以下字段：

- `timestamp`: 价格适用的日期和时间。
- `price`: 该时间戳的能源价格。

响应的简短示例如下：

```yaml
prices:
  - timestamp: "2023-09-25 03:00:00+00:00"
    price: 0.05
  - timestamp: "2023-09-25 04:00:00+00:00"
    price: 0.12
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
