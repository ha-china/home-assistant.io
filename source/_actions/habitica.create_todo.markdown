---
title: "创建待办事项"
action: habitica.create_todo
domain: habitica
response: optional
description: "为你的 Habitica 角色创建一个待办事项。"
---

使用此动作可为选定的 Habitica 角色创建待办事项。

{% include actions/ui_header.md %}

要从自动化或脚本创建待办事项：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 创建待办事项**。
6. 选择角色的 **配置条目**，并输入 **任务名称**。可选地，设置其他值。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
选择角色:
  description: 要为其创建待办事项的 Habitica 角色。
  required: true
任务名称:
  description: 待办事项的标题。
  required: true
备注:
  description: 待办事项的备注。
  required: false
清单:
  description: 要添加到待办事项清单中的项目。
  required: false
折叠/展开清单:
  description: "清单是显示为折叠还是展开。"
  required: false
难度:
  description: "待办事项的难度。为简单、容易、中等或困难之一。"
  required: false
截止日期:
  description: 待办事项的截止日期。
  required: false
提醒:
  description: 为待办事项添加提醒。
  required: false
标签:
  description: 为待办事项添加标签。如果标签尚不存在，则会创建它。
  required: false
任务别名:
  description: "用于代替名称或任务 ID 的别名。仅支持短横线、下划线和字母数字字符。该别名在你的所有任务中必须唯一。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `habitica.create_todo`：

{% example %}
action: |
  action: habitica.create_todo
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    name: "Empty the dishwasher"
    priority: easy
    date: "2026-01-31"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要为其创建待办事项的 Habitica 角色。
  required: true
  type: string
name:
  description: 待办事项的标题。
  required: true
  type: string
notes:
  description: 待办事项的备注。
  required: false
  type: string
add_checklist_item:
  description: 要添加到待办事项清单中的项目。
  required: false
  type: [string, list]
collapse_checklist:
  description: >
    清单是显示为折叠还是展开。
  required: false
  type: string
priority:
  description: >
    待办事项的难度。为简单、容易、中等或困难之一。
  required: false
  type: string
date:
  description: 待办事项的截止日期。
  required: false
  type: string
reminder:
  description: 为待办事项添加提醒。
  required: false
  type: [string, list]
tag:
  description: >
    为待办事项添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
alias:
  description: >
    用于代替名称或任务 ID 的别名。仅支持短横线、下划线和字母数字字符。
    该别名在你的所有任务中必须唯一。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
