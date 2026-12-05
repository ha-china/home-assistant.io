---
title: "编辑消息媒体"
action: telegram_bot.edit_message_media
domain: telegram_bot
description: "替换 Telegram 机器人之前发送的消息中的媒体。"
---

使用此动作替换您的 Telegram 机器人之前发送的消息中的照片、视频或其他媒体。您需要知道要编辑的消息的 ID。

{% include actions/ui_header.md %}

要从自动化或脚本中编辑媒体：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Edit message media**。
6. 输入 **消息 ID**，选择 **媒体类型**，并提供 **URL** 或 **文件**，以及可选的其他选项。
7. 选择消息所在的位置，然后选择 **保存**。

此动作不使用标准目标。相反，您可以通过以下方式之一指向要编辑的消息：

- 选择一个指向该机器人和消息所在聊天的 **通知目标** 实体。
- 提供 **配置条目 ID** 以及该聊天的 **聊天 ID**。
- 如果您只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "一个或多个指向该机器人和消息所在聊天的 Telegram 通知实体。"
Message ID:
  description: "要编辑的消息的 ID。您也可以使用 last 来指向最近发送的消息。"
  required: true
Media type:
  description: "新媒体的类型。可以是 animation、audio、document、photo 或 video 之一。"
  required: true
URL:
  description: "新媒体的远程路径。"
File:
  description: "新媒体的本地路径。"
Verify SSL:
  description: "从 HTTPS URL 下载时检查服务器的 SSL 证书。默认启用。"
Authentication method:
  description: "URL 的身份验证方法。可以是 basic、digest 或 bearer_token 之一。"
Username:
  description: "需要 basic 或 digest 身份验证的 URL 的用户名。"
Password:
  description: "需要身份验证的 URL 的密码或 bearer 令牌。"
Caption:
  description: "随新媒体显示的说明文字。"
Inline keyboard:
  description: "显示在消息下方的按钮行，每个按钮都链接到回调数据或外部 URL。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则为必填项。"
Chat ID:
  description: "消息所在的预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `telegram_bot.edit_message_media`：

{% example %}
action: |
  action: telegram_bot.edit_message_media
  data:
    message_id: last
    media_type: photo
    url: http://example.org/path/to/the/image.png
    caption: Updated image
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "一个或多个指向该机器人和消息所在聊天的 Telegram 通知实体。"
  required: false
  type: [string, list]
message_id:
  description: "要编辑的消息的 ID。您也可以使用 last 来指向最近发送的消息。"
  required: true
  type: [integer, string]
media_type:
  description: "新媒体的类型。可以是 animation、audio、document、photo 或 video 之一。"
  required: true
  type: string
url:
  description: "新媒体的远程路径。"
  required: false
  type: string
file:
  description: "新媒体的本地路径。"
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
caption:
  description: "随新媒体显示的说明文字。"
  required: false
  type: string
inline_keyboard:
  description: "显示在消息下方的按钮行，每个按钮都链接到回调数据或外部 URL。"
  required: false
  type: list
config_entry_id:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则为必填项。"
  required: false
  type: string
chat_id:
  description: "消息所在的预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
