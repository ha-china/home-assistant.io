---
title: "关闭持久通知"
action: persistent_notification.dismiss
domain: persistent_notification
description: "从 Home Assistant 前端移除单个持久通知。"
related_actions:
  - persistent_notification.create
  - persistent_notification.dismiss_all
---

**持久通知：关闭持久通知**动作会从 Home Assistant 前端移除单个持久通知。你通过通知 ID 来标识通知，因此这非常适合清除之前由自动化（automation）或脚本（script）创建的通知。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器（trigger）。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**持久通知：关闭持久通知**。
6. 提供要移除的通知的**通知 ID**。
7. 选择**保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域（area）、设备（device）、实体（entity）或标签。

### UI 中的选项

{% options_ui %}
Notification ID:
  description: 要移除的通知的标识符。这是你创建通知时设置的同一个 ID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `persistent_notification.dismiss`。一个基本示例如下：

{% example %}
action: |
  action: persistent_notification.dismiss
  data:
    notification_id: "1234"
{% endexample %}

这将移除 ID 为 `1234` 的通知。

### YAML 中的选项

{% options_yaml %}
notification_id:
  description: 要移除的通知的标识符。这是你创建通知时设置的同一个 ID。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
