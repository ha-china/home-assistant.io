---
title: 将邮件标记为已读
action: imap.seen
domain: imap
description: "将 IMAP 电子邮件标记为已读（seen）。"
related_actions:
  - imap.move
  - imap.delete
  - imap.fetch
---

**IMAP: 将邮件标记为已读**动作会将您 IMAP 服务器上的一封电子邮件标记为已读（seen）。它设计用于在自动化中、在 `imap_content` 事件之后运行，使用事件数据中的条目和消息 `uid`。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **IMAP: 将邮件标记为已读**。
6. 选择**配置条目**并提供消息的 **UID**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 IMAP 配置条目。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 存放该消息的 IMAP 配置条目。
UID:
  description: 要标记为已读的消息的 UID。您可以在该消息的事件数据中找到它。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `imap.seen`。一个基本示例如下：

{% example %}
action: |
  action: imap.seen
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
{% endexample %}

这会将来自触发事件的消息标记为已读。

### YAML 中的选项

{% options_yaml %}
entry:
  description: 存放该消息的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。
  required: true
  type: string
uid:
  description: 要标记为已读的消息的 UID。您可以在该消息的事件数据中找到它。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 当您有多个 IMAP 配置条目时，请按 `entry` 过滤触发事件，以便处理正确的消息。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
