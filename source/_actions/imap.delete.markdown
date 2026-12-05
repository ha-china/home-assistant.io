---
title: 删除邮件
action: imap.delete
domain: imap
description: "删除一封 IMAP 电子邮件。"
related_actions:
  - imap.move
  - imap.seen
  - imap.fetch
---

**IMAP: 删除邮件**动作会从您的 IMAP 服务器中删除一封电子邮件。它用于在自动化中、在 `imap_content` 事件之后运行，并使用事件数据中的条目（entry）和邮件 `uid`。

{% note %}
已删除的邮件无法恢复。请确保您的触发器和过滤设置正确，并且当您有多个 IMAP 配置条目时，请按 `entry` 进行过滤，以便只删除预期的邮件。
{% endnote %}

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **IMAP: 删除邮件**。
6. 选择**配置条目**并提供邮件的 **UID**。
7. 选择**保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签，而是让您选择 IMAP 配置条目。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 包含该邮件的 IMAP 配置条目。
UID:
  description: 要删除的邮件的 UID。您可以在该邮件的事件数据中找到它。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `imap.delete`。一个基本示例如下：

{% example %}
action: |
  action: imap.delete
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
{% endexample %}

这会删除触发事件中的那封邮件。

### YAML 中的选项

{% options_yaml %}
entry:
  description: 包含该邮件的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。
  required: true
  type: string
uid:
  description: 要删除的邮件的 UID。您可以在该邮件的事件数据中找到它。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
