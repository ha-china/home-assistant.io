---
title: "设置消息回应"
action: telegram_bot.set_message_reaction
domain: telegram_bot
description: "为 Telegram 机器人设置对某条消息的表情回应。"
---

使用此动作以表情符号回应一条消息，就像在 Telegram 应用中点击回应一样。你需要知道要回应的消息的 ID。

{% include actions/ui_header.md %}

在自动化或脚本中设置回应：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Telegram bot: Set message reaction**。
6. 输入 **Message ID** 和 **Reaction**，以及可选的其他选项。
7. 选择消息所在的位置，然后选择 **Save**。

此动作不使用标准目标。相反，你可以通过以下方式之一指向消息：

- 提供 **Config entry ID** 以及包含该消息的聊天的 **Chat ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Message ID:
  description: "要回应的消息的 ID。你也可以使用 last 来指向最近发送的消息。"
  required: true
Reaction:
  description: "用于回应的表情符号。"
  required: true
Large animation:
  description: "为该回应播放更大的动画。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
Chat ID:
  description: "消息所在的预授权聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `telegram_bot.set_message_reaction`：

{% example %}
action: |
  action: telegram_bot.set_message_reaction
  data:
    message_id: last
    reaction: 👍
{% endexample %}

### YAML 中的选项

{% options_yaml %}
message_id:
  description: "要回应的消息的 ID。你也可以使用 last 来指向最近发送的消息。"
  required: true
  type: [integer, string]
reaction:
  description: "用于回应的表情符号。"
  required: true
  type: string
is_big:
  description: "为该回应播放更大的动画。"
  required: false
  type: boolean
  default: false
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
  required: false
  type: string
chat_id:
  description: "消息所在的预授权聊天 ID。默认为机器人的第一个允许的聊天。"
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
