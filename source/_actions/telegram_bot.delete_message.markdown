---
title: "删除消息"
action: telegram_bot.delete_message
domain: telegram_bot
description: "删除 Telegram 机器人此前发送的一条消息。"
---

使用此操作可移除你的 Telegram 机器人此前发送的消息。你需要想要删除的消息的 ID。

{% include actions/ui_header.md %}

要从自动化或脚本中删除消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram 机器人：删除消息**。
6. 输入 **消息 ID**。
7. 选择消息所在的位置，然后选择 **保存**。

此操作不使用标准目标。相反，你可以通过以下方式之一指向想要删除的消息：

- 选择一个 **通知目标** 实体，它指向持有该消息的机器人和聊天。
- 提供 **配置条目 ID** 以及该聊天的 **聊天 ID**。
- 如果你只有一个机器人且两者都不提供，则默认使用该机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "指向持有该消息的机器人和聊天的一个或多个 Telegram 通知实体。"
Message ID:
  description: "要删除的消息的 ID。你也可以使用 last 来指定最近发送的消息。"
  required: true
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。"
Chat ID:
  description: "消息所在的已预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此操作引用为 `telegram_bot.delete_message`：

{% example %}
action: |
  action: telegram_bot.delete_message
  data:
    message_id: last
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "指向持有该消息的机器人和聊天的一个或多个 Telegram 通知实体。"
  required: false
  type: [string, list]
message_id:
  description: "要删除的消息的 ID。你也可以使用 last 来指定最近发送的消息。"
  required: true
  type: [integer, string]
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。"
  required: false
  type: string
chat_id:
  description: "消息所在的已预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
