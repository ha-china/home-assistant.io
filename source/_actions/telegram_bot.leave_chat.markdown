---
title: "退出聊天"
action: telegram_bot.leave_chat
domain: telegram_bot
description: "将 Telegram 机器人从聊天中移除。"
---

使用此操作将你的 Telegram 机器人从群组或频道中移除。

{% include actions/ui_header.md %}

要从自动化或脚本中退出聊天：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Leave chat**。
6. 选择要退出的聊天，然后选择 **保存**。

此操作不使用标准目标。相反，你可以通过以下方式之一选择要退出的聊天：

- 选择一个指向该机器人和要退出的聊天的 **Notify target** 实体（entity）。
- 提供 **Config entry ID** 以及该聊天的 **Chat ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "一个或多个指向该机器人和要退出的聊天的 Telegram notify 实体。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则为必填。"
Chat ID:
  description: "要退出的预授权聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此操作引用为 `telegram_bot.leave_chat`：

{% example %}
action: |
  action: telegram_bot.leave_chat
  data:
    chat_id: 123456789
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "一个或多个指向该机器人和要退出的聊天的 Telegram notify 实体。"
  required: false
  type: [string, list]
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则为必填。"
  required: false
  type: string
chat_id:
  description: "要退出的预授权聊天 ID。默认为机器人的第一个允许的聊天。"
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
