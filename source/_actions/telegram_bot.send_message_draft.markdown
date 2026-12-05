---
title: "发送消息草稿"
action: telegram_bot.send_message_draft
domain: telegram_bot
description: "在 Telegram 聊天中显示一条临时草稿消息。"
---

使用此动作可在聊天中显示一条几秒后就会消失的临时消息。你可以用它来在完整消息仍在生成时显示部分消息，或用于表示某个过程正在进行中。使用相同的草稿 ID 发送另一条草稿时，变化会以动画形式呈现。

{% include actions/ui_header.md %}

要从自动化或脚本中发送消息草稿：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: 发送消息草稿**。
6. 输入 **消息** 和 **草稿 ID**，并可选填写其他选项。
7. 选择要发送到的位置，然后选择 **保存**。

此动作不使用标准目标。取而代之的是，你可以通过以下方式之一选择发送位置：

- 选择一个或多个 **通知目标** 实体。每个实体都已指向特定的 Telegram 机器人和聊天。
- 提供一个 **配置条目 ID** 以及一个或多个 **聊天 ID**。
- 如果你只有一个机器人且两者都不提供，则默认使用该机器人的第一个聊天。

### 界面中的选项

{% options_ui %}
Notify target:
  description: "要向其发送草稿的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。"
Draft ID:
  description: "草稿的唯一标识符。共享同一标识符的草稿在变化时会以动画形式呈现。必须是正整数。"
  required: true
Message:
  description: "要作为临时草稿显示的消息中当前可用的部分。"
  required: true
Parse mode:
  description: "如何解析消息文本中的格式。取值为 html、markdown、markdownv2 或 plain_text 之一。"
Message thread ID:
  description: "将草稿发送到论坛超级群组中的特定主题或话题串。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
Chat ID:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `telegram_bot.send_message_draft`：

{% example %}
action: |
  action: telegram_bot.send_message_draft
  data:
    draft_id: 1
    message: The garage door has been o
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "要向其发送草稿的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。"
  required: false
  type: [string, list]
draft_id:
  description: "草稿的唯一标识符。共享同一标识符的草稿在变化时会以动画形式呈现。必须是正整数。"
  required: true
  type: integer
message:
  description: "要作为临时草稿显示的消息中当前可用的部分。"
  required: true
  type: string
parse_mode:
  description: "如何解析消息文本中的格式。取值为 html、markdown、markdownv2 或 plain_text 之一。"
  required: false
  type: string
message_thread_id:
  description: "将草稿发送到论坛超级群组中的特定主题或话题串。"
  required: false
  type: integer
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
  required: false
  type: string
chat_id:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
