---
title: "记录习惯"
action: habitica.score_habit
domain: habitica
response: optional
description: "增加 Habitica 习惯的正面或负面连击次数，以跟踪其进展。"
---

使用此动作来为习惯计分，根据您选择的方向增加其正面或负面连击次数。

{% include actions/ui_header.md %}

要从自动化或脚本中为习惯计分：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 记录习惯**。
6. 选择角色的 **配置条目**、要计分的 **任务** 以及 **方向**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Select character:
  description: 跟踪该习惯的 Habitica 角色。
  required: true
Habit name:
  description: 要按名称、任务 ID 或别名计分的习惯。
  required: true
Reward or loss:
  description: 您要为习惯跟踪的是正面（➕）还是负面（➖）进展。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `habitica.score_habit`：

{% example %}
action: |
  action: habitica.score_habit
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Drink water"
    direction: up
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 跟踪该习惯的 Habitica 角色。
  required: true
  type: string
task:
  description: >
    要按名称、任务 ID 或别名计分的习惯。
  required: true
  type: string
direction:
  description: >
    计分的方向。使用 up 表示正面进展，使用 down 表示负面进展。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
