---
title: "向 Google 表格追加数据"
action: google_sheets.append_sheet
domain: google_sheets
description: "向 Google Sheets 文档添加数据行。"
related_actions:
  - google_sheets.get_sheet
---

使用此操作向设置集成（integration）时创建的 Google Sheets 文档添加数据行。这对于存储来自 Home Assistant 的数据以供进一步处理非常方便，例如随时间记录能源使用情况。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中追加数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Sheets: Append data to Google sheet**。
6. 在 **Integration** 下，选择要添加到的 **Sheet**。
7. 可选：设置 **Worksheet** 以及是否添加 **Created** 列。
8. 设置要追加的 **Data**。
9. 选择 **Save**。

此操作不支持目标。您需要通过 **Config entry** 字段选择文档，而不是选择区域（area）、设备（device）、实体（entity）或标签。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 要添加到的 Google Sheets 文档。
  required: true
Worksheet:
  description: 工作表的名称。默认为文档中的第一个工作表。
  required: false
Add created column:
  description: "是否在追加的数据中添加一个包含日期和时间的 `created` 列。"
  required: false
Data:
  description: 要追加的数据。为单行提供一个映射，或为多行提供映射列表。每个映射的键将成为列名。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `google_sheets.append_sheet`。一个基本示例如下：

{% example %}
action: |
  action: google_sheets.append_sheet
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    worksheet: "Car Charging"
    add_created_column: false
    data:
      Date: "{{ now().strftime('%-d-%b-%y') }}"
      KWh: "{{ states('input_number.car_charging_kwh') | float(0) }}"
      Cost: "{{ states('input_number.car_charging_cost') | float(0) }}"
{% endexample %}

这将追加一行包含日期、能源和费用的数据。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要添加到的 Google Sheets 文档。
  required: true
  type: string
worksheet:
  description: 工作表的名称。默认为文档中的第一个工作表。
  required: false
  type: string
add_created_column:
  description: "是否在追加的数据中添加一个包含日期和时间的 `created` 列。"
  required: false
  type: boolean
  default: true
data:
  description: 要追加的数据。为单行提供一个映射，或为多行提供映射列表。每个映射的键将成为列名。
  required: true
  type: map
{% endoptions_yaml %}

{% include actions/try_it.md %}

### 自动化：一次追加多行

您可以通过将映射列表作为数据传入，在一次调用中追加多行。

{% details "YAML example for appending multiple rows" %}

{% example %}
action: |
  action: google_sheets.append_sheet
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    worksheet: "Car Charging"
    data:
      - Item: "Car 1 cost"
        Cost: "{{ states('input_number.car_1_charging_cost') | float(0) }}"
      - Item: "Car 2 cost"
        Cost: "{{ states('input_number.car_2_charging_cost') | float(0) }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
