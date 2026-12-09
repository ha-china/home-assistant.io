---
title: "发送文本命令"
action: google_assistant_sdk.send_text_command
domain: google_assistant_sdk
response: optional
description: "将命令作为文本查询发送给 Google Assistant。"
---

**Google Assistant SDK：发送文本命令** 动作将一个或多个命令作为文本查询发送给 Google Assistant，就像您大声说出这些命令一样。这让您可以使用 Home Assistant 中原本不可用的 Google Assistant 功能，例如控制仅与您的 Google 账号关联的设备。

您可以选择让 Google Assistant 的口头回复在媒体播放器上播放，这对于回答问题的命令很有用，例如让它讲个笑话或查询天气。

{% include actions/ui_header.md %}

要从自动化或脚本发送文本命令：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Assistant SDK: Send text command**。
6. 输入要发送的 **Command**，并可选地选择一个 **Media player entity** 来播放音频回复。
7. 选择 **Save**。

此动作不支持目标。在界面中，系统不会提示您选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Command:
  description: 要发送给 Google Assistant 的一个或多个命令。
  required: true
Media player entity:
  description: 用于播放 Google Assistant 音频回复的一个或多个媒体播放器实体。这不会将命令本身定向到该设备。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `google_assistant_sdk.send_text_command`。一个基本示例如下所示：

{% example %}
action: |
  action: google_assistant_sdk.send_text_command
  data:
    command: "turn off kitchen TV"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
command:
  description: >
    要发送给 Google Assistant 的一个或多个命令。
  required: true
  type: string
media_player:
  description: >
    用于播放 Google Assistant 音频回复的一个或多个媒体播放器实体。
    这不会将命令本身定向到该设备。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

## 须知

- 要控制特定设备，例如将摄像头画面串流到电视，请在文本命令本身中包含设备的名称（以 Google Assistant 所识别的方式）。**Media player entity** 选项仅用于播放音频回复，不会引导命令。
- 您可以在同一对话上下文中发送多个命令，这对于需要后续操作的命令很有用，例如解锁需要 PIN 的门或打开需要 PIN 的窗帘。
- 此动作可以选择返回 Google Assistant 的响应。将它们存储在[响应变量](/home-assistant/docs/automation/action/#action-response-data)中，以便稍后在自动化或脚本中使用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 在扬声器上播放笑话

让 Google Assistant 讲一个笑话，并在客厅扬声器上播放口头回复。

{% details "在扬声器上播放笑话的 YAML 示例" %}

{% example %}
action: |
  action: google_assistant_sdk.send_text_command
  data:
    command: "tell me a joke"
    media_player: media_player.living_room_speaker
{% endexample %}

{% enddetails %}

### 在一次对话中发送多个命令

在同一对话上下文中发送一系列命令，例如打开需要 PIN 的车库门。

{% details "发送多个命令的 YAML 示例" %}

{% example %}
action: |
  action: google_assistant_sdk.send_text_command
  data:
    command:
      - "open the garage door"
      - "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
