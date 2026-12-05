---
title: "取消待处理的任务"
action: habitica.cancel_quest
domain: habitica
response: optional
description: "取消尚未开始的 Habitica 任务并重置邀请。"
---

使用此动作可以取消尚未开始的任务。所有已接受和待处理的邀请都会被取消，任务卷轴会返还给所有者的物品栏。

{% important %}

只有任务队长或团队队长才能取消任务。

{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中取消任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 取消待处理的任务**。
6. 选择取消任务的角色的 **配置条目**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Select character:
  description: 取消任务的 Habitica 角色。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `habitica.cancel_quest`：

{% example %}
action: |
  action: habitica.cancel_quest
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 取消任务的 Habitica 角色。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
