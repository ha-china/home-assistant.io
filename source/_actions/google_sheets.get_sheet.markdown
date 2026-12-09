---
title: "从 Google 表格获取数据"
action: google_sheets.get_sheet
domain: google_sheets
response: required
description: "从 Google Sheets 文档中检索数据行。"
related_actions:
  - google_sheets.append_sheet
---

使用此操作从 Google Sheets 文档中检索数据行，例如读取之前存储的值。此操作会返回[响应数据](/home-assistant/docs/automation/action/#action-response-data)，您可以在自动化或脚本的其余部分中使用。

{% include actions/ui_header.md %}

要从自动化或脚本中获取数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Sheets: Get data from Google sheet**。
6. 在 **Integration** 下，选择您要读取的 **Sheet**。
7. 可选：为 **Worksheet** 设置名称。默认为文档中的第一个工作表。
8. 设置要返回的 **Rows** 数量。
9. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `sheet_data`。
10. 选择 **Save**。``

此操作不支持目标。您需要通过 **Config entry** 字段选择文档，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 要读取的 Google Sheets 文档。
  required: true
Worksheet:
  description: 工作表的名称。默认为文档中的第一个工作表。
  required: false
Rows:
  description: 要返回的行数，从工作表末尾开始计算。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `google_sheets.get_sheet`。一个基本示例如下：

{% example %}
action: |
  action: google_sheets.get_sheet
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    worksheet: "Car Charging"
    rows: 2
  response_variable: sheet_data
{% endexample %}

这将返回 `Car Charging` 工作表中的最后两行。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要读取的 Google Sheets 文档。
  required: true
  type: string
worksheet:
  description: 工作表的名称。默认为文档中的第一个工作表。
  required: false
  type: string
rows:
  description: 要返回的行数，从工作表末尾开始计算。
  required: true
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此操作返回一个包含所请求行的 `range`。每一行都是一个单元格值列表。

```yaml
range:
  - - 04/07/2024
    - 9 Kw
  - - 05/07/2024
    - 8 Kw
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
