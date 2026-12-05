---
title: "更新待办事项"
action: habitica.update_todo
domain: habitica
response: optional
description: "为你的 Habitica 角色更新现有的待办事项。"
---

使用此动作为所选的 Habitica 角色更新特定的待办事项。

{% include actions/ui_header.md %}

要从自动化或脚本中更新待办事项：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么就** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 更新待办事项**。
6. 选择角色的 **配置条目** 以及要更新的待办事项的 **任务名称**。然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

## 用户界面中的选项

{% options_ui %}
Select character:
  description: 拥有该待办事项的 Habitica 角色。
  required: true
Task name:
  description: 要按名称、任务 ID 或别名更新的待办事项。
  required: true
Rename:
  description: 待办事项的新标题。
  required: false
Notes:
  description: 待办事项的新备注。
  required: false
Add checklist items:
  description: 要添加到待办事项清单中的项目。
  required: false
Delete items:
  description: 从待办事项清单中移除项目。
  required: false
Complete items:
  description: 将待办事项清单中的项目标记为已完成。
  required: false
Uncomplete items:
  description: 撤销待办事项清单中项目的完成状态。
  required: false
Collapse/expand checklist:
  description: "清单是折叠显示还是展开显示。"
  required: false
Difficulty:
  description: "更新待办事项的难度。可选值为 trivial、easy、medium 或 hard。"
  required: false
Due date:
  description: 待办事项的截止日期。
  required: false
Clear due date:
  description: 从待办事项中移除截止日期。
  required: false
Add reminders:
  description: 为待办事项添加提醒。
  required: false
Remove reminders:
  description: 从待办事项中移除特定的提醒。
  required: false
Clear all reminders:
  description: 移除待办事项中的所有提醒。
  required: false
Add tags:
  description: 为待办事项添加标签。如果标签尚不存在，则会创建它。
  required: false
Remove tags:
  description: 从待办事项中移除标签。
  required: false
Task alias:
  description: "用于替代名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。该别名在你的所有任务中必须是唯一的。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `habitica.update_todo`：

{% example %}
action: |
  action: habitica.update_todo
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Empty the dishwasher"
    priority: medium
{% endexample %}

## YAML 中的选项

{% options_yaml %}
config_entry:
  description: 拥有该待办事项的 Habitica 角色。
  required: true
  type: string
task:
  description: >
    要按名称、任务 ID 或别名更新的待办事项。
  required: true
  type: string
rename:
  description: 待办事项的新标题。
  required: false
  type: string
notes:
  description: 待办事项的新备注。
  required: false
  type: string
add_checklist_item:
  description: 要添加到待办事项清单中的项目。
  required: false
  type: [string, list]
remove_checklist_item:
  description: 从待办事项清单中移除项目。
  required: false
  type: [string, list]
score_checklist_item:
  description: 将待办事项清单中的项目标记为已完成。
  required: false
  type: [string, list]
unscore_checklist_item:
  description: 撤销待办事项清单中项目的完成状态。
  required: false
  type: [string, list]
collapse_checklist:
  description: >
    清单是折叠显示还是展开显示。
  required: false
  type: string
priority:
  description: >
    更新待办事项的难度。可选值为 trivial、easy、medium 或 hard。
  required: false
  type: string
date:
  description: 待办事项的截止日期。
  required: false
  type: string
clear_date:
  description: 从待办事项中移除截止日期。
  required: false
  type: boolean
  default: false
reminder:
  description: 为待办事项添加提醒。
  required: false
  type: [string, list]
remove_reminder:
  description: 从待办事项中移除特定的提醒。
  required: false
  type: [string, list]
clear_reminder:
  description: 移除待办事项中的所有提醒。
  required: false
  type: boolean
  default: false
tag:
  description: >
    为待办事项添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
remove_tag:
  description: 从待办事项中移除标签。
  required: false
  type: [string, list]
alias:
  description: >
    用于替代名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。
    该别名在你的所有任务中必须是唯一的。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
