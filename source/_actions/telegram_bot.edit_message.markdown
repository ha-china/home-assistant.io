---
title: "编辑消息"
action: telegram_bot.edit_message
domain: telegram_bot
description: "编辑 Telegram 机器人之前发送的消息的文本。"
---

使用此动作来更改你的 Telegram 机器人之前发送的消息的文本。你需要知道要编辑的消息的 ID。

{% include actions/ui_header.md %}

要在自动化或脚本中编辑消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Edit message**。
6. 输入 **消息 ID** 和新的 **消息**，以及可选的其他选项。
7. 选择消息所在的位置，然后选择 **保存**。

此动作不使用标准目标。相反，你可以通过以下方式之一指向要编辑的消息：

- 选择一个指向持有该消息的机器人和聊天的 **通知目标** 实体（entity）。
- 提供 **配置条目 ID** 以及该聊天的 **聊天 ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "一个或多个指向持有该消息的机器人和聊天的 Telegram 通知实体。"
Message ID:
  description: "要编辑的消息的 ID。你也可以使用 last 来指向最近发送的消息。"
  required: true
Message:
  description: "消息的新内容。"
  required: true
Title:
  description: "显示在消息上方的可选标题。"
Parse mode:
  description: "如何解释消息文本中的格式。可选值为 html、markdown、markdownv2 或 plain_text。"
Disable web page preview:
  description: "禁用消息中链接的链接预览。"
Inline keyboard:
  description: "显示在消息下方的按钮行，每个按钮都关联到回调数据或外部 URL。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
Chat ID:
  description: "消息所在的预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `telegram_bot.edit_message`：

{% example %}
action: |
  action: telegram_bot.edit_message
  data:
    message_id: last
    message: The garage door has been closed again.
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "一个或多个指向持有该消息的机器人和聊天的 Telegram 通知实体。"
  required: false
  type: [string, list]
message_id:
  description: "要编辑的消息的 ID。你也可以使用 last 来指向最近发送的消息。"
  required: true
  type: [integer, string]
message:
  description: "消息的新内容。"
  required: true
  type: string
title:
  description: "显示在消息上方的可选标题。"
  required: false
  type: string
parse_mode:
  description: "如何解释消息文本中的格式。可选值为 html、markdown、markdownv2 或 plain_text。"
  required: false
  type: string
disable_web_page_preview:
  description: "禁用消息中链接的链接预览。"
  required: false
  type: boolean
  default: false
inline_keyboard:
  description: "显示在消息下方的按钮行，每个按钮都关联到回调数据或外部 URL。"
  required: false
  type: list
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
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
