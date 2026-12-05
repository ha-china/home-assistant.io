---
title: "强制开始待处理的任务"
action: habitica.start_quest
domain: habitica
response: optional
description: "强制开始你的 Habitica 队伍的任务，跳过尚未接受的待处理邀请。"
---

使用此动作立即开始任务，跳过任何尚未被接受或拒绝的待处理邀请。

{% important %}

只有任务队长或团队队长才能开始任务。

{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中开始任务：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Habitica: Force-start a pending quest**。
6. 选择开始任务的角色的 **Config entry**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Select character:
  description: 开始任务的 Habitica 角色。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `habitica.start_quest`：

{% example %}
action: |
  action: habitica.start_quest
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 开始任务的 Habitica 角色。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
