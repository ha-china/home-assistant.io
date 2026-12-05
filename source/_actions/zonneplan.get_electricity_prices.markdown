---
title: "获取电价"
action: zonneplan.get_electricity_prices
domain: zonneplan
description: "返回 Zonneplan 账户的电价，按小时或按一刻钟。"
---

**Zonneplan: Get electricity prices** 动作会返回集成从 Zonneplan 获取的所有电价，按小时或按一刻钟。这些价格是 EUR/kWh 的全包价格，与价格传感器显示的价格相同。

列表从前一天下午开始，到今天结束。在 Zonneplan 发布明天的价格之后（通常在欧洲中部时间 13:00 左右），列表会延伸到明天结束。该动作使用上次更新时的价格，因此不会联系 Zonneplan。

{% include actions/ui_header.md %}

要在自动化或脚本中获取电价：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Zonneplan: Get electricity prices**。
6. 选择您的 Zonneplan 账户的 **Config entry**，以及一个 **Interval**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `electricity_prices`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要获取其价格的 Zonneplan 配置条目。
  required: true
Interval:
  description: 选择 **Hour**（默认选中）以获取每小时的价格，或选择 **Quarter hour** 以获取每 15 分钟的价格。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zonneplan.get_electricity_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: zonneplan.get_electricity_prices
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    interval: quarter
  response_variable: electricity_prices
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要获取其价格的 Zonneplan 配置条目。
  required: true
  type: string
interval:
  description: >
    `hour` 表示每小时的价格，`quarter` 表示每 15 分钟的价格。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

响应包含一个按时间排序的 `prices` 列表。每个条目包含以下字段：

- `start`：小时或一刻钟的开始时间，UTC 时间。
- `end`：小时或一刻钟的结束时间，UTC 时间。
- `price`：EUR/kWh 的全包电价。

响应的简化示例如下：

```yaml
prices:
  - start: "2026-11-03T23:00:00+00:00"
    end: "2026-11-04T00:00:00+00:00"
    price: 0.2604541
  - start: "2026-11-04T00:00:00+00:00"
    end: "2026-11-04T01:00:00+00:00"
    price: 0.2398012
```

如果 Zonneplan 账户没有电力合同，该动作将失败并报错。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
