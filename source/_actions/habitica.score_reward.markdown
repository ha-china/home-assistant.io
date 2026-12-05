---
title: "购买奖励"
action: habitica.score_reward
domain: habitica
response: optional
description: "使用金币购买自定义的 Habitica 奖励。"
---

使用此操作可为所选 Habitica 角色购买自定义奖励，并花费该角色的金币。

{% include actions/ui_header.md %}

要从自动化或脚本中购买奖励：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Habitica: Buy a reward**。
6. 选择角色的 **Config entry** 以及要购买奖励的 **Reward name**。
7. 选择 **Save**。

此操作不支持目标。在 UI 中，不会提示您选择区域、设备、实体或标签。

## UI 中的选项

{% options_ui %}
Select character:
  description: 购买奖励的 Habitica 角色。
  required: true
Reward name:
  description: 要购买的自定义奖励，可通过名称、任务 ID 或别名指定。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `habitica.score_reward`：

{% example %}
action: |
  action: habitica.score_reward
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Watch a movie"
{% endexample %}

## YAML 中的选项

{% options_yaml %}
config_entry:
  description: 购买奖励的 Habitica 角色。
  required: true
  type: string
task:
  description: >
    要购买的自定义奖励，可通过名称、任务 ID 或别名指定。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
