---
title: "创建奖励"
action: habitica.create_reward
domain: habitica
response: optional
description: "为你的 Habitica 角色创建一个自定义奖励。"
---

使用此动作为选定的 Habitica 角色创建一个自定义奖励。

{% include actions/ui_header.md %}

要从自动化或脚本中创建奖励：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: Create reward**。
6. 选择该角色的 **配置条目**，然后输入 **任务名称** 和 **费用**。可选地，设置备注、标签和别名。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
选择角色：
  description: 要为其创建奖励的 Habitica 角色。
  required: true
任务名称：
  description: 奖励的标题。
  required: true
费用：
  description: 以金币计算的奖励费用。
  required: true
备注：
  description: 奖励的备注。
  required: false
标签：
  description: 为奖励添加标签。如果标签尚不存在，则会创建它。
  required: false
任务别名：
  description: "用于替代名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。该别名在你的所有任务中必须是唯一的。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `habitica.create_reward`：

{% example %}
action: |
  action: habitica.create_reward
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    name: "Watch a movie"
    cost: 50
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要为其创建奖励的 Habitica 角色。
  required: true
  type: string
name:
  description: 奖励的标题。
  required: true
  type: string
notes:
  description: 奖励的备注。
  required: false
  type: string
cost:
  description: 以金币计算的奖励费用。
  required: true
  type: float
tag:
  description: >
    为奖励添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
alias:
  description: >
    用于替代名称或任务 ID 的别名。仅支持连字符、下划线
    和字母数字字符。该别名在你的所有任务中
    必须是唯一的。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
