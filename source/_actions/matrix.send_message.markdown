---
title: "发送消息"
action: matrix.send_message
domain: matrix
description: "向一个或多个 Matrix 房间发送消息。"
related_actions:
  - matrix.react
---

使用此动作向一个或多个 Matrix 房间发送消息，例如发布通知或分享图片。

{% include actions/ui_header.md %}

要从自动化或脚本中发送 Matrix 消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Matrix: 发送消息**。
6. 输入 **消息** 和目标房间。可选地，在 **数据** 下设置额外选项。
7. 选择 **保存**。

此动作不支持动作目标。在用户界面中，您需要在 **目标** 字段中设置房间，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Message:
  description: 要发送的消息。
  required: true
Target:
  description: 接收消息的一个或多个房间。
  required: true
Data:
  description: "消息的额外选项。支持 images（要附加的图片路径列表）、format（text 或 html，默认为 text）以及 thread_id（父消息的 ID，用于将此回复归入该话题）。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `matrix.send_message`：

{% example %}
action: |
  action: matrix.send_message
  data:
    message: "My cool message"
    target:
      - "#hasstest:matrix.org"
    data:
      images:
        - "/path/to/picture.jpg"
      format: html
      thread_id: "$-abcdeghij_klmnopqrstuvwxyz123"
{% endexample %}

这会向 `#hasstest:matrix.org` 房间发送一条带有附加图片的消息。

### YAML 中的选项

{% options_yaml %}
message:
  description: 要发送的消息。
  required: true
  type: string
target:
  description: 接收消息的一个或多个房间。
  required: true
  type: list
data:
  description: "消息的额外选项。支持 images（要附加的图片路径列表）、format（text 或 html，默认为 text）以及 thread_id（父消息的 ID，用于将此回复归入该话题）。"
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

如果消息中出现了 `@room` 但没有产生提醒，请参阅 [房间提及](/home-assistant/integrations/matrix/#room-mentions) 以了解该集成的限制以及需要检查的通知设置。

{% include actions/related.md %}
