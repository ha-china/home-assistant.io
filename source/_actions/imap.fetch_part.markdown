---
title: 获取消息部分
action: imap.fetch_part
domain: imap
response: required
description: "从 IMAP 电子邮件消息中获取单个部分或附件。"
related_actions:
  - imap.fetch
  - imap.seen
  - imap.move
---

**IMAP：获取消息部分** 动作会从 IMAP 服务器上的电子邮件消息中获取单个部分或附件。使用它可以检索你通过[获取消息](/home-assistant/actions/imap.fetch/)动作或在 `imap_content` 事件数据中找到的特定部分（例如附件）的内容。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **IMAP：获取消息部分**。
6. 选择 **配置条目**，提供消息 **UID**，并设置 **部分** 索引。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `message_part`。
8. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。相反，你选择 IMAP 配置条目。

### 界面中的选项

{% options_ui %}
配置条目:
  description: 保存消息的 IMAP 配置条目。
UID:
  description: 要从中获取消息的 UID。你可以在消息的事件数据中找到它。
部分:
  description: 要获取的消息部分的索引。使用消息事件数据中或获取消息动作中的部分信息。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `imap.fetch_part`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: imap.fetch_part
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
    part: "1"
  response_variable: message_part
{% endexample %}

这会获取消息的部分 `1`，并将其存储在 `message_part` 响应变量中。

### YAML 中的选项

{% options_yaml %}
entry:
  description: 保存消息的 IMAP 配置条目的 ID。在界面模式下，你可以从列表中选择条目。在 YAML 模式下，你需要找到条目 ID。
  required: true
  type: string
uid:
  description: 要从中获取消息的 UID。你可以在消息的事件数据中找到它。
  required: true
  type: string
part:
  description: 要获取的消息部分的索引。使用消息事件数据中或获取消息动作中的部分信息。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含以下字段：

- `part_data`：获取到的消息部分的编码数据。
- `content_type`：该部分的 MIME 内容类型，例如 `image/jpeg`。
- `content_transfer_encoding`：`part_data` 中数据的编码。
- `filename`：当该部分是附件时，它的文件名。未设置文件名时为 `null`。
- `uid`：消息的 UID。
- `part`：部分索引。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
