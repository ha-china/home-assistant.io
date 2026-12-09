---
title: "创建任务"
action: todoist.new_task
domain: todoist
description: "创建一个新的 Todoist 任务并将其添加到项目中。"
---

使用此动作创建一个新的 Todoist 任务。除了基本的待办事项动作之外，此动作还让您对任务有更多控制，可以设置项目、分区、标签、指派人、优先级、截止日期和提醒。

这在自动化中非常实用，例如在垃圾收集日的前一天晚上添加一个带有截止日期的“倒垃圾”任务，这样它会自动显示在 Todoist 中。

当您将项目和标签留空时，任务会进入您的**收件箱**项目。

{% include actions/ui_header.md %}

要从自动化或脚本创建新任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**那么执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Todoist: Create task**。
6. 输入任务的**内容**，并可选择设置其他任何字段。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Content:
  description: 任务的名称。
  required: true
Description:
  description: 任务的描述。
  required: false
Project:
  description: 此任务应所属项目的名称。
  required: false
Section:
  description: 项目中要添加此任务的分区的名称。
  required: false
Labels:
  description: 要应用于此任务的任何标签，以逗号分隔。
  required: false
Assignee:
  description: 共享项目中要指派此任务的成员的用户名。
  required: false
Priority:
  description: 此任务的优先级，从 1（普通）到 4（紧急）。
  required: false
Due date string:
  description: 此任务的截止时间，以自然语言表示。
  required: false
Due date language:
  description: 截止日期字符串的语言。
  required: false
Due date:
  description: 此任务的截止时间，格式为 YYYY-MM-DD 或 YYYY-MM-DD HH:MM，使用 UTC 时区。
  required: false
Reminder date string:
  description: 应提醒您此任务的时间，以自然语言表示。
  required: false
Reminder date language:
  description: 提醒日期字符串的语言。
  required: false
Reminder date:
  description: 应提醒您此任务的时间，格式为 YYYY-MM-DD HH:MM，使用 UTC 时区。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `todoist.new_task`。一个基本示例如下：

{% example %}
action: |
  action: todoist.new_task
  data:
    content: "Pick up the mail"
    project: "Errands"
    labels: "Homework,School"
    priority: 3
    due_date: "2017-09-12 14:00"
{% endexample %}

这会在 Errands 项目中创建任务“Pick up the mail”。

### YAML 中的选项

{% options_yaml %}
content:
  description: >
    任务的名称。
  required: true
  type: string
description:
  description: >
    任务的描述。
  required: false
  type: string
project:
  description: >
    此任务应所属项目的名称。默认为您的收件箱项目。
  required: false
  type: string
section:
  description: >
    项目中要添加此任务的分区的名称。
  required: false
  type: string
labels:
  description: >
    要应用于此任务的任何标签，以逗号分隔。
  required: false
  type: string
assignee:
  description: >
    共享项目中要指派此任务的成员的用户名。
  required: false
  type: string
priority:
  description: >
    此任务的优先级，从 1（普通）到 4（紧急）。
  required: false
  type: integer
due_date_string:
  description: >
    此任务的截止时间，以自然语言表示。与截止日期互斥。
  required: false
  type: string
due_date_lang:
  description: >
    截止日期字符串的语言。
  required: false
  type: string
due_date:
  description: >
    此任务的截止时间，格式为 YYYY-MM-DD 或 YYYY-MM-DD HH:MM，使用 UTC 时区。与截止日期字符串互斥。
  required: false
  type: string
reminder_date_string:
  description: >
    应提醒您此任务的时间，以自然语言表示。与提醒日期互斥。
  required: false
  type: string
reminder_date_lang:
  description: >
    提醒日期字符串的语言。
  required: false
  type: string
reminder_date:
  description: >
    应提醒您此任务的时间，格式为 YYYY-MM-DD HH:MM，使用 UTC 时区。与提醒日期字符串互斥。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 对于日常任务，您也可以使用[待办事项](/home-assistant/integrations/todo/)集成中的动作来创建、更新和删除待办事项。
- 截止日期字符串和截止日期互斥，请使用其中之一。
- 提醒日期字符串和提醒日期互斥，请使用其中之一。
- 当您将项目留空时，任务会进入您的**收件箱**项目。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：添加垃圾收集提醒

在垃圾收集日的前一天晚上，添加一个带有截止日期的 Todoist 任务，这样它会显示在您的列表中。

- **触发器**：时间
  - **时间**：`18:00`
- **条件**：时间
  - **星期几**：星期二
- **动作**：Todoist: Create task

{% details "YAML example for a bin collection reminder" %}

{% example %}
automation: |
  alias: "Add bin collection task"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: time
      weekday:
        - tue
  actions:
    - action: todoist.new_task
      data:
        content: "Take out the bins"
        due_date_string: "tomorrow at 7am"
        due_date_lang: "en"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
