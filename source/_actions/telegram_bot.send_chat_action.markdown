---
title: "发送聊天状态"
action: telegram_bot.send_chat_action
domain: telegram_bot
response: optional
description: "在 Telegram 聊天中显示诸如“正在输入”之类的状态。"
---

当机器人的回复可能会有延迟时，可以使用此动作在聊天中显示诸如“正在输入”之类的状态。这让人们知道消息即将到来。Telegram 会在 5 秒后或回复到达时清除该状态。

{% include actions/ui_header.md %}

要从自动化或脚本发送聊天状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Send chat action**。
6. 选择要显示的 **聊天状态**。
7. 选择发送位置，然后选择 **保存**。

此动作不使用标准目标。相反，您可以通过以下方式之一选择发送位置：

- 选择一个或多个 **通知目标** 实体。每个实体已经指向特定的 Telegram 机器人和聊天。
- 提供 **配置条目 ID** 以及一个或多个 **聊天 ID**。
- 如果您只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

{% options_ui %}
Notify target:
  description: "用于发送聊天状态的一个或多个 Telegram 通知实体。每个实体指向特定的机器人和聊天。"
Chat action:
  description: "要显示的状态。可以是 typing、upload_photo、record_video、upload_video、record_voice、upload_voice、upload_document、choose_sticker、find_location、record_video_note 或 upload_video_note 之一。"
Message thread ID:
  description: "将聊天状态发送到论坛超级群组中的特定话题或线程。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则为必填项。"
Chat ID:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为机器人允许的第一个聊天。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `telegram_bot.send_chat_action`：

{% example %}
action: |
  action: telegram_bot.send_chat_action
  data:
    chat_action: typing
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: "用于发送聊天状态的一个或多个 Telegram 通知实体。每个实体指向特定的机器人和聊天。"
  required: false
  type: [string, list]
chat_action:
  description: "要显示的状态。可以是 typing、upload_photo、record_video、upload_video、record_voice、upload_voice、upload_document、choose_sticker、find_location、record_video_note 或 upload_video_note 之一。"
  required: false
  type: string
message_thread_id:
  description: "将聊天状态发送到论坛超级群组中的特定话题或线程。"
  required: false
  type: integer
config_entry_id:
  description: "要使用的 Telegram 机器人。如果您有多个机器人，则为必填项。"
  required: false
  type: string
chat_id:
  description: "要发送到的一个或多个预先授权的聊天 ID。默认为机器人允许的第一个聊天。"
  required: false
  type: [integer, list]
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
