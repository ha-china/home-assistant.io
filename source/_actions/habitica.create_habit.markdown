---
title: "创建习惯"
action: habitica.create_habit
domain: habitica
response: optional
description: "为您的 Habitica 角色创建一个习惯。"
---

使用此动作为选定的 Habitica 角色创建一个习惯。

{% include actions/ui_header.md %}

要从自动化或脚本中创建习惯：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: Create habit**。
6. 选择角色的 **配置条目**，并输入 **任务名称**。可选地，设置其他值。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

## 用户界面中的选项

{% options_ui %}
Select character:
  description: 要为其创建习惯的 Habitica 角色。
  required: true
Task name:
  description: 习惯的标题。
  required: true
Notes:
  description: 习惯的备注。
  required: false
Rewards or losses:
  description: "该习惯是良好且有奖励的（正面）、不良且有惩罚的（负面），还是两者兼有。"
  required: false
Difficulty:
  description: "习惯的难度。可选值：trivial（微不足道）、easy（简单）、medium（中等）或 hard（困难）。"
  required: false
Counter reset:
  description: "定义习惯的计数器何时重置。可选值：daily（每日）、weekly（每周）或 monthly（每月）。"
  required: false
Tags:
  description: 为习惯添加标签。如果标签尚不存在，则会创建它。
  required: false
Task alias:
  description: "用于代替名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。该别名在您的所有任务中必须是唯一的。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `habitica.create_habit`：

{% example %}
action: |
  action: habitica.create_habit
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    name: "Drink water"
    up_down:
      - up
    priority: easy
{% endexample %}

## YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要为其创建习惯的 Habitica 角色。
  required: true
  type: string
name:
  description: 习惯的标题。
  required: true
  type: string
notes:
  description: 习惯的备注。
  required: false
  type: string
up_down:
  description: >
    定义习惯是正面、负面还是两者兼有。可选 up 和 down 中的一个或多个。
  required: false
  type: [string, list]
priority:
  description: >
    习惯的难度。可选值：trivial（微不足道）、easy（简单）、medium（中等）或 hard（困难）。
  required: false
  type: string
frequency:
  description: >
    定义习惯的计数器何时重置。可选值：daily（每日）、weekly（每周）或 monthly（每月）。
  required: false
  type: string
tag:
  description: >
    为习惯添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
alias:
  description: >
    用于代替名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。
    该别名在您的所有任务中必须是唯一的。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
