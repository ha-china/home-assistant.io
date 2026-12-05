---
title: "编辑回复标记"
action: telegram_bot.edit_replymarkup
domain: telegram_bot
description: "编辑 Telegram 机器人先前发送的消息的内联键盘。"
---

使用此动作可替换 Telegram 机器人先前发送的消息下方的内联键盘。你需要要编辑的消息的 ID。要移除键盘，请发送一个空列表。

{% include actions/ui_header.md %}

要从自动化或脚本中编辑内联键盘：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram bot: Edit reply markup**。
6. 输入 **消息 ID** 和 **内联键盘**，并可选填写其他选项。
7. 选择消息所在的位置，然后选择 **保存**。

此动作不使用标准目标。相反，你可以通过以下方式之一指向要编辑的消息：

- 选择一个 **通知目标** 实体，它指向持有该消息的机器人和聊天。
- 提供 **配置条目 ID** 以及该聊天的 **聊天 ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用该机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "一个或多个 Telegram 通知实体，它们指向持有该消息的机器人和聊天。"
Message ID:
  description: "要编辑的消息的 ID。你也可以使用 last 来指向最近发送的消息。"
  required: true
Inline keyboard:
  description: "要在消息下方显示的多行按钮，每个按钮链接到回调数据或外部 URL。使用空列表可移除键盘。"
  required: true
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
Chat ID:
  description: "消息所在的预授权聊天 ID。默认为该机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `telegram_bot.edit_replymarkup`：

{% example %}
action: |
  action: telegram_bot.edit_replymarkup
  data:
    message_id: last
    inline_keyboard:
      - "Approve:/approve, Reject:/reject"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "一个或多个 Telegram 通知实体，它们指向持有该消息的机器人和聊天。"
  required: false
  type: [string, list]
message_id:
  description: "要编辑的消息的 ID。你也可以使用 last 来指向最近发送的消息。"
  required: true
  type: [integer, string]
inline_keyboard:
  description: "要在消息下方显示的多行按钮，每个按钮链接到回调数据或外部 URL。使用空列表可移除键盘。"
  required: true
  type: list
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
  required: false
  type: string
chat_id:
  description: "消息所在的预授权聊天 ID。默认为该机器人的第一个允许的聊天。"
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
