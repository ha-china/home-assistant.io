---
title: "关闭所有持久通知"
action: persistent_notification.dismiss_all
domain: persistent_notification
description: "从 Home Assistant 前端移除所有持久通知。"
related_actions:
  - persistent_notification.create
  - persistent_notification.dismiss
---

**持久通知：关闭所有持久通知**动作会一次性从 Home Assistant 前端移除所有持久通知。使用它可以一步清空列表，而无需逐个关闭通知。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Persistent Notification: Dismiss all persistent notifications**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `persistent_notification.dismiss_all`。一个基本示例如下：

{% example %}
action: |
  action: persistent_notification.dismiss_all
{% endexample %}

这将移除所有持久通知。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
