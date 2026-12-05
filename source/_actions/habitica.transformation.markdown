---
title: "使用变形物品"
action: habitica.transformation
domain: habitica
response: optional
description: "对 Habitica 队伍成员或自己使用变形物品。"
---

使用此动作，可以从你的 Habitica 角色的物品栏中使用变形物品，作用于你的队伍成员或你自己。

{% include actions/ui_header.md %}

要在自动化或脚本中使用变形物品：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 使用变形物品**。
6. 选择角色的 **配置条目**、要使用的 **变形物品**，以及要对其使用的 **目标角色**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

可用的变形物品有：

- **Snowball**：`snowball`（变成雪人朋友）
- **Spooky sparkles**：`spooky_sparkles`（变成幽灵）
- **Seafoam**：`seafoam`（变成海星）
- **Shiny seed**：`shiny_seed`（变成花朵）

## 用户界面中的选项

{% options_ui %}
Select character:
  description: 使用变形物品的 Habitica 角色。
  required: true
Transformation item:
  description: "要使用的变形物品。该物品必须位于角色的物品栏中。"
  required: true
Target character:
  description: 要对其使用变形物品的角色。可通过显示名称、用户名或用户 ID 匹配。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `habitica.transformation`：

{% example %}
action: |
  action: habitica.transformation
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    item: snowball
    target: "Bob"
{% endexample %}

## YAML 中的选项

{% options_yaml %}
config_entry:
  description: 使用变形物品的 Habitica 角色。
  required: true
  type: string
item:
  description: >
    要使用的变形物品。One of snowball, spooky_sparkles,
    要使用的变形物品。One of `snowball`, `spooky_sparkles`,
    `seafoam`, or `shiny_seed`. The item must be in the character's inventory.
  required: true
  type: string
target:
  description: >
    要对其使用变形物品的角色。可通过显示名称、
    用户名或用户 ID 匹配。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
