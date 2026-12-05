---
title: "获取价格预测"
action: ecosmart.get_forecasts
domain: ecosmart
response: required
description: "从 ecosmart 获取新西兰某个接入点（connection point）的批发价格预测。"
---

使用此动作可以获取你的某个接入点（connection point）未来半小时时段的批发价格预测。该预测来自市场公布的价格计划，因此其可预测的时间跨度在一天中会有所变化，而且它只是预测，并非对你实际支付价格的承诺。

例如，你可以利用该结果，在预测价格最便宜的半小时启动热泵或为电池充电。

此动作每次运行时都会请求 ecosmart API，且每次运行都会计入与现货价格传感器相同的每分钟请求限额。请在需要最新预测时运行它，例如在短期价格计划重新发布的每 30 分钟运行一次，而不是每分钟运行。

{% include actions/ui_header.md %}

要在自动化或脚本中获取价格预测：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ecosmart: Get price forecast**。
6. 选择要预测的 **Connection point**。密钥上的每个接入点都是一个独立的设备，以你账单上的 ICP 编号命名。
7. 在 **Response variable** 字段中，输入一个用于存储预测的名称，例如 `forecast`。你将在后续步骤中使用此名称来读取预测。
8. 选择 **Save**。

此动作不支持目标。你需要在其专属字段中选择接入点，而不是通过区域、实体或标签来选择。

### UI 中的选项

{% options_ui %}
Connection point:
  description: 要获取价格预测的接入点（ICP）。密钥上的每个 ICP 都是一个独立的设备，以你账单上的 ICP 编号命名。价格按电网退出点（grid exit point）设定，因此共享同一电网退出点的接入点会获得相同的预测。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ecosmart.get_forecasts`。请将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: ecosmart.get_forecasts
  data:
    device_id: <id>
  response_variable: forecast
{% endexample %}

这会获取该接入点的价格预测。获取设备 ID 最简单的方法是在 UI 编辑器中选择接入点，然后切换到 YAML。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要获取价格预测的接入点（ICP）设备的 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含 `forecasts`：一个预测半小时时段的列表，按时间从早到晚排序。当你的电网退出点没有发布预测时，该列表为空。其可预测的时间跨度在一天中会有所变化，通常远小于一周。

每个预测的半小时时段包含以下字段：

- `start_time`：半小时时段的开始时间，采用 UTC。
- `price`：预测批发价格，单位为每千瓦时美分（含 GST），与现货价格传感器使用相同的单位。该值可以为负数。
- `price_excl_gst`：相同价格，但不含 GST。

响应的简化示例如下：

```yaml
forecasts:
  - start_time: "2026-08-24T15:00:00+00:00"
    price: 3.8238
    price_excl_gst: 3.325
  - start_time: "2026-08-24T15:30:00+00:00"
    price: 0.2289
    price_excl_gst: 0.199
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
