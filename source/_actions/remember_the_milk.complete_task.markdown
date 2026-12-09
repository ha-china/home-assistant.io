---
title: "完成任务"
action: remember_the_milk.my_rtm_username_complete_task
domain: remember_the_milk
description: "完成一个从 Home Assistant 创建的 Remember The Milk 任务。"
related_actions:
  - remember_the_milk.my_rtm_username_create_task
---

使用此动作（action）来完成一个从 Home Assistant 创建的 Remember The Milk 任务。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中完成一个 Remember The Milk 任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Remember The Milk: `<your_rtm_username>_complete_task`**。
6. 在右上角，选择 **菜单**（{% icon "mdi:dots-vertical" %}）> **以 YAML 编辑**。
7. 按照[在 YAML 中使用此动作](/home-assistant/actions/remember_the_milk.complete_task/#using-this-action-in-yaml)输入此动作的 YAML。
8. 选择 **保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作会在动作名称中使用您的 Remember The Milk 用户名。如果您的用户名是 `my_rtm_username`，则此动作应写为 `remember_the_milk.my_rtm_username_complete_task`：

{% example %}
action: |
  action: remember_the_milk.my_rtm_username_complete_task
  data:
    id: water_plants
{% endexample %}

这将完成 ID 为 `water_plants` 的任务。

### YAML 中的选项

{% options_yaml %}
id:
  description: 要完成的任务的标识符。
  required: true
  type: string
{% endoptions_yaml %}

此动作不支持目标（target）。

## 了解更多

- 将 YAML 示例中的 `my_rtm_username` 替换为您为 Remember The Milk 配置的用户名。
- 此动作只能完成从 Home Assistant 创建的、带有 ID 的任务。

{% include actions/stuck.md %}

{% include actions/related.md %}
