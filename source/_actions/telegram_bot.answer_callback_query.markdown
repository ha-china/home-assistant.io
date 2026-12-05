---
title: "应答回调查询"
action: telegram_bot.answer_callback_query
domain: telegram_bot
description: "应答在 Telegram 内联键盘上按下按钮的操作。"
---

当有人按下内联键盘上的按钮时，使用此动作进行应答。应答会以聊天顶部的简短通知或弹出式提醒的形式显示。Telegram 会在 `telegram_callback` 事件中包含回调查询 ID，因此你通常由该事件触发的自动化来应答。

{% include actions/ui_header.md %}

要从自动化或脚本应答回调查询：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram bot: Answer callback query**。
6. 输入 **消息** 和 **回调查询 ID**，以及可选的其他选项。
7. 选择 **保存**。

如果你有多个 Telegram 机器人，请设置 **配置条目 ID** 来选择由哪个机器人应答。只有一个机器人时，可以留空。

### UI 中的选项

{% options_ui %}
Message:
  description: "要向按下按钮的人显示的文本。"
  required: true
Callback query ID:
  description: "要应答的回调查询的 ID。它来自 telegram_callback 事件。"
  required: true
Show alert:
  description: "将消息显示为弹出式提醒，而不是简短通知。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果有多个机器人，则为必填项。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `telegram_bot.answer_callback_query`：

{% example %}
action: |
  action: telegram_bot.answer_callback_query
  data:
    message: "OK, I'm on it!"
    callback_query_id: "{{ trigger.event.data.id }}"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
message:
  description: "要向按下按钮的人显示的文本。"
  required: true
  type: string
callback_query_id:
  description: "要应答的回调查询的 ID。它来自 telegram_callback 事件。"
  required: true
  type: integer
show_alert:
  description: "将消息显示为弹出式提醒，而不是简短通知。"
  required: false
  type: boolean
  default: false
config_entry_id:
  description: "要使用的 Telegram 机器人。如果有多个机器人，则为必填项。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
