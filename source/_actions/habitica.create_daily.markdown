---
title: "创建每日任务"
action: habitica.create_daily
domain: habitica
response: optional
description: "为你的 Habitica 角色创建一个每日任务。"
---

使用此动作为所选的 Habitica 角色创建一个每日任务。

{% include actions/ui_header.md %}

要从自动化或脚本中创建每日任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 创建每日任务**。
6. 选择该角色的 **配置条目**，并输入 **任务名称**。可选地，设置其他值。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要为其创建每日任务的 Habitica 角色。
  required: true
Task name:
  description: 每日任务的标题。
  required: true
Notes:
  description: 每日任务的备注。
  required: false
Checklist:
  description: 要添加到每日任务清单中的项目。
  required: false
Collapse/expand checklist:
  description: "清单是折叠显示还是展开显示。"
  required: false
Difficulty:
  description: "每日任务的难度。可选值为 trivial、easy、medium 或 hard。"
  required: false
Start date:
  description: 每日任务生效的日期，也是其重复的日期。
  required: false
Repeat interval:
  description: "每日任务的重复间隔。可选值为 daily、weekly、monthly 或 yearly。"
  required: false
Repeat every X:
  description: "基于所选频率，每日任务重复之间的间隔数量。值为 0 会使每日任务变为非活动状态（灰色每日任务）。"
  required: false
Weekly repeat days:
  description: 每日任务在一周中重复的日期。当频率为 weekly 时适用。
  required: false
Monthly repeat day:
  description: "每月每日任务是基于开始日期在相同的日历日期（day_of_month）重复，还是在每月相同的星期几（day_of_week）重复。当频率为 monthly 时适用。"
  required: false
Reminders:
  description: 为每日任务添加提醒。
  required: false
Tags:
  description: 为每日任务添加标签。如果标签尚不存在，则会创建它。
  required: false
Task alias:
  description: "用于替代名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。该别名在你的所有任务中必须是唯一的。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `habitica.create_daily`：

{% example %}
action: |
  action: habitica.create_daily
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    name: "Brush teeth"
    frequency: weekly
    repeat:
      - m
      - w
      - f
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要为其创建每日任务的 Habitica 角色。
  required: true
  type: string
name:
  description: 每日任务的标题。
  required: true
  type: string
notes:
  description: 每日任务的备注。
  required: false
  type: string
add_checklist_item:
  description: 要添加到每日任务清单中的项目。
  required: false
  type: [string, list]
collapse_checklist:
  description: >
    清单是折叠显示还是展开显示。
  required: false
  type: string
priority:
  description: >
    每日任务的难度。可选值为 trivial、easy、medium 或 hard。
  required: false
  type: string
start_date:
  description: >
    每日任务生效的日期，也是其重复的日期。
  required: false
  type: string
frequency:
  description: >
    每日任务的重复间隔。可选值为 daily、weekly、monthly 或
    yearly。
  required: false
  type: string
every_x:
  description: >
    基于所选频率，每日任务重复之间的间隔数量。值为 0 会使每日任务变为非活动状态（灰色每日任务）。
  required: false
  type: integer
repeat:
  description: >
    每日任务在一周中重复的日期。当频率为
    weekly 时适用。
  required: false
  type: list
repeat_monthly:
  description: >
    每月每日任务是基于开始日期在相同的日历日期（day_of_month）重复，还是
    在每月相同的星期几（day_of_week）重复。
    当频率为 monthly 时适用。
  required: false
  type: string
reminder:
  description: 为每日任务添加提醒。
  required: false
  type: [string, list]
tag:
  description: >
    为每日任务添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
alias:
  description: >
    用于替代名称或任务 ID 的别名。仅支持连字符、下划线、
    和字母数字字符。该别名在你的所有任务中必须是唯一的。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
