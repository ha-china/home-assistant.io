---
title: "获取任务"
action: habitica.get_tasks
domain: habitica
response: required
description: "从您的 Habitica 账户中检索任务，支持可选的筛选条件。"
---

使用此操作从您的 Habitica 账户中获取任务。可选的筛选条件可帮助您缩小结果范围，实现更精确的检索。

{% include actions/ui_header.md %}

要在自动化或脚本中获取任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 获取任务**。
6. 选择该角色的 **配置条目**。可选地，设置一个或多个筛选条件以缩小结果范围。
7. 选择 **保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Select character:
  description: 要从中检索任务的 Habitica 角色。
  required: true
Task type:
  description: "按类型筛选任务。可以是 habit、daily、todo 或 reward 中的一项或多项。"
  required: false
Difficulty:
  description: "按难度筛选任务。可以是 trivial、easy、medium 或 hard 中的一项或多项。"
  required: false
Task name:
  description: 按名称、任务 ID 或别名选择特定任务。
  required: false
Tag:
  description: 筛选具有所选标签中一个或多个标签的任务。
  required: false
Keyword:
  description: 按关键词筛选任务，搜索范围包括标题、备注和清单。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `habitica.get_tasks`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: habitica.get_tasks
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    type: todo
    priority: hard
  response_variable: tasks
{% endexample %}

这将获取所有难度为 hard 的待办事项。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要从中检索任务的 Habitica 角色。
  required: true
  type: string
type:
  description: >
    按类型筛选任务。可以是 habit、daily、todo 或 reward 中的一项或多项。
  required: false
  type: [string, list]
priority:
  description: >
    按难度筛选任务。可以是 trivial、easy、medium 或 hard 中的一项或多项。
  required: false
  type: [string, list]
task:
  description: >
    按名称、任务 ID 或别名选择特定任务。
  required: false
  type: [string, list]
tag:
  description: >
    筛选具有所选标签中一个或多个标签的任务。
  required: false
  type: [string, list]
keyword:
  description: >
    按关键词筛选任务，搜索范围包括标题、备注和清单。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应变量包含一个 `tasks` 列表。每个条目描述一个 Habitica 任务，包括其标题、备注、类型、优先级、清单以及其他任务详情。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
