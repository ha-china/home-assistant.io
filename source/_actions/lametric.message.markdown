---
title: "显示消息"
action: lametric.message
domain: lametric
description: "在 LaMetric 设备上显示一条消息，可附带图标。"
related_actions:
  - lametric.chart
---

**LaMetric: Display a message** 动作会在您的 LaMetric 设备上显示一条简短的文字消息。您可以为消息添加图标或动画，并同时播放声音。

{% include actions/ui_header.md %}

要在自动化或脚本中显示消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LaMetric: Display a message**。
6. 选择要在其上显示消息的 LaMetric 设备。
7. 在 **消息** 字段中输入要显示的文字。
8. _可选_：添加图标、声音、声音重复次数、循环次数、图标类型和优先级。
9. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要在其上显示消息的 LaMetric 设备。
Message:
  description: 要显示的消息。
Icon ID:
  description: "要显示的图标或动画的 ID 编号。完整的图标列表及其 ID 请见 [developer.lametric.com/icons](https://developer.lametric.com/icons)。"
  required: false
Sound:
  description: "要播放的通知声音。完整列表请参见 [通知声音](/home-assistant/integrations/lametric/#notification-sounds)。"
  required: false
Custom sound:
  description: "用于替代内置声音播放的 MP3 文件：从您的媒体中选择一个，或输入其 URL。如果同时选择了声音，则在无法获取该文件时播放所选声音。"
  required: false
Cycles:
  description: "消息显示的次数。设置为 0 可让消息一直显示在屏幕上，直到被关闭。"
  required: false
Icon type:
  description: "要显示的图标类型，表示通知的性质。可选值为 none、info 或 alert。"
  required: false
Priority:
  description: "通知的优先级。当设备运行在屏幕保护模式或信息亭模式时，仅接受 critical（紧急）通知。可选值为 info、warning 或 critical。"
  required: false
Repeat:
  description: "随消息播放声音的次数。设置为 0 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lametric.message`。一个基本示例如下：

{% example %}
action: |
  action: lametric.message
  data:
    device_id: 1234567890abcdef1234567890abcdef
    message: "Hello there!"
{% endexample %}

这会在具有给定 ID 的 LaMetric 设备上显示文字 "Hello there!"。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要在其上显示消息的 LaMetric 设备的 ID。
  required: true
  type: string
message:
  description: >
    要显示的消息。
  required: true
  type: string
icon:
  description: >
    要显示的图标或动画的 ID 编号。完整的图标列表及其 ID 请见 [developer.lametric.com/icons](https://developer.lametric.com/icons)。
  required: false
  type: string
sound:
  description: >
    要播放的通知声音。完整列表请参见 [通知声音](/home-assistant/integrations/lametric/#notification-sounds)。
  required: false
  type: string
sound_url:
  description: >
    用于替代内置声音播放的 MP3 文件：可以是 Home Assistant 中某个文件的媒体源 ID，或该文件的 URL。如果同时设置了 `sound`，则在无法获取该文件时播放该声音。设备会自行获取文件，因此设备必须能够在网络上访问 Home Assistant 或该 URL。
  required: false
  type: string
cycles:
  description: >
    消息显示的次数。设置为 `0` 可让消息一直显示在屏幕上，直到被关闭。
  required: false
  type: integer
  default: 1
icon_type:
  description: >
    要显示的图标类型，表示通知的性质。可选值为 `none`、`info` 或 `alert`。
  required: false
  type: string
  default: none
priority:
  description: >
    通知的优先级。当设备运行在屏幕保护模式或信息亭模式时，仅接受 `critical`（紧急）通知。可选值为 `info`、`warning` 或 `critical`。
  required: false
  type: string
  default: info
repeat:
  description: >
    随消息播放声音的次数。设置为 `0` 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。
  required: false
  type: integer
  default: 1
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
