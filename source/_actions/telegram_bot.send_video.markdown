---
title: "发送视频"
action: telegram_bot.send_video
domain: telegram_bot
response: optional
description: "通过 Telegram 机器人向一个或多个聊天发送视频。"
---

使用此动作从您的 Telegram 机器人向一个或多个聊天发送视频。您可以指定远程 URL 或本地文件，并添加说明文字。

{% include actions/ui_header.md %}

要从自动化或脚本发送视频：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Telegram bot: Send video**。
6. 输入视频的 **URL** 或 **File**，以及可选的 **Caption** 和其他选项。
7. 选择发送到哪里。
8. 在 **Response variable** 字段中，输入一个名称来存储数据，例如 `video_message`。
9. 选择 **Save**。

此动作不使用标准目标。相反，您可以通过以下方式之一选择发送位置：

- 选择一个或多个 **Notify target** 实体。每个实体已经指向特定的 Telegram 机器人和聊天。
- 提供 **Config entry ID** 以及一个或多个 **Chat IDs**。
- 如果您只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "用于发送视频的一个或多个 Telegram notify 实体。每个实体指向特定的机器人和聊天。"
URL:
  description: "视频的远程路径。"
File:
  description: "视频的本地路径。"
Caption:
  description: "随视频显示的说明文字。"
Verify SSL:
  description: "从 HTTPS URL 下载时检查服务器的 SSL 证书。默认启用。"
Authentication method:
  description: "URL 的身份验证方法。可以是 basic、digest 或 bearer_token 之一。"
Username:
  description: "需要 basic 或 digest 身份验证的 URL 的用户名。"
Password:
  description: "需要身份验证的 URL 的密码或 bearer 令牌。"
Parse mode:
  description: "如何解释说明文字中的格式。可以是 html、markdown、markdownv2 或 plain_text 之一。"
Disable notification:
  description: "静默发送消息。接收者会收到一条没有声音的通知。"
Keyboard:
  description: "显示为自定义键盘的命令行。使用空列表可清除之前设置的键盘。"
Inline keyboard:
  description: "显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。"
Message tag:
  description: "消息发送时添加到 telegram_sent 事件的标签，以便您以后识别它。"
Reply to message ID:
  description: "将消息标记为对某条较早消息的回复，需提供其 ID。"
Message thread ID:
  description: "将消息发送到论坛超级群组中的特定话题或线程。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则此项为必填。"
Chat ID:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `telegram_bot.send_video`：

{% example %}
action: |
  action: telegram_bot.send_video
  data:
    url: http://example.org/path/to/the/video.mp4
    caption: My video
  response_variable: video_message
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "用于发送视频的一个或多个 Telegram notify 实体。每个实体指向特定的机器人和聊天。"
  required: false
  type: [string, list]
url:
  description: "视频的远程路径。"
  required: false
  type: string
file:
  description: "视频的本地路径。"
  required: false
  type: string
caption:
  description: "随视频显示的说明文字。"
  required: false
  type: string
verify_ssl:
  description: "从 HTTPS URL 下载时检查服务器的 SSL 证书。"
  required: false
  type: boolean
  default: true
authentication:
  description: "URL 的身份验证方法。可以是 basic、digest 或 bearer_token 之一。"
  required: false
  type: string
username:
  description: "需要 basic 或 digest 身份验证的 URL 的用户名。"
  required: false
  type: string
password:
  description: "需要身份验证的 URL 的密码或 bearer 令牌。"
  required: false
  type: string
parse_mode:
  description: "如何解释说明文字中的格式。可以是 html、markdown、markdownv2 或 plain_text 之一。"
  required: false
  type: string
disable_notification:
  description: "静默发送消息。接收者会收到一条没有声音的通知。"
  required: false
  type: boolean
  default: false
keyboard:
  description: "显示为自定义键盘的命令行。使用空列表可清除之前设置的键盘。"
  required: false
  type: list
inline_keyboard:
  description: "显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。"
  required: false
  type: list
message_tag:
  description: "消息发送时添加到 telegram_sent 事件的标签，以便您以后识别它。"
  required: false
  type: string
reply_to_message_id:
  description: "将消息标记为对某条较早消息的回复，需提供其 ID。"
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
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

视频发送后，该动作会返回一个 `chats` 列表。每一项描述一条已发送的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。以后可用它来编辑或删除该消息。
- `entity_id`：发送该消息的 notify 实体。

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
