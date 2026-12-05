---
title: "中止进行中的任务"
action: habitica.abort_quest
domain: habitica
response: optional
description: "终止你的 Habitica 队伍正在进行的任务，并重置所有进度。"
---

使用此动作来终止你的队伍正在进行的任务。所有进度都会丢失，任务卷轴会返还给所有者的物品栏。

{% important %}

只有任务发起者或队伍队长才能中止任务。

{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中中止任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 中止进行中的任务**。
6. 选择中止任务的角色的 **配置条目**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Select character:
  description: 中止任务的 Habitica 角色。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `habitica.abort_quest`：

{% example %}
action: |
  action: habitica.abort_quest
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 中止任务的 Habitica 角色。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
