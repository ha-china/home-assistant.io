---
title: "发送文档"
action: telegram_bot.send_document
domain: telegram_bot
response: optional
description: "通过 Telegram 机器人向一个或多个聊天发送文档。"
---

使用此动作从你的 Telegram 机器人向一个或多个聊天发送文档。你可以指向远程 URL 或本地文件，并添加说明文字。

{% include actions/ui_header.md %}

要从自动化或脚本发送文档：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们就会运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram 机器人：发送文档**。
6. 输入文档的 **URL** 或 **文件**，并可选填写 **说明文字** 和其他选项。
7. 选择要发送到的位置。
8. 在 **响应变量** 字段中，输入用于存储数据的名称，例如 `document_message`。
9. 选择 **保存**。

此动作不使用标准目标。相反，你可以通过以下方式之一选择发送位置：

- 选择一个或多个 **通知目标** 实体。每个实体已指向特定的 Telegram 机器人和聊天。
- 提供 **配置条目 ID** 以及一个或多个 **聊天 ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用该机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
通知目标:
  description: "要向其发送文档的一个或多个 Telegram 通知实体。每个实体指向特定的机器人和聊天。"
URL:
  description: "文档的远程路径。"
文件:
  description: "文档的本地路径。"
说明文字:
  description: "随文档显示的说明文字。"
验证 SSL:
  description: "从 HTTPS URL 下载时检查服务器的 SSL 证书。默认启用。"
身份验证方法:
  description: "URL 的身份验证方法。取值为 basic、digest 或 bearer_token 之一。"
用户名:
  description: "需要 basic 或 digest 身份验证的 URL 的用户名。"
密码:
  description: "需要身份验证的 URL 的密码或 bearer token。"
解析模式:
  description: "如何解析说明文字中的格式。取值为 html、markdown、markdownv2 或 plain_text 之一。"
禁用通知:
  description: "静默发送消息。接收者会收到无声音的通知。"
键盘:
  description: "作为自定义键盘显示的命令行。使用空列表可清除先前设置的键盘。"
内联键盘:
  description: "显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。"
消息标签:
  description: "消息发送时添加到 telegram_sent 事件的标签，便于你之后识别它。"
回复消息 ID:
  description: "将消息标记为对较早消息的回复，需提供该消息的 ID。"
消息主题 ID:
  description: "将消息发送到论坛超级群组中的特定主题或会话串。"
配置条目 ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
聊天 ID:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为该机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `telegram_bot.send_document`：

{% example %}
action: |
  action: telegram_bot.send_document
  data:
    url: http://example.org/path/to/the/document.odf
    caption: My document
  response_variable: document_message
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "要向其发送文档的一个或多个 Telegram 通知实体。每个实体指向特定的机器人和聊天。"
  required: false
  type: [string, list]
url:
  description: "文档的远程路径。"
  required: false
  type: string
file:
  description: "文档的本地路径。"
  required: false
  type: string
caption:
  description: "随文档显示的说明文字。"
  required: false
  type: string
verify_ssl:
  description: "从 HTTPS URL 下载时检查服务器的 SSL 证书。"
  required: false
  type: boolean
  default: true
authentication:
  description: "URL 的身份验证方法。取值为 basic、digest 或 bearer_token 之一。"
  required: false
  type: string
username:
  description: "需要 basic 或 digest 身份验证的 URL 的用户名。"
  required: false
  type: string
password:
  description: "需要身份验证的 URL 的密码或 bearer token。"
  required: false
  type: string
parse_mode:
  description: "如何解析说明文字中的格式。取值为 html、markdown、markdownv2 或 plain_text 之一。"
  required: false
  type: string
disable_notification:
  description: "静默发送消息。接收者会收到无声音的通知。"
  required: false
  type: boolean
  default: false
keyboard:
  description: "作为自定义键盘显示的命令行。使用空列表可清除先前设置的键盘。"
  required: false
  type: list
inline_keyboard:
  description: "显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。"
  required: false
  type: list
message_tag:
  description: "消息发送时添加到 telegram_sent 事件的标签，便于你之后识别它。"
  required: false
  type: string
reply_to_message_id:
  description: "将消息标记为对较早消息的回复，需提供该消息的 ID。"
  required: false
  type: integer
message_thread_id:
  description: "将消息发送到论坛超级群组中的特定主题或会话串。"
  required: false
  type: integer
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
  required: false
  type: string
chat_id:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为该机器人的第一个允许的聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

文档发送后，该动作会返回一个 `chats` 列表。每一项描述一条已送达的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。之后可用它来编辑或删除该消息。
- `entity_id`：发送该消息的通知实体。

响应示例大致如下：

```yaml
chats:
  - chat_id: 1234567890
    message_id: 100
    entity_id: notify.telegram_bot_chat
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
