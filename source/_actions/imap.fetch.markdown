---
title: 获取邮件
action: imap.fetch
domain: imap
response: required
description: "获取 IMAP 邮件消息的文本正文和部分元数据。"
related_actions:
  - imap.fetch_part
  - imap.seen
  - imap.move
---

**IMAP: 获取邮件**动作会获取 IMAP 服务器上一封邮件的文本正文，并返回消息内部各部分的元数据。与 `imap_content` 事件不同，返回的文本不受大小限制。

此动作旨在在 `imap_content` 事件之后运行，使用事件数据中的条目和消息 `uid`。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IMAP: 获取邮件**。
6. 选择 **Config entry** 并提供消息的 **UID**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `message`。
8. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。相反，您需要选择 IMAP 配置条目。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 存放该消息的 IMAP 配置条目。
UID:
  description: 要获取的消息的 UID。您可以在消息的事件数据中找到它。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `imap.fetch`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: imap.fetch
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
  response_variable: message
{% endexample %}

这会从触发事件中获取消息，并将其存储在 `message` 响应变量中。

### YAML 中的选项

{% options_yaml %}
entry:
  description: 存放该消息的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。
  required: true
  type: string
uid:
  description: 要获取的消息的 UID。您可以在消息的事件数据中找到它。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含以下字段：

- `text`：所获取邮件的纯文本版本。
- `subject`：所获取邮件的主题。
- `sender`：发件人的电子邮件地址。
- `uid`：消息的 UID。
- `parts`：一个字典，包含多部分消息中可用部分的元数据。每个键都是一个部分索引，您可以将其传递给[获取邮件部分](/home-assistant/actions/imap.fetch_part/)动作。每个部分包含其 `content_type`、`content_transfer_encoding`，以及（如果已设置）其 `filename`。
- `date`：所获取邮件的日期。

多部分消息的 `parts` 数据示例如下：

```json
{
  "0,0": {
    "content_type": "text/plain",
    "content_transfer_encoding": "7bit"
  },
  "0,1": {
    "content_type": "text/html",
    "content_transfer_encoding": "7bit"
  },
  "1": {
    "content_type": "text/plain",
    "filename": "Text attachment content.txt",
    "content_transfer_encoding": "base64"
  }
}
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
