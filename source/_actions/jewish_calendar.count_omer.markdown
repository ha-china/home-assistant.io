---
title: "数算 Omer"
action: jewish_calendar.count_omer
domain: jewish_calendar
response: required
description: "返回在指定日期数算 Omer 的用语。"
---

**Jewish Calendar: Count the Omer** 动作返回在指定日期数算 Omer 的用语。

当你希望自动化或脚本来播报或显示每日的 Omer 计数时，这非常有用，例如作为 Omer 期间晚间例行流程的一部分。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。相反，你需要提供要数算的日期和传统。

{% include actions/ui_header.md %}

要从自动化或脚本中数算 Omer：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Jewish Calendar: Count the Omer**。
6. 选择 **Nusach**，并可选择设置 **Date**、**After sunset** 和 **Language**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Date:
  description: 要数算 Omer 的日期。默认为今天。
  required: false
After sunset:
  description: 对给定日期使用下一个希伯来历日（从日落开始）。如果日期为空，则忽略此选项。默认为开启。
  required: false
Nusach:
  description: 数算 Omer 所用的 nusach（传统）。可选 Sfarad、Ashkenaz、Adot Mizrah 或 Italian。
  required: true
Language:
  description: 数算 Omer 所用的语言。支持的语言为英语、希伯来语和法语。默认为希伯来语。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `jewish_calendar.count_omer`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: jewish_calendar.count_omer
  data:
    nusach: sfarad
    date: "2025-05-20"
    language: en
  response_variable: omer
{% endexample %}

这会数算给定日期的 Omer，并将结果存储在 `omer` 变量中。

### YAML 中的选项

{% options_yaml %}
date:
  description: >
    要数算 Omer 的日期。默认为今天。
  required: false
  type: date
after_sunset:
  description: >
    对给定日期使用下一个希伯来历日（从日落开始）。
    如果日期为空，则忽略此选项。
  required: false
  type: boolean
  default: true
nusach:
  description: >
    数算 Omer 所用的 nusach（传统）。可选 `sfarad`、
    `ashkenaz`、`adot_mizrah` 或 `italian`。
  required: true
  type: string
  default: sfarad
language:
  description: >
    数算 Omer 所用的语言。支持的值为 `en`、`he`
    和 `fr`。默认为希伯来语。
  required: false
  type: string
  default: he
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回以下数据：

- `message`：数算 Omer 的用语。如果给定日期没有 Omer 计数，则为空。
- `weeks`：已数算的完整周数。
- `days`：超出完整周数的天数。
- `total_days`：已数算的总天数。

对于上面的示例，响应类似于：

{% example %}
output: |
  message: >-
    Today is the thirty-seventh day, which are five weeks and two days of the
    Omer
  weeks: 5
  days: 2
  total_days: 37
{% endexample %}

{% include actions/more_examples.md %}

### 用希伯来语数算今天的 Omer

对于最简调用，只需提供必需的 nusach。如果不提供日期，此动作会数算当前的希伯来历日（会考虑当前时间相对于日落的位置），并默认以希伯来语返回文本。

{% example %}
action: |
  action: jewish_calendar.count_omer
  data:
    nusach: sfarad
  response_variable: omer
{% endexample %}

这将返回类似于以下的响应：

{% example %}
output: |
  message: היום ארבעה עשר יום שהם שני שבועות לעומר
  weeks: 2
  days: 0
  total_days: 14
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
