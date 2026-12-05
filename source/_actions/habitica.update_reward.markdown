---
title: "更新奖励"
action: habitica.update_reward
domain: habitica
response: optional
description: "更新你的 Habitica 角色现有的自定义奖励。"
---

使用此动作可以更新所选 Habitica 角色的某个自定义奖励。

{% include actions/ui_header.md %}

要从自动化或脚本中更新奖励：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在别的内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Habitica: 更新奖励**。
6. 选择角色的 **配置条目** 以及要更新的奖励的 **任务名称**。然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

## 界面中的选项

{% options_ui %}
选择角色:
  description: 拥有该奖励的 Habitica 角色。
  required: true
任务名称:
  description: 要更新的奖励，可通过名称、任务 ID 或别名指定。
  required: true
重命名:
  description: 奖励的新标题。
  required: false
备注:
  description: 奖励的新备注。
  required: false
花费:
  description: 奖励的金币花费。
  required: false
添加标签:
  description: 为奖励添加标签。如果标签尚不存在，则会创建它。
  required: false
移除标签:
  description: 从奖励中移除标签。
  required: false
任务别名:
  description: "用于代替名称或任务 ID 的别名。仅支持短横线、下划线和字母数字字符。该别名在你的所有任务中必须唯一。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `habitica.update_reward`：

{% example %}
action: |
  action: habitica.update_reward
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Watch a movie"
    cost: 75
{% endexample %}

## YAML 中的选项

{% options_yaml %}
config_entry:
  description: 拥有该奖励的 Habitica 角色。
  required: true
  type: string
task:
  description: >
    要更新的奖励，可通过名称、任务 ID 或别名指定。
  required: true
  type: string
rename:
  description: 奖励的新标题。
  required: false
  type: string
notes:
  description: 奖励的新备注。
  required: false
  type: string
cost:
  description: 奖励的金币花费。
  required: false
  type: float
tag:
  description: >
    为奖励添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
remove_tag:
  description: 从奖励中移除标签。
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
