---
title: "发送消息"
action: smtp.send_message
domain: smtp
description: "发送电子邮件通知。可选择使用 HTML 格式，并包含内嵌图片或附加图片及其他文件。"
since: "2026.8"
related_actions:
  - notify.send_message
---

**SMTP: 发送消息** 动作会发送一封电子邮件通知。你可以使用纯文本或 HTML 内容，在 HTML 正文中内嵌图片，并附加图片或其他文件。

{% include actions/ui_header.md %}

要从自动化或脚本中发送通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **SMTP: 发送消息**。
6. 在 **目标** 下，选择要向其发送消息的通知设备（参见[目标](#targets)）。
7. 在 **消息** 中，输入通知的消息内容。
8. _可选_：在 **标题** 中输入消息主题，在 **HTML 消息** 中添加 HTML 内容，或在 **附件** 中附加文件。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Title:
  description: 电子邮件通知的主题。
  required: false
Message:
  description: 电子邮件通知的纯文本消息正文。
  required: true
HTML message:
  description: 电子邮件通知的 HTML 正文。使用 HTML 可以创建带有格式、图片、链接、表格和自定义样式的富文本邮件内容。
  required: false
Attachments:
  description: 从摄像头、图片、TTS 或本地媒体源附加图片或其他文件。选择摄像头实体时，将捕获当前视图的快照并附加到电子邮件中。
  required: false
Priority:
  description: 电子邮件通知的优先级。可能的值为 **lowest**、**low**、**normal**、**high** 和 **highest**。对此设置的支持因电子邮件客户端而异。
  required: false
{% endoptions_ui %}

#### 附件选项

附件在 **附件** 字段中配置。每一项支持：

{% options_ui %}
Media source:
  description: 选择要附加到电子邮件中的摄像头、图片、TTS 或本地媒体源。如果选择了摄像头源，则在发送电子邮件时会捕获其当前视图的快照。
  required: true
Filename:
  description: 指定附件的文件名。对于摄像头、图片和 TTS 媒体源，此项为必填；对于本地媒体源，此项为可选。
  required: false
Content-ID:
  description: 用于将此图片直接嵌入 HTML 邮件正文中的唯一标识符。
  required: false
{% endoptions_ui %}

<br>

{% tip %}

要将附件嵌入 HTML 正文，请为其分配一个 **Content-ID**，并使用 `cid:` URL 方案进行引用。例如，要嵌入一张图片：

```html
<img src="cid:bird_feeder_snapshot">
```

`cid:` 后面的值必须与附件的 **Content-ID** 匹配。

{% endtip %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `smtp.send_message`。一个基本示例如下：

{% example %}

action: |
  action: smtp.send_message
  target:
    entity_id: notify.recipient
  data:
    title: "Reminder"
    message: "Have you considered frogs?"

{% endexample %}

### YAML 中的选项

{% options_yaml %}
title:
  description: >
    电子邮件通知的主题。
  required: false
  type: string
message:
  description: >
    电子邮件通知的纯文本消息正文。
  required: true
  type: string
html:
  description: >
    电子邮件通知的 HTML 正文。使用 HTML 可以创建带有格式、图片、链接、表格和自定义样式的富文本邮件内容。
  required: false
  type: string
attachments:
  description: >
    从摄像头、图片、TTS 或本地媒体源附加图片或其他文件。选择摄像头实体时，将捕获当前视图的快照并附加到电子邮件中。
  required: false
  type: list
priority:
  description: >
    电子邮件通知的优先级。可能的值为 `lowest`、`low`、`normal`、`high` 和 `highest`。对此设置的支持因电子邮件客户端而异。
  required: false
  type: string
{% endoptions_yaml %}

#### YAML 中的附件选项

附件在 `attachments` 字段中配置。每一项支持：

{% options_yaml %}
media_source:
  description: >
    选择要附加到电子邮件中的摄像头、图片、TTS 或本地媒体源。如果选择了摄像头源，则在发送电子邮件时会捕获其当前视图的快照。
  required: true
  type: map
filename:
  description: >
    指定附件的文件名。对于摄像头、图片和 TTS 媒体源，此项为必填；对于本地媒体源，此项为可选。
  required: false
  type: string
content_id:
  description: >
    用于将此图片直接嵌入 HTML 邮件正文中的唯一标识符。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：发送带有内嵌摄像头快照的喂鸟器活动通知

当喂鸟器检测到移动时，发送一封电子邮件通知，其中最新的摄像头快照内嵌在 HTML 消息中。

- **触发器**：检测到移动（`motion.detected`）
- **动作**：SMTP: 发送消息（`smtp.send_message`）
  - **目标**：接收者（`notify.recipient`）

{% example %}
automation: |
  alias: "Email bird feeder motion snapshot"
  triggers:
    - trigger: motion.detected
      target:
        entity_id: binary_sensor.bird_feeder
  actions:
    - action: smtp.send_message
      target:
        entity_id: notify.recipient
      data:
        title: "🐦️ Bird feeder activity detected"
        message: "Motion was detected at the bird feeder."
        html: |
            <html>
              <body>
                <h2>🐦️ Bird feeder activity detected</h2>
                <p>Motion was detected at the bird feeder. See the captured snapshot below.</p>
                <img src="cid:bird_feeder_snapshot" alt="Bird feeder snapshot">
              </body>
            </html>
        attachments:
            - media_source:
                media_content_id: media-source://camera/camera.bird_feeder
                media_content_type: image/jpeg
              filename: bird_feeder_snapshot.jpg
              content_id: bird_feeder_snapshot
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
