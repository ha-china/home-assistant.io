---
title: "发送位置"
action: telegram_bot.send_location
domain: telegram_bot
response: optional
description: "通过 Telegram 机器人向一个或多个聊天发送位置。"
---

使用此动作向一个或多个聊天发送位置。Telegram 会将其显示为地图上的一个点。

{% include actions/ui_header.md %}

从自动化或脚本发送位置：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在其它对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Telegram bot: Send location**。
6. 输入 **Latitude** 和 **Longitude**，以及可选的其他选项。
7. 选择发送的目标。
8. 在 **Response variable** 字段中，输入用于存储数据的名称，例如 `location_message`。
9. 选择 **Save**。

此动作不使用标准目标。而是通过以下方式之一选择发送目标：

- 选择一个或多个 **Notify target** 实体。每个实体都已指向特定的 Telegram 机器人和聊天。
- 提供一个 **Config entry ID** 以及一个或多个 **Chat ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用该机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "要向其发送位置的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。"
Latitude:
  description: "要发送的纬度。"
  required: true
Longitude:
  description: "要发送的经度。"
  required: true
Disable notification:
  description: "静默发送消息。接收者收到通知但没有声音。"
Keyboard:
  description: "作为自定义键盘显示的命令行。使用空列表可清除之前设置的键盘。"
Inline keyboard:
  description: "显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。"
Message tag:
  description: "消息发送时添加到 telegram_sent 事件的标签，以便你之后识别它。"
Reply to message ID:
  description: "将消息标记为对较早消息的回复，需提供该消息的 ID。"
Message thread ID:
  description: "将消息发送到论坛超级群组中的特定主题或话题。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。"
Chat ID:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `telegram_bot.send_location`：

{% example %}
action: |
  action: telegram_bot.send_location
  data:
    latitude: 52.0705
    longitude: 4.3007
  response_variable: location_message
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "要向其发送位置的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。"
  required: false
  type: [string, list]
latitude:
  description: "要发送的纬度。"
  required: true
  type: float
longitude:
  description: "要发送的经度。"
  required: true
  type: float
disable_notification:
  description: "静默发送消息。接收者收到通知但没有声音。"
  required: false
  type: boolean
  default: false
keyboard:
  description: "作为自定义键盘显示的命令行。使用空列表可清除之前设置的键盘。"
  required: false
  type: list
inline_keyboard:
  description: "显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。"
  required: false
  type: list
message_tag:
  description: "消息发送时添加到 telegram_sent 事件的标签，以便你之后识别它。"
  required: false
  type: string
reply_to_message_id:
  description: "将消息标记为对较早消息的回复，需提供该消息的 ID。"
  required: false
  type: integer
message_thread_id:
  description: "将消息发送到论坛超级群组中的特定主题或话题。"
  required: false
  type: integer
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。"
  required: false
  type: string
chat_id:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

位置发送后，该动作会返回一个 `chats` 列表。每一项描述一条已送达的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。之后可用它来编辑或删除该消息。
- `entity_id`：发送该消息的通知实体。

一个响应示例如下所示：

```yaml
chats:
  - chat_id: 1234567890
    message_id: 100
    entity_id: notify.telegram_bot_chat
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
