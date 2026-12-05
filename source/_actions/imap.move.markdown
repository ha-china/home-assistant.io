---
title: 移动邮件
action: imap.move
domain: imap
description: "将一封 IMAP 邮件移动到另一个文件夹。"
related_actions:
  - imap.seen
  - imap.delete
  - imap.fetch
---

**IMAP: 移动邮件**动作会将您 IMAP 服务器上的一封邮件移动到另一个文件夹，并可选择同时将其标记为已读。它旨在在 `imap_content` 事件之后的自动化中运行，使用事件数据中的条目和邮件 `uid`。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IMAP: 移动邮件**。
6. 选择 **Config entry**，提供邮件的 **UID**，并设置 **Target folder**。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签，而是让您选择 IMAP 配置条目。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 包含该邮件的 IMAP 配置条目。
UID:
  description: 要移动的邮件的 UID。您可以在该邮件的事件数据中找到它。
Target folder:
  description: "要将邮件移动到的文件夹名称，例如 `INBOX/Trash`，在较旧的系统上为 `INBOX.Trash`。"
Seen:
  description: 在移动邮件时将其标记为已读。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `imap.move`。一个基本示例如下：

{% example %}
action: |
  action: imap.move
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
    target_folder: "INBOX.Trash"
{% endexample %}

这会将来自触发事件的邮件移动到 `INBOX.Trash` 文件夹。

### YAML 中的选项

{% options_yaml %}
entry:
  description: 包含该邮件的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。
  required: true
  type: string
uid:
  description: 要移动的邮件的 UID。您可以在该邮件的事件数据中找到它。
  required: true
  type: string
target_folder:
  description: "要将邮件移动到的文件夹名称，例如 `INBOX/Trash`，在较旧的系统上为 `INBOX.Trash`。"
  required: true
  type: string
seen:
  description: 在移动邮件时将其标记为已读。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 背景知识

- 请为您的邮件服务器使用正确的 IMAP 文件夹分隔符。常见的分隔符有：
  - Gmail：`/`
  - Dovecot：`.`（但通常是 `/`）
  - Courier IMAP：`.`
  - Cyrus IMAP：`/`
  - Microsoft Exchange：`/`
  - Zimbra：`/`
  - Yahoo Mail：`/`
- 当您有多个 IMAP 配置条目时，请按 `entry` 过滤触发事件，以便处理正确的邮件。
- 被移动的邮件不一定总能恢复。在使用此动作之前，请确保您的触发器和过滤设置正确。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
