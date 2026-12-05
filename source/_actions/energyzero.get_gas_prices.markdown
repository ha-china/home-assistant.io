---
title: "获取燃气价格"
action: energyzero.get_gas_prices
domain: energyzero
response: required
description: "从 EnergyZero 请求燃气价格。"
related_actions:
  - energyzero.get_energy_prices
---

**EnergyZero: 获取燃气价格**动作会从 EnergyZero 获取您所选时段的动态燃气价格。

例如，您可以使用结果在模板传感器中显示价格。

{% include actions/ui_header.md %}

要在自动化或脚本中获取燃气价格：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **EnergyZero: 获取燃气价格**。
6. 选择要使用的 **配置条目**，并选择是否包含增值税（VAT）。可选地，设置 **开始** 和 **结束** 时间。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 此动作要使用的 EnergyZero 配置条目。
  required: true
Including VAT:
  description: 开启后价格中包含增值税（VAT）。
  required: true
Start:
  description: 获取价格的起始日期和时间。如果省略，默认为今天。
  required: false
End:
  description: 获取价格的截止日期和时间。如果省略，默认为今天。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `energyzero.get_gas_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: energyzero.get_gas_prices
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    incl_vat: true
  response_variable: gas_prices
{% endexample %}

这将获取今天的燃气价格，包含增值税（VAT）。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    此动作要使用的 EnergyZero 配置条目。
  required: true
  type: string
incl_vat:
  description: >
    开启后价格中包含增值税（VAT）。
  required: true
  default: true
  type: boolean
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

响应包含一个 `prices` 列表。每个条目包含以下字段：

- `timestamp`: 价格适用的日期和时间。
- `price`: 该时间戳对应的燃气价格。

响应的简化示例如下：

```yaml
prices:
  - timestamp: "2023-09-25 03:00:00+00:00"
    price: 1.1
  - timestamp: "2023-09-25 04:00:00+00:00"
    price: 1.05
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
