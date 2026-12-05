---
title: "发送投票"
action: telegram_bot.send_poll
domain: telegram_bot
response: optional
description: "通过 Telegram 机器人向一个或多个聊天发送投票。"
---

使用此动作向一个或多个聊天发送带有问题和一组答案选项的投票。

{% include actions/ui_header.md %}

要从自动化或脚本中发送投票：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Telegram bot: Send poll**。
6. 输入 **Question** 和答案 **Options**，以及可选的其他选项。
7. 选择发送到哪里。
8. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `poll_message`。
9. 选择 **Save**。

此动作不使用标准目标。相反，您可以通过以下方式之一选择发送到哪里：

- 选择一个或多个 **Notify target** 实体。每个实体已经指向特定的 Telegram 机器人和聊天。
- 提供 **Config entry ID** 以及一个或多个 **Chat IDs**。
- 如果您只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "用于发送投票的一个或多个 Telegram notify 实体。每个实体指向特定的机器人和聊天。"
Question:
  description: "投票问题，1 到 300 个字符。"
  required: true
Options:
  description: "答案选项，2 到 10 个字符串，每个 1 到 100 个字符。"
  required: true
Is anonymous:
  description: "使投票匿名。默认启用。"
Allow multiple answers:
  description: "允许人们选择多个答案。"
Open period:
  description: "投票创建后保持开放的时间，以秒为单位，5 到 600。"
Disable notification:
  description: "静默发送消息。接收者会收到无声音的通知。"
Reply to message ID:
  description: "将消息标记为对某条较早消息的回复，需提供其 ID。"
Message thread ID:
  description: "将消息发送到论坛超级群组中的特定话题或主题。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则为必填。"
Chat ID:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `telegram_bot.send_poll`：

{% example %}
action: |
  action: telegram_bot.send_poll
  data:
    question: What should we have for dinner?
    options:
      - Pizza
      - Pasta
      - Salad
  response_variable: poll_message
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "用于发送投票的一个或多个 Telegram notify 实体。每个实体指向特定的机器人和聊天。"
  required: false
  type: [string, list]
question:
  description: "投票问题，1 到 300 个字符。"
  required: true
  type: string
options:
  description: "答案选项，2 到 10 个字符串，每个 1 到 100 个字符。"
  required: true
  type: list
is_anonymous:
  description: "使投票匿名。"
  required: false
  type: boolean
  default: true
allows_multiple_answers:
  description: "允许人们选择多个答案。"
  required: false
  type: boolean
  default: false
open_period:
  description: "投票创建后保持开放的时间，以秒为单位，5 到 600。"
  required: false
  type: integer
disable_notification:
  description: "静默发送消息。接收者会收到无声音的通知。"
  required: false
  type: boolean
  default: false
reply_to_message_id:
  description: "将消息标记为对某条较早消息的回复，需提供其 ID。"
  required: false
  type: integer
message_thread_id:
  description: "将消息发送到论坛超级群组中的特定话题或主题。"
  required: false
  type: integer
config_entry_id:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则为必填。"
  required: false
  type: string
chat_id:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为机器人的第一个允许的聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

投票发送后，该动作会返回一个 `chats` 列表。每一项描述一条已发送的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。之后可用它来编辑或删除该消息。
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
