---
title: "发布通知"
action: ntfy.publish
domain: ntfy
description: "向 ntfy 主题发布一条通知。可选地通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。"
since: "2025.10"
related_actions:
  - notify.send_message
  - ntfy.clear
  - ntfy.delete
---

**ntfy: 发布通知**动作会向 **ntfy** 主题发布一条通知消息。

通过 **ntfy: 发布通知**动作，您可以充分利用 **ntfy** 服务的各项功能。您可以通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。

{% include actions/ui_header.md %}

要从自动化或脚本中发送通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **ntfy: 发布通知**。
6. 在 **目标** 下，选择您想要通知的主题（参见[目标](#targets)）。
7. _可选_：自定义消息优先级、添加表情符号，或添加 URL、附件和操作按钮等交互元素。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Title:
  description: 通知消息的标题。
  required: false
Message:
  description: 您的通知消息。如果未提供值，则默认为字符串 `triggered`。
  required: false
Format as Markdown:
  description: 为消息正文启用 Markdown 格式。语法详情请参阅 [Markdown 指南](https://www.markdownguide.org/basic-syntax/)。
  required: false
Tags/Emojis:
  description: 为通知添加标签或表情符号。表情符号（使用 `smile` 等短代码）将显示在通知标题或消息中。其他标签将显示在通知内容下方。
  required: false
Message priority:
  description: 所有消息都有一个优先级，它根据配置的振动模式、通知声音以及在通知栏或弹出窗口中的可见性，决定您的手机通知您的紧急程度。
  required: false
Click URL:
  description: 点击通知时打开的 URL。
  required: false
Delay delivery:
  description: 设置消息发送的延迟。最小延迟为 10 秒，最大为 3 天。
  required: false
Attachment URL:
  description: 通过 URL 附加图片或其他文件。
  required: false
Attach local file:
  description: 通过从本地文件、摄像头、文本转语音或图片媒体来源上传来附加图片或其他文件。选择摄像头实体（entity）时，将捕获当前视图的快照并附加到通知中。
  required: false
Attachment filename:
  description: 为附件指定自定义文件名，包括文件扩展名（例如 `snapshot.jpg`）。如果未提供，文件名默认为 _attachment_（例如 `attachment.jpg`）。
  required: false
Forward to email:
  description: 指定转发通知的地址，例如 `mail@example.com`。
  required: false
Phone call:
  description: 用于拨打电话并使用文本转语音朗读消息的电话号码。需要 ntfy Pro 并事先验证电话号码。
  required: false
Icon URL:
  description: 包含一个将显示在通知文本旁边的图标。仅支持 JPEG 和 PNG 图片。
  required: false
Action buttons:
  description: 最多可以在通知下方添加三个操作按钮（**[打开网站/应用](#open-a-website-or-app)**、**[发送 Android 广播](#send-android-broadcast)**、**[发送 HTTP 请求](#send-http-request)** 或 **[复制到剪贴板](#copy-to-clipboard)**）。当点击或轻点相应按钮时，操作将被执行。
  required: false
Sequence ID:
  description: 输入消息或序列 ID 以更新现有通知，或指定一个序列 ID 以便稍后在更新、清除（标记为已读并关闭）或删除通知时引用。
  required: false
{% endoptions_ui %}

{% note %}

所有参数都是可选的。如果 **message** 留空，通知将使用默认文本：`triggered`。如果未指定 **priority**，将使用默认优先级（3）。

{% endnote %}

{% tip %}

查看[表情符号参考](https://docs.ntfy.sh/emojis/)以获取受支持的表情符号短代码完整列表。

{% endtip %}

#### 操作按钮选项

##### 打开网站或应用

{% options_ui %}
Action type:
  description: 选择 **打开网站/应用**，以便在点击或轻点按钮时打开网站或应用。
  required: true
Label:
  description: 通知中操作按钮的标签。
  required: true
URL:
  description: 轻点操作时打开的 URL。
  required: true
Clear:
  description: 轻点操作按钮后清除通知。
  required: false
{% endoptions_ui %}

##### 发送 HTTP 请求

{% options_ui %}
Action type:
  description: 选择 **发送 HTTP 请求**，以便在点击或轻点按钮时发送 HTTP 请求。
  required: true
Label:
  description: 通知中操作按钮的标签。
  required: true
URL:
  description: HTTP 请求将发送到的 URL。
  required: true
HTTP method:
  description: 请求使用的 HTTP 方法，默认为 `POST`。
  required: false
HTTP headers:
  description: 请求中传递的 HTTP 标头（键值对）。
  required: false
HTTP body:
  description: 在 HTTP 正文中发送的有效载荷。
  required: false
Clear:
  description: 轻点操作按钮后清除通知。
  required: false
{% endoptions_ui %}

##### 发送 Android 广播

{% options_ui %}
Action type:
  description: 选择 **发送 Android 广播**，以便在点击或轻点按钮时发送 Android 广播 intent。
  required: true
Label:
  description: 通知中操作按钮的标签。
  required: true
Intent:
  description: Android intent 名称。默认为 `io.heckel.ntfy.USER_ACTION`。
  required: false
Intent extras:
  description: Android intent 附加数据（键值对）。
  required: false
Clear:
  description: 轻点操作按钮后清除通知。
  required: false
{% endoptions_ui %}

##### 复制到剪贴板

{% options_ui %}
Action type:
  description: 选择 **复制到剪贴板**，以便在点击或轻点按钮时将给定值复制到剪贴板。
  required: true
Label:
  description: 通知中操作按钮的标签。
  required: true
Value:
  description: 要复制到剪贴板的值。
  required: true
Clear:
  description: 轻点操作按钮后清除通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `ntfy.publish`。一个基本示例如下：

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
{% endexample %}

这会向主题 `mytopic` 发送一条内容为 `triggered` 的通知。

### YAML 中的选项

{% options_yaml %}
title:
  description: >
    通知消息的标题。
  required: false
  type: string
message:
  description: >
    您的通知消息。如果未提供值，则默认为字符串 `triggered`。
  required: false
  type: string
markdown:
  description: >
    设置为 true 以启用消息正文的 Markdown 格式。
  required: false
  type: boolean
  default: false
tags:
  description: >
    为通知添加标签或表情符号。表示标签或表情符号代码的字符串列表。
  required: false
  type: list
priority:
  description: >
    通知的优先级（1 = 最低，2 = 低，3 = 默认，4 = 高，5 = 最高）。
  required: false
  type: integer
click:
  description: >
    点击通知时打开的 URL。
  required: false
  type: string
delay:
  description: >
    设置消息发送的延迟。最小延迟为 10 秒，最大延迟为 3 天。
  required: false
  type: map
attach:
  description: >
    通过 URL 附加图片或其他文件。
  required: false
  type: string
attach_file:
  description: >
    通过从本地文件、摄像头、文本转语音或图片媒体来源上传来附加图片或其他文件。选择摄像头实体（entity）时，将捕获当前视图的快照并附加到通知中。
  required: false
  type: map
filename:
  description: >
    附件的自定义文件名，包括文件扩展名。
  required: false
  type: string
email:
  description: >
    转发通知的电子邮件地址。
  required: false
  type: string
call:
  description: >
    用于拨打电话并使用文本转语音朗读消息的电话号码。
  required: false
  type: string
icon:
  description: >
    将显示在通知文本旁边的图标的 URL。
  required: false
  type: string
actions:
  description: >
    最多可以在通知下方添加三个操作按钮（**[`view`](#action-view)**、**[`broadcast`](#action-broadcast)**、**[`http`](#action-http)** 或 **[`copy`](#action-copy)**）。当点击或轻点相应按钮时，操作将被执行。
  required: false
  type: list
sequence_id:
  description: >
    用于更新现有通知的消息或序列 ID，或稍后在更新、清除或删除通知时引用的序列 ID。
  required: false
  type: string
{% endoptions_yaml %}

#### YAML 中的操作按钮选项

##### 动作 `view`

{% options_yaml %}
type:
  description: >
    输入 `view` 以在点击或轻点按钮时打开网站或应用。
  required: true
  type: string
label:
  description: >
    通知中操作按钮的标签。
  required: true
  type: string
url:
  description: >
    通知中操作按钮的标签。
  required: true
  type: string
clear:
  description: >
    轻点操作按钮后清除通知。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

##### 动作 `http`

{% options_yaml %}
type:
  description: >
    输入 `http` 以在点击或轻点按钮时发送 HTTP 请求。
  required: true
  type: string
label:
  description: >
    通知中操作按钮的标签。
  required: true
  type: string
url:
  description: >
    HTTP 请求将发送到的 URL。
  required: true
  type: string
method:
  description: >
    请求使用的 HTTP 方法，默认为 `POST`。
  required: false
  type: string
headers:
  description: >
    随 HTTP 请求一起发送的附加 HTTP 标头（键值对）。
  required: false
  type: map
body:
  description: >
    HTTP 的正文。
  required: false
  type: string
clear:
  description: >
    轻点操作按钮后清除通知。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

##### 动作 `broadcast`

{% options_yaml %}
type:
  description: >
    输入 `broadcast` 以在点击或轻点按钮时发送 Android 广播 intent。
  required: true
  type: string
label:
  description: >
    通知中操作按钮的标签。
  required: true
  type: string
intent:
  description: >
    触发 `broadcast` 动作时发送的 Android intent。默认为 `io.heckel.ntfy.USER_ACTION`。
  required: false
  type: string
extras:
  description: >
    以键值对形式包含在 intent 中的附加数据。
  required: false
  type: map
clear:
  description: >
    轻点操作按钮后清除通知。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

##### 动作 `copy`

{% options_yaml %}
type:
  description: >
    输入 `copy` 以在点击或轻点按钮时将给定值复制到剪贴板。
  required: true
  type: string
label:
  description: >
    通知中操作按钮的标签。
  required: true
  type: string
value:
  description: >
    要复制到剪贴板的值。
  required: true
  type: string
clear:
  description: >
    轻点操作按钮后清除通知。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：发送带有摄像头快照的通知

您可以发送带有摄像头快照的通知，例如当有人按门铃时。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **标题**：`Someone is at the door`
  - **附加本地文件**：在媒体选择器中选择 Demo 摄像头（`camera.demo_camera`）
  - **附件文件名**：`camera-snapshot.jpg`
  - **标签/表情符号**：`bellhop_bell`

{% details "带有摄像头快照的通知的 YAML 示例" %}

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    title: Someone is at the door
    attach_file:
      media_content_id: media-source://camera/camera.demo_camera
      media_content_type: application/vnd.apple.mpegurl
    filename: camera-snapshot.jpg
    tags:
      - bellhop_bell
{% endexample %}

{% enddetails %}

### 动作：发送“死人开关”通知

此动作发送一条仅在指定延迟后才会送达的通知，充当所谓的“死人开关”（dead man's switch）。

要重置计时器（例如，在每日成功签到后），您必须再次发送该通知。这会取消之前安排的通知，并开始新的 24 小时倒计时。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **标题**：`Dead Man's Switch Activated`
  - **消息**：`I haven't checked in for 24 hours. Please check on me.`
  - **消息优先级**：最高
  - **延迟发送**：`24:00:00`
  - **序列 ID**：`dead-mans-switch-check-in`
  - **标签/表情符号**：`warning`、`skull`

{% details "死人开关的 YAML 示例" %}

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    title: "Dead Man's Switch Activated"
    message: "I haven't checked in for 24 hours. Please check on me."
    priority: 5
    delay:
      hours: 24
    sequence_id: "dead-mans-switch-check-in"
    tags:
      - warning
      - skull
{% endexample %}

{% enddetails %}

### 动作：发送打开 URL 的通知

此动作发送一条带有操作按钮的通知，轻点该按钮时会打开特定 URL。例如，您可以发送一条警报，其中包含指向相关仪表盘或摄像头画面的直接链接。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **消息**：`The garage door has been open for 10 minutes.`
  - **操作按钮**：
    - **动作类型**：打开网站/应用
    - **标签**：`View Garage Camera`
    - 启用 **清除通知**
    - **URL**：`http://homeassistant.local/lovelace/garage`

{% details "带有打开 URL 按钮的通知的 YAML 示例" %}

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    message: "The garage door has been open for 10 minutes."
    actions:
      - type: view
        label: "View Garage Camera"
        url: "http://homeassistant.local/lovelace/garage"
        clear: true
{% endexample %}

{% enddetails %}

### 动作：发送触发 webhook 的通知

此动作发送一条可以通过 HTTP 请求触发 webhook 或其他自动化的通知。例如，您可以创建一个“派对模式”按钮，轻点该按钮时，告诉 Home Assistant 运行一个脚本。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **消息**：`The party is starting!`
  - **操作按钮**：
    - **动作类型**：发送 HTTP 请求
    - **标签**：`Start Party Mode`
    - **URL**：`http://homeassistant.local/api/webhook/party-mode-webhook`
    - **HTTP 方法**：POST

{% details "带有触发 webhook 按钮的通知的 YAML 示例" %}

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    message: "The party is starting!"
    actions:
      - type: http
        label: "Start Party Mode"
        url: "http://homeassistant.local/api/webhook/party-mode-webhook"
        method: "POST"
{% endexample %}

{% enddetails %}

### 动作：发送复制文本到剪贴板的通知

此动作发送一条允许您将值复制到剪贴板的通知。这对于共享临时信息（如访客 Wi-Fi 密码或访问码）非常有用。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **标题**：`Guest Wi-Fi Password`
  - **消息**：`Here is the guest Wi-Fi password for today.`
  - **操作按钮**：
    - **动作类型**：复制到剪贴板
    - **标签**：`Copy Password`
    - **值**：`GuestPass1234!`

{% details "带有复制到剪贴板按钮的通知的 YAML 示例" %}

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    title: "Guest Wi-Fi Password"
    message: "Here is the guest Wi-Fi password for today."
    actions:
      - type: copy
        label: "Copy Password"
        value: "GuestPass1234!"
{% endexample %}

{% enddetails %}

### 动作：发送开始睡眠追踪的通知

此动作发送一条可以触发 Android 广播 intent 的通知，以在 Sleep as Android 中开始睡眠追踪。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **消息**：`Time for bed?`
  - **操作按钮**：
    - **动作类型**：发送 Android 广播
    - **标签**：`Start sleep tracking`
    - **Intent**：`com.urbandroid.sleep.START_SLEEP_TRACK`

{% details "带有触发 Android 广播按钮的通知的 YAML 示例" %}

{% example %}
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    message: "Time for bed?"
    actions:
      - type: broadcast
        label: "Start sleep tracking"
        intent: "com.urbandroid.sleep.START_SLEEP_TRACK"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
