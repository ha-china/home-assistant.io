---
title: "创建任务"
action: remember_the_milk.my_rtm_username_create_task
domain: remember_the_milk
description: "在 Remember The Milk 中创建或更新任务。"
---

使用此动作在 Remember The Milk 中创建任务。如果您提供了 ID 且该 ID 的任务已存在，则会更新现有任务。

{% include actions/ui_header.md %}

要从自动化或脚本中创建 Remember The Milk 任务：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Remember The Milk: `<your_rtm_username>_create_task`**。
6. 在右上角，选择 **菜单** ({% icon "mdi:dots-vertical" %}) > **在 YAML 中编辑**。
7. 按照[在 YAML 中使用此动作](/home-assistant/actions/remember_the_milk.create_task/#using-this-action-in-yaml)输入此动作的 YAML。
8. 选择 **保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作会在动作名称中使用您的 Remember The Milk 账户名。如果您的用户名是 `my_rtm_username`，则此动作应写为 `remember_the_milk.my_rtm_username_create_task`：

{% example %}
action: |
  action: remember_the_milk.my_rtm_username_create_task
  data:
    name: "Water the plants ^today #home"
    id: water_plants
{% endexample %}

这将创建或更新 ID 为 `water_plants` 的任务。

### YAML 中的选项

{% options_yaml %}
name:
  description: The name of the task to create. You can use [Remember The Milk smart syntax](https://www.rememberthemilk.com/help/answer/basics-smartadd-howdoiuse) when creating a new task.
  required: true
  type: string
id:
  description: An identifier for the task. If a task with this ID already exists, the action updates the task instead of creating a new one.
  required: false
  type: string
{% endoptions_yaml %}

此动作不支持目标。

## 了解更多

- 将 YAML 示例中的 `my_rtm_username` 替换为您为 Remember The Milk 配置的用户名。
- 如果未设置 ID，则每次运行动作都会创建一个新任务。
- 更新任务时不支持智能语法。如果 ID 已存在，智能语法命令将被忽略，并成为任务名称中的普通文本。
- 稍后可使用相同 ID 配合[完成任务](/home-assistant/actions/remember_the_milk.complete_task/)来完成该任务。

{% include actions/stuck.md %}

{% include actions/related.md %}
