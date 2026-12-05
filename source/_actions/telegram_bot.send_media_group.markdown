---
title: "发送媒体组"
action: telegram_bot.send_media_group
domain: telegram_bot
response: optional
description: "将一组照片、视频、文档或音频文件作为一个相册发送。"
---

使用此动作可以将多个媒体文件作为一个相册发送到一个或多个聊天。文档和音频文件只能与相同类型的媒体分组。

{% include actions/ui_header.md %}

要从自动化或脚本发送媒体组：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Send media group**。
6. 添加 **媒体** 项，以及可选的其他选项。
7. 选择发送到哪里。
8. 在 **响应变量** 字段中，输入一个名称来存储数据，例如 `media_group_message`。
9. 选择 **保存**。

此动作不使用标准目标。相反，您可以通过以下方式之一选择发送到哪里：

- 选择一个或多个 **通知目标** 实体。每个实体已经指向特定的 Telegram 机器人和聊天。
- 提供 **配置条目 ID** 以及一个或多个 **聊天 ID**。
- 如果您只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "一个或多个用于发送媒体的 Telegram 通知实体。每个实体指向特定的机器人和聊天。"
Media:
  description: "要发送的媒体项列表。每个项包含媒体类型（音频、文档、照片或视频）、URL 或本地文件、可选的说明文字，以及 URL 的可选身份验证。"
  required: true
Parse mode:
  description: "如何解释说明文字中的格式。可选值为 html、markdown、markdownv2 或 plain_text。"
Disable notification:
  description: "静默发送消息。接收者会收到没有声音的通知。"
Protect content:
  description: "防止发送的消息被转发或保存。"
Reply to message ID:
  description: "根据其 ID 将该消息标记为对较早消息的回复。"
Message thread ID:
  description: "将消息发送到论坛超级群组中的特定话题或线程。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则此项为必填。"
Chat ID:
  description: "一个或多个预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `telegram_bot.send_media_group`：

{% example %}
action: |
  action: telegram_bot.send_media_group
  data:
    media:
      - media_type: photo
        url: http://example.org/path/to/the/first.png
        caption: First image
      - media_type: photo
        url: http://example.org/path/to/the/second.png
        caption: Second image
  response_variable: media_group_message
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "一个或多个用于发送媒体的 Telegram 通知实体。每个实体指向特定的机器人和聊天。"
  required: false
  type: [string, list]
media:
  description: "要发送的媒体项列表。每个项包含 media_type（音频、文档、照片或视频）、url 或 file、可选的 caption，以及 URL 的可选 authentication、username、password 和 verify_ssl。"
  required: true
  type: list
parse_mode:
  description: "如何解释说明文字中的格式。可选值为 html、markdown、markdownv2 或 plain_text。"
  required: false
  type: string
disable_notification:
  description: "静默发送消息。接收者会收到没有声音的通知。"
  required: false
  type: boolean
  default: false
protect_content:
  description: "防止发送的消息被转发或保存。"
  required: false
  type: boolean
  default: false
reply_to_message_id:
  description: "根据其 ID 将该消息标记为对较早消息的回复。"
  required: false
  type: integer
message_thread_id:
  description: "将消息发送到论坛超级群组中的特定话题或线程。"
  required: false
  type: integer
config_entry_id:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则此项为必填。"
  required: false
  type: string
chat_id:
  description: "一个或多个预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

媒体组发送后，该动作会返回一个 `chats` 列表。每个项描述一条已发送的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。之后可用它来编辑或删除该消息。
- `entity_id`：发送该消息的通知实体。

响应示例如下：

```yaml
chats:
  - chat_id: 1234567890
    message_id: 100
    entity_id: notify.telegram_bot_chat
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
