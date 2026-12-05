---
title: "React"
action: matrix.react
domain: matrix
description: "向 Matrix 房间中的消息发送回应。"
related_actions:
  - matrix.send_message
---

使用此动作向 Matrix 房间中的消息发送回应，例如用 👍 确认一条消息。

{% include actions/ui_header.md %}

要从自动化或脚本中对 Matrix 消息进行回应：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Matrix: React**。
6. 输入 **Reaction**、**Room** 以及要回应的 **Message ID**。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Reaction:
  description: 要发送的回应。
  required: true
Room:
  description: 要发送回应到的房间。
  required: true
Message ID:
  description: 要回应的消息的 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `matrix.react`：

{% example %}
action: |
  action: matrix.react
  data:
    reaction: "✅"
    room: "#hasstest:matrix.org"
    message_id: "$-abcdeghij_klmnopqrstuvwxyz123"
{% endexample %}

这会为给定的消息添加一个 ✅ 回应。

### YAML 中的选项

{% options_yaml %}
reaction:
  description: 要发送的回应。
  required: true
  type: string
room:
  description: 要发送回应到的房间。
  required: true
  type: string
message_id:
  description: 要回应的消息的 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 谨记

- 回应不一定是表情符号。它可以是任何有效的字符串，但表情符号是典型的用法。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
