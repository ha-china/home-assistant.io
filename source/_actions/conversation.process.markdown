---
title: "处理对话"
action: conversation.process
domain: conversation
response: optional
description: "将文本发送给对话代理进行处理。"
related_actions:
  - conversation.reload
---

**处理对话**动作会将一行文本发送给对话代理（conversation agent），由它进行解析并执行操作，就像对您的助手说出或输入一条命令一样。

当您设置中的其他部分产生了希望 Home Assistant 执行的文本时，这会非常有用。例如，您可以将从聊天集成收到的消息转发给您的助手，或者用模板构建一句话来驱动自动化。

{% include actions/ui_header.md %}

要从自动化或脚本中向对话代理发送文本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **处理对话**。
6. 输入要处理的 **文本**。可选地，选择一个 **代理**、一种 **语言** 和一个 **对话 ID**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Text:
  description: 要发送给对话代理的文本。
  required: true
Agent:
  description: 用于处理您请求的对话代理。对话代理是您助手的大脑，它负责处理传入的文本。留空时将使用默认代理。
  required: false
Language:
  description: 文本的语言。留空时将使用服务器语言。
  required: false
Conversation ID:
  description: 新对话或之前对话的 ID。提供之前的 ID 可以继续该对话，提供新的 ID 则开始一个全新对话。关于对话持续多长时间以及谁可以继续对话，请参阅[须知](#good-to-know)。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `conversation.process`。一个基本示例如下：

{% example %}
action: |
  action: conversation.process
  data:
    text: "Turn on the kitchen lights"
{% endexample %}

这会将文本发送给默认的对话代理，由它执行操作。

### YAML 中的选项

{% options_yaml %}
text:
  description: >
    要发送给对话代理的文本。
  required: true
  type: string
agent_id:
  description: >
    用于处理您请求的对话代理。对话代理是您助手的大脑，它负责
    处理传入的文本。留空时将使用默认代理。
  required: false
  type: string
language:
  description: >
    文本的语言。留空时将使用服务器语言。
  required: false
  type: string
conversation_id:
  description: >
    新对话或之前对话的 ID。提供之前的 ID 可以继续该对话，
    提供新的 ID 则开始一个全新对话。关于对话持续多长时间以及
    谁可以继续对话，请参阅[须知](#good-to-know)。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

当您将结果存储在响应变量中时，此动作会返回对话代理的响应，包括语音回复和意图的结果。该响应的结构与 [`/api/conversation/process` API](https://contributors.home-assistant.io/core/internals/conversation-api/#the-response) 相同。

回复文本随后可通过 `{{ agent_response.response.speech.plain.speech }}` 获取。下面的自动化展示了如何捕获此回复并将其发送回聊天。

## 须知

- 对话在 5 分钟无活动后结束。之后，使用相同的对话 ID 将开始一个新对话。
- 如果您在登录自己账户的情况下开始对话，则只有您的账户可以继续该对话。
- 如果对话由自动化启动，则任何自动化都可以继续它，但您的账户不能。
- 如果您自己启动脚本，它算作您的账户；如果由自动化启动，则算作自动化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：用您的助手回复聊天消息

当来自聊天集成的消息到达时，将其文本转发给对话代理，然后将代理的语音回复发送回聊天。这可以在单个自动化中处理消息并使用响应。

- **触发器**：收到手动事件
  - **事件类型**：`chat_message_received`
- **动作**：处理对话
  - **文本**：`{{ trigger.event.data.message }}`
  - **响应变量**：`agent_response`
- **动作**：发送通知消息
  - **目标**：My chat
  - **消息**：`{{ agent_response.response.speech.plain.speech }}`

{% details "YAML example for replying to a received message" %}

{% example %}
automation: |
  alias: "Reply to received chat message"
  triggers:
    - trigger: event
      event_type: chat_message_received
  actions:
    - action: conversation.process
      data:
        text: "{{ trigger.event.data.message }}"
      response_variable: agent_response
    - action: notify.send_message
      target:
        entity_id: notify.my_chat
      data:
        message: "{{ agent_response.response.speech.plain.speech }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
