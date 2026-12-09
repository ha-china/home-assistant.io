---
title: "发送通知消息"
action: nfandroidtv.send_message
domain: nfandroidtv
description: "向您的 Android TV 或 Fire TV 发送通知，支持图片、图标以及对话框外观自定义。"
since: "2026.7"
related_actions:
  - notify.send_message
---

**发送通知消息**动作会向安装了 **Notifications for Android TV / Fire TV** 应用的 Android TV 或 Fire TV 发送通知。

{% include actions/ui_header.md %}

要从自动化或脚本中发送通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Notifications for Android TV / Fire TV: Send a notification message**。
6. 在 **目标** 下，选择要发送消息的通知设备（参见[目标](#targets)）。
7. 为通知添加一条消息。
8. _可选_：添加标题、图片、图标或其他设置。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Title:
  description: 通知的标题。
  required: false
Message:
  description: 通知文本。
  required: true
Image:
  description: 显示在通知文本上方的图片。
  required: false
Icon:
  description: 显示为通知图标的图片，位于通知文本左侧。
  required: false
Position:
  description: 通知对话框在屏幕上出现的位置。可选右下、左下、右上、左上或居中。
  required: false
Duration:
  description: 通知保持可见的时间。
  required: false
Interactive:
  description: 交互模式，允许通过遥控器手动关闭通知或展开查看更多详情。
  required: false
Background color:
  description: 通知对话框背景的颜色。可选 <!-- textlint-disable -->grey<!-- textlint-enable -->、black、indigo、green、red、cyan、teal、amber 或 pink。
  required: false
Font size:
  description: 标题和消息文本的大小。可选 small、medium、large 或 maximum。
  required: false
Transparency:
  description: 背景的透明度。可选 0%（不透明）、25%、50%、75% 或 100%（不可见）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nfandroidtv.send_message`。一个基本示例如下：

{% example %}
action: |
  action: nfandroidtv.send_message
  target:
    entity_id: notify.my_tv
  data:
    message: "There is a frog in the garden!"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
title:
  description: >
    通知的标题。
  required: false
  type: string
message:
  description: >
    通知文本。
  required: true
  type: string
image:
  description: >
    显示在通知文本上方的图片。
  required: false
  type: map
icon:
  description: >
    显示为通知图标的图片，位于通知文本左侧。
  required: false
  type: map
position:
  description: >
    通知对话框在屏幕上出现的位置。可选 `bottom-right`、`bottom-left`、`top-right`、`top-left` 或 `center`。
  required: false
  type: string
duration:
  description: >
    通知保持可见的时间。
  required: false
  type: map
interactive:
  description: >
    交互模式，允许通过遥控器手动关闭通知或展开查看更多详情。
  required: false
  type: boolean
  default: false
background_color:
  description: >
    通知对话框背景的颜色。可选 `grey`、`black`、`indigo`、`green`、`red`、`cyan`、`teal`、`amber` 或 `pink`。
  required: false
  type: string
fontsize:
  description: >
    标题和消息文本的大小。可选 `small`、`medium`、`large` 或 `max`。
  required: false
  type: string
transparency:
  description: >
    背景的透明度。可选 `0%`（不透明）、`25%`、`50%`、`75%` 或 `100%`（不可见）。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：发送带有前门摄像头快照的通知

发送一条包含前门摄像头快照的通知。

- **动作**：Notifications for Android TV / Fire TV: Send a notification message
  - **目标**：客厅电视（`notify.living_room_tv`）
  - **消息**：有人在前门
  - **图片**：来自 `camera.front_door` 的快照

{% example %}
action: |
  action: nfandroidtv.send_message
  target:
    entity_id: notify.living_room_tv
  data:
    message: "Someone is at the door"
    image:
      media_content_id: media-source://camera/camera.front_door
      media_content_type: application/vnd.apple.mpegurl
{% endexample %}

### 自动化：启动 Final Fantasy XIV 时向电视发送一次性密码

当您在 PlayStation 主机上启动 Final Fantasy XIV 时，自动将来自 [OTP 传感器](/home-assistant/integrations/otp/) 的一次性密码发送到您的电视，无需拿起其他设备即可轻松登录。

- **触发器**：状态改变，媒体标题变为 `FINAL FANTASY XIV Online`
- **动作**：Notifications for Android TV / Fire TV: Send a notification message
  - **目标**：客厅电视（`notify.living_room_tv`）
  - **标题**：您的一次性密码
  - **消息**：使用 `sensor.otp_final_fantasy_xiv` 当前状态的模板
  - **图标**：来自本地媒体源的 `ffxiv_meteor.png`
  - **字体大小**：Medium
  - **位置**：右下
  - **持续时间**：30 秒
  - **透明度**：75%
  - **背景颜色**：Amber

{% example %}
automation: |
  triggers:
    trigger: state
    entity_id: media_player.playstation_5
    attribute: media_title
    to: FINAL FANTASY XIV Online
  actions:
    action: nfandroidtv.send_message
    target:
      entity_id: notify.living_room_tv
    data:
      title: "Your One-Time Password"
      message: |
        {{ states('sensor.otp_final_fantasy_xiv') }}
      icon:
        media_content_id: media-source://media_source/local/ffxiv_meteor.png
        media_content_type: image/png
      fontsize: medium
      position: bottom-right
      duration:
        seconds: 30
      transparency: 75%
      background_color: amber
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
