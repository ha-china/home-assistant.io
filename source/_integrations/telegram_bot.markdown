---
description: Telegram bot 支持
ha_release: 0.42
ha_domain: telegram_bot
---

在您的移动设备或桌面设备上使用 Telegram 向您的 Home Assistant 发送和接收消息或命令。
此集成会创建通知动作，用于通过 [Telegram Bot 账户](https://core.telegram.org/bots)发送、编辑、接收消息或下载附件。

## 简介 - Telegram bot 平台

平台是 Telegram bot 的实现方式，用于管理与 Telegram 之间的消息收发通信。
在设置此集成时，您应指定适合您的环境和用例的平台。

### Broadcast

仅支持**发送消息**的 Telegram 实现。您的 Home Assistant 实例无需暴露到互联网上，也不会进行轮询来接收发送给 bot 的消息或命令。

### Polling

Telegram 聊天机器人轮询实现。
此实现通过超时时间为 10 秒的长轮询从 Telegram 获取数据。
（在长轮询中，如果没有来自 Telegram 的更新，bot 会等待超时结束后才再次获取数据。）

您的 Home Assistant 实例无需暴露到互联网上。

### Webhooks

如 Telegram [文档](https://core.telegram.org/bots/webhooks)所述的 Telegram 聊天机器人 Webhooks 实现。
此实现允许 Telegram 将更新直接推送到您的服务器，并要求您的 Home Assistant 实例暴露到互联网上。

## 前提条件

### 在 Telegram 中创建 bot

要创建您的第一个 [Telegram bot](https://core.telegram.org/bots#how-do-i-create-a-bot)，请按照以下步骤操作：

1. 让 Telegram 为您创建一个 bot：
   - 在 Telegram 中，打开与 [@BotFather](https://t.me/BotFather) 的聊天并输入 `/newbot`。
   - 按照屏幕上的说明为您的 bot 命名。
   - BotFather 会给您一个指向新 bot 的链接和一个 HTTP **API token**。
   - 请将 **API token** 保存在安全的地方，稍后设置集成时会用到。
2. 获取您的 **chat ID**：
   - 向 [@id_bot](https://t.me/id_bot) 发送任意消息。
   - 记下 bot 回复中 **ID** 字段的值。设置好集成后，您需要将此 ID 添加到允许列表中，以允许您的新 bot 与此目标收发消息。
3. 与您的新 bot 进行首次联系（bot 不允许主动联系用户）：
   - 在与 BotFather 的对话中，选择链接以打开聊天。
   - 在聊天中输入 `/start`。

### 允许 Telegram bot 访问您的 Home Assistant 文件（可选）

要让 Telegram bot 能够发送本地文件，您必须通过将文件所在文件夹添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 来授予其访问权限。

`configuration.yaml` 示例：

```yaml
homeassistant:
  allowlist_external_dirs:
    - "/media"
```

### 允许 Telegram 连接到您的 Home Assistant（仅限 Webhooks 平台）

{% note %}
此集成目前不支持 HTTPS 的自签名证书。
如果您使用的是*反向代理*或*直接连接*方式，请确保证书由公共证书颁发机构（CA）签名。
{% endnote %}

如果您计划使用 `Webhooks` 平台，则需要允许 Telegram 使用以下方法之一连接到您的 Home Assistant：

#### Home Assistant Link

如果您有 Home Assistant Link 订阅，可以[启用远程访问](https://support.nabucasa.com/hc/articles/26474279202973#to-activate-remote-access-from-outside-your-network)来访问您的 Home Assistant。

#### 反向代理

如果您的 Home Assistant 位于启用了 HTTPS 的可公开访问的反向代理（例如 NGINX、Caddy、Traefik）之后，请执行以下操作：

1. 前往 {% my network title="**设置** > **系统** > **网络**" %} 并配置 **Home Assistant URL**。
2. 在 **HTTP 服务器**部分，允许 Home Assistant 接受来自反向代理的连接：
   - 开启 **信任 X-Forwarded-For**。
   - 将反向代理的 IP 地址或 CIDR 网络添加到 **受信任的代理** 中。

#### 直接连接

如果您的 Home Assistant 可以公开访问，请执行以下操作：

1. 前往 {% my network title="**设置** > **系统** > **网络**" %} 并配置 **Home Assistant URL**。
2. 在 **HTTP 服务器**部分，配置 HTTPS 所需的设置，例如 **服务器端口**、**监听地址**、**SSL 证书路径** 和 **SSL 密钥路径**。

{% include integrations/config_flow.md %}

{% note %}
配置 **API 端点**时，请注意以下协议要求：

- （默认）官方 Telegram 服务器：需要 HTTPS。
- 自定义 API 端点：同时支持 HTTP 和 HTTPS。

{% endnote %}

{% configuration_basic %}
Platform:
  description: Telegram bot 类型，可以是 `Broadcast`、`Polling` 或 `Webhooks`。
API key:
  description: 您的 bot 的 API token。
API endpoint:
  description: Telegram bot API 服务器的端点。仅当您使用自托管或第三方的 [Telegram bot API 服务器](https://core.telegram.org/bots/api#using-a-local-bot-api-server)时才应更改此值。更改此值将导致在官方 Telegram bot API 服务器上被*锁定 10 分钟*。默认为官方 Telegram bot API 服务器 `https://api.telegram.org`。
Proxy URL:
  description: 如果通过代理工作，则为代理 URL，可选包含用户名和密码。（`socks5://username:password@proxy_ip:proxy_port`）。
{% endconfiguration_basic %}

### Webhooks 配置

{% note %}
如果您使用的是 Home Assistant Link，则必须在 **受信任的网络** 字段中包含 `127.0.0.1`，因为传入请求的 IP 地址不会转发到您的 Home Assistant。
{% endnote %}

{% note %}
如果您使用的是自定义 **API 端点**，则必须在 **受信任的网络** 字段中包含服务器的 IP 地址或 CIDR 表示法的 IP 范围，例如 `192.168.0.0/16`。
{% endnote %}

如果您选择了 `Webhooks` Telegram bot 类型，集成设置将继续进行 Webhooks 配置步骤。
{% configuration_basic %}
URL:
  description: 允许覆盖 Home Assistant [配置](/home-assistant/integrations/homeassistant/#editing-the-general-settings-in-yaml)中的外部 URL，以适应不同的设置（`https://<public_url>:<port>`）。
Trusted networks:
  description: 以列表形式表示的 Telegram 服务器访问 ACL。默认为 `149.154.160.0/20, 91.108.4.0/22`。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}
{% configuration_basic %}
Parse mode:
  description: 消息数据中未显式指定时使用的默认解析器，可以是 `markdown`（旧版）、`markdownv2`、`html` 或 `plain_text`。更多信息请参阅 Telegram 的[格式化选项](https://core.telegram.org/bots/api#formatting-options)。
{% endconfiguration_basic %}

## 通过子条目将 chat ID 加入允许列表

Telegram chat ID 是单个用户（正数）或聊天群组（负数）的唯一数字标识符。
在 Telegram bot 能够为某个聊天收发消息之前，您必须将该 chat ID 加入允许列表。
要将 chat ID 加入允许列表，请[获取 chat ID](#create-a-bot-in-telegram) 并创建一个子条目：

1. 前往 **{% my integrations title="设置 > 设备与服务" %}**。
2. 选择 Telegram bot 集成。
3. 在条目旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单。然后选择 **添加允许的 chat ID**。

{% configuration_basic %}
Chat ID:
  description: 表示可以向其发送消息的用户或群组聊天的 ID。
{% endconfiguration_basic %}

### 发送动作的接收者

发送内容的动作（例如 `telegram_bot.send_message` 和 `telegram_bot.send_media_group`）会将其发送到您可以通过以下选项指定的聊天：

- `entity_id`：一个或多个 Telegram bot [通知实体](#notifiers)。每个通知实体代表一个允许的 chat ID。
- `chat_id`：一个或多个允许的 chat ID。在动作对话框中，**Chat ID** 位于 **附加选项** 下。
- `config_entry_id`：Telegram bot。在动作对话框中，**Config entry ID** 位于 **附加选项** 下。

当您只有一个 Telegram bot 时：

- 如果您未指定上述任何选项，则会自动选择该 bot，并且动作会发送到您为该 bot 加入允许列表的第一个 chat ID。
- 如果您想发送到其他允许的聊天，请使用 `entity_id` 或 `chat_id` 指定它们。

如果您有多个 Telegram bot，请指定以下选项之一：

- `entity_id`：动作会发送到特定 bot 通知实体（或多个实体）的允许 chat ID。如果您还添加了 `chat_id`，动作会忽略它。
- `config_entry_id`：动作会发送到您为该 bot 加入允许列表的第一个 chat ID。
- `config_entry_id` 和 `chat_id`：动作会发送到该 bot 的指定允许 chat ID。

如果您有多个 Telegram bot 且既未指定 `entity_id` 也未指定 `config_entry_id`，动作将失败并报错 "Please specify at least 1 notify entity."

## 通知器

此集成会为每个配置的 chat ID 添加一个通知 {% term entity %}。
您可以使用 `notify.send_message` 动作来发布通知。

{% details "YAML 配置示例" %}

```yaml
action: notify.send_message
data:
  message: "Reminder: Have you considered frogs?"
  entity_id: notify.telegram_bot_chat
```

{% enddetails %}

{% include integrations/actions.md %}

## 事件实体

**Telegram bot** 集成提供了一个 {% term event %} {% term entity %}，用于表示最后发送或接收的消息的状态。它还提供了多个可在自动化中使用的事件属性。
对于作为对另一条消息回复的接收消息，可选的 `reply_to_message_id` 属性包含被回复消息的消息 ID（`id`）。当消息不是回复时，该属性不存在。

### 事件：收到附件

当 bot 收到文件时，会触发 `telegram_attachment` 事件。

事件属性示例：

```yaml
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
date: "<message timestamp>"
event_type: "telegram_attachment"
file_id: "<unique identifier for the file>"
file_mime_type: "<MIME type of the file, if available>"
file_name: "<name of the file, if available>"
file_size: "<file size in bytes, if available>"
friendly_name: "<name of the event entity>"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
id: "<message id>"
message_thread_id: "<message thread id>"
reply_to_message_id: "<id of the message being replied to, if applicable>"
text: "<caption of the file, if available>"
user_id: "<id of the sender>"
```

自动化示例：

```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_attachment
actions:
  - action: notify.persistent_notification
    data:
      message: >-
        Received a file.
        MIME type   : {{ trigger.to_state.attributes.file_mime_type }}
        Size (bytes): {{ trigger.to_state.attributes.file_size }}
        File ID     : {{ trigger.to_state.attributes.file_id }} 
        File name   : {{ trigger.to_state.attributes.file_name }}
```

### 事件：收到回调查询

当 bot 从内联键盘按钮收到回调查询时，会触发 `telegram_callback` 事件。

{% tip %}
`id` 属性用作 `answer_callback_query` 动作的 `callback_query_id` 参数。
{% endtip %}

事件属性示例：

```yaml
# Callback query always have no args
args: []
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
chat_instance: "<chat instance id>"
command: "<callback query>"
data: "<data associated to action callback>"
event_type: "telegram_callback"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
friendly_name: "<name of the event entity>"
id: "<callback id>"
message: "<message origin of the action callback>"
user_id: "<id of the sender>"
```

自动化示例：

```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_callback
actions:
  - action: notify.persistent_notification
    data:
      message: >-
        Received callback query.
        Callback ID   : {{ trigger.to_state.attributes.id }}
        Callback query: {{ trigger.to_state.attributes.data }}
```

### 事件：收到命令

当 bot 收到命令时，会触发 `telegram_command` 事件。
命令的形式类似于 `/thecommand` 或 `/othercommand with some args`。

事件属性示例：

```yaml
args: "<any other text following the command>"
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
command: "/thecommand"
date: "<message timestamp>"
event_type: "telegram_command"
friendly_name: "<name of the event entity>"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
id: "<message id>"
message_thread_id: "<message thread id>"
reply_to_message_id: "<id of the message being replied to, if applicable>"
user_id: "<id of the sender>"
```

自动化示例：

```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_command
actions:
  - action: notify.persistent_notification
    data:
      message: >-
        Received command.
        Command: {{ trigger.to_state.attributes.command }}
        Args   : {{ trigger.to_state.attributes.args }}
```

### 事件：收到文本

当 bot 收到文本消息（任何不以 `/` 开头的消息）时，会触发 `telegram_text` 事件。

事件属性示例：

```yaml
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
date: "<message timestamp>"
event_type: "telegram_text"
friendly_name: "<name of the event entity>"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
id: "<message id>"
message_thread_id: "<message thread id>"
reply_to_message_id: "<id of the message being replied to, if applicable>"
text: "<the text received>"
user_id: "<id of the sender>"
```

自动化示例：

```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_text
actions:
  - action: notify.persistent_notification
    data:
      message: >-
        Message received.
        Chat ID   : {{ trigger.to_state.attributes.chat_id }}
        First name: {{ trigger.to_state.attributes.from_first }}
        Last name : {{ trigger.to_state.attributes.from_last }}
        Message   : {{ trigger.to_state.attributes.text }}
```

### 事件：消息已发送

当 bot 发送任何类型的消息时，会触发 `telegram_sent` 事件。

{% tip %}
`message_id` 属性可与编辑、删除和 `set_message_reaction` 动作一起使用，以与之前发送的消息进行交互。
{% endtip %}

事件属性示例：

```yaml
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<id of the chat the message was sent to>"
message_id: "<message id>"
message_tag: "<message tag>"
message_thread_id: "<message thread id>"
```

`message_tag` 和 `message_thread_id` 仅在发送消息的动作设置了它们时才会包含。

自动化示例：

```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_sent
actions:
  - action: notify.persistent_notification
    data:
      message: >-
        Bot sent a message.
        Chat ID   : {{ trigger.to_state.attributes.chat_id }}
        Message ID: {{ trigger.to_state.attributes.message_id }}
        
```

### 使用内联键盘和回调查询的自动化示例

一个简单的示例，展示内联键盘的部分回调功能，使用一个简单的自动化，作为普通文本的简单中继器，呈现一个带有 3 个按钮的内联键盘：'EDIT'、'NO' 和 'REMOVE BUTTON'：

- 按下 'EDIT' 会更改已发送的消息。
- 按下 'NO' 仅显示一条简短通知（应答回调查询）。
- 按下 'REMOVE BUTTON' 会更改内联键盘，移除该按钮。

文本中继器：

```yaml
alias: Telegram bot that repeats text
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_text
actions:
  - action: telegram_bot.send_message
    data:
      message: "You said: {{ trigger.to_state.attributes.text }}"
      title: "*Dumb automation*"
      disable_notification: true
      inline_keyboard:
        - Edit message:/edit_msg, Don't:/do_nothing
        - Remove this button:/remove_button
```

消息编辑器：

```yaml
alias: Telegram bot that edits the last sent message
description: ""
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_callback
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: command
    state: /edit_msg
actions:
  - action: telegram_bot.answer_callback_query
    data:
      show_alert: true
      message: Editing the message!
      callback_query_id: "{{ trigger.to_state.attributes.id }}"
  - action: telegram_bot.edit_message
    data:
      inline_keyboard:
        - Edit message:/edit_msg, Don't:/do_nothing
        - Remove this button:/remove_button
      message_id: "{{ trigger.to_state.attributes.message.message_id }}"
      chat_id: "{{ trigger.to_state.attributes.chat_id }}"
      title: "*Message edit*"
      message: >-
        Callback received from {{ trigger.to_state.attributes.from_first }}.
        Message id: {{ trigger.to_state.attributes.message.message_id }}.
        Data: {{ trigger.to_state.attributes.data|replace("_", "\_") }}
```

键盘编辑器：

```yaml
alias: Telegram bot that edits the keyboard
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_callback
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: command
    state: /remove_button
actions:
  - action: telegram_bot.answer_callback_query
    data:
      callback_query_id: "{{ trigger.to_state.attributes.id }}"
      message: Callback received for editing the inline keyboard!
      show_alert: false
  - action: telegram_bot.edit_replymarkup
    data:
      inline_keyboard:
        - Edit message:/edit_msg, Don't:/do_nothing
      chat_id: "{{ trigger.to_state.attributes.chat_id }}"
      message_id: last
```

仅应答 'NO' 的回答：

```yaml
alias: Telegram bot that simply acknowledges
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_callback
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: command
    state: /do_nothing
actions:
  - action: telegram_bot.answer_callback_query
    data:
      message: OK, you said no!
      callback_query_id: "{{ trigger.to_state.attributes.id }}"
```

### 用于接收已发送消息的 `chat_id` 和 `message_id` 标识符的自动化示例

以下示例自动化使用输入实体存储最后发送消息的 `chat_id` 和 `message_id`。
这些属性随后可在其他 **Telegram bot** 动作中使用。

```yaml
alias: Notifications about messages sent by Telegram bot
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your telegram bot event entity
    attribute: event_type
    state: telegram_sent
actions:
  - action: input_number.set_value
    data_template:
      value: "{{ trigger.to_state.attributes.chat_id }}"
    target:
      entity_id: input_number.chat_id # Replace with your input entity
  - action: input_number.set_value
    data_template:
      value: "{{ trigger.to_state.attributes.message_id }}"
    target:
      entity_id: input_number.message_id # Replace with your input entity
```

## 示例：发送带格式文本的 send_message

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      title: Example Message
      message: 'Message with *BOLD*, _ITALIC_ and `MONOSPACE` Text'
```

## 示例：带消息标签的 send_message

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      title: Example Message
      message: "Message with tag"
      message_tag: "example_tag"
```

## 示例：禁用网页预览的 send_message

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: >-
        <a href="https://www.home-assistant.io/">HA site</a>
      parse_mode: html
      disable_web_page_preview: true
```

## 示例：发送 send_message 后延迟编辑

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: testing
    response_variable: response
  - delay:
      seconds: 5
  - action: telegram_bot.edit_message
    data:
      message: done testing
      chat_id: "{{ response.chats[0].chat_id }}"
      message_id: "{{ response.chats[0].message_id }}"
```

## 示例：发送 send_message 到群组中的话题

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: "Message to a topic"
      message_thread_id: 123
```

## 示例：send_media_group

以下示例将一张照片和一个视频作为一个相册发送到特定 bot 通知实体的允许聊天。
媒体组必须包含 2 到 10 个项目。要了解动作如何确定聊天，请参阅[发送动作的接收者](#recipients-of-send-actions)。

```yaml
actions:
  - action: telegram_bot.send_media_group
    data:
      entity_id: notify.telegram_bot_chat # Replace with your notify entity
      media:
        - url: https://example/image.jpg
          caption: My album
          media_type: photo
        - url: https://example/video.mp4
          media_type: video
```

## 示例：发送消息并在延迟后删除的自动化

```yaml
alias: telegram send message and delete
actions:
  - action: telegram_bot.send_message
    data:
      message: testing
    response_variable: response
  - delay:
      seconds: 5
  - repeat:
      sequence:
        - action: telegram_bot.delete_message
          data:
            message_id: "{{ repeat.item.message_id }}"
            chat_id: "{{ repeat.item.chat_id }}"
      for_each: "{{ response.chats }}"
```

## 示例：使用草稿消息报告进度的多步骤自动化

```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your Telegram bot event entity
conditions:
  - condition: state
    entity_id: event.bot_update_event # Replace with your Telegram bot event entity
    attribute: text
    state: "Start morning routine"
actions:
  - action: telegram_bot.send_message_draft
    data:
      draft_id: 1
      message: "_Opening shades..._"
      chat_id: "{{ trigger.to_state.attributes.chat_id }}"
      message_thread_id: "{{ trigger.to_state.attributes.message_thread_id }}"
  - action: cover.open_cover
    target:
      entity_id: cover.bedroom
  - action: telegram_bot.send_message_draft
    data:
      draft_id: 1
      message: "_Adjusting thermostat..._"
      chat_id: "{{ trigger.to_state.attributes.chat_id }}"
      message_thread_id: "{{ trigger.to_state.attributes.message_thread_id }}"
  - action: climate.set_temperature
    target:
      entity_id: climate.bedroom
    data:
      temperature: 24
  - action: telegram_bot.send_message
    data:
      message: "Done!"
      chat_id: "{{ trigger.to_state.attributes.chat_id }}"
      message_thread_id: "{{ trigger.to_state.attributes.message_thread_id }}"
```

## 已知限制

以下功能在此集成中不可用：

- 编辑 bot（您可以改为在 Telegram 应用中使用 [@BotFather](https://t.me/botfather) 编辑 bot）
- 所有与支付相关的功能，例如 Telegram Premium、Telegram Star 和 Telegram Gifts
- Telegram Business
- Telegram ADS
- Mini Bot Apps 和 Mini Bot Store
- 通话和直播
- 壁纸和主题

## 故障排除

{% details "发送消息出错：Can't parse entities" %}

当使用 `telegram_bot.send_message` 等发送动作并采用 `markdownv2` 解析模式时，如果 `message` 字段中的用户输入包含格式错误的 Markdown 语法，动作将失败并报 "Can't parse entities" 错误。

您可以执行以下任一步骤来解决此问题：

- 通过配置 Telegram bot 选项或通过动作的 `parse_mode` 数据属性指定，使用 `plain_text` 解析模式。
- 在 `message` 字段中，使用前置的 '\\' 字符转义特殊字符。
- 按照[格式化选项](https://core.telegram.org/bots/api#formatting-options)格式化您的消息。

{% enddetails %}

{% details "Telegram Webhook bot 无法接收更新" %}

如果您的 Telegram bot 无法接收更新（例如，除 `telegram_sent` 之外的所有事件均未触发），请按照以下故障排除步骤操作：

1. 将您的 Telegram bot 重新配置为使用 **Polling** 平台并再次测试，以验证问题是否与 Telegram 和您的 Home Assistant 之间的网络连接有关。
2. 检查您的防火墙规则，确认传入连接未被阻止。
3. 确认您的 webhook URL 是公开且可访问的。

如果问题仍然存在，请参阅 [Webhooks 指南](https://core.telegram.org/bots/webhooks)以获取更详细的故障排除信息。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
