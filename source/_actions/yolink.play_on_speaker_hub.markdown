---
title: "在 SpeakerHub 上播放"
action: yolink.play_on_speaker_hub
domain: yolink
description: "将文本转换为语音，并在 YoLink SpeakerHub 上播放。"
---

**YoLink: 在 SpeakerHub 上播放**动作会将文本消息转换为语音，并在 YoLink SpeakerHub 上播放。你可以选择先播放提示音、为此消息设置音量，以及重复播放消息。

{% include actions/ui_header.md %}

要在自动化或脚本中播放消息：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **YoLink: 在 SpeakerHub 上播放**。
6. 选择要在其上播放消息的 **SpeakerHub 设备**。
7. 输入要播放的**文本消息**。
8. 可选：设置**提示音**、**音量**和**重复**次数。
9. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。你需要通过 **SpeakerHub 设备**选项来选择 SpeakerHub。

### 用户界面中的选项

{% options_ui %}
SpeakerHub device:
  description: 要在其上播放消息的 SpeakerHub 设备。
  required: true
Text message:
  description: 要播放的文本消息。
  required: true
Tone:
  description: 在消息之前播放的提示音。
  required: false
Volume:
  description: 仅用于此消息的音量，介于 0 到 15 之间。
  required: false
Repeat:
  description: 消息重复播放的次数，介于 0 到 10 之间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yolink.play_on_speaker_hub`：

{% example %}
action: |
  action: yolink.play_on_speaker_hub
  data:
    target_device: 12a34b56c7d8ef9ghijklm0n1op2345q
    message: "The front door is open"
    tone: "alert"
    repeat: 1
{% endexample %}

这会在所选的 SpeakerHub 上先播放警报提示音，然后播放消息。

### YAML 中的选项

{% options_yaml %}
target_device:
  description: 要在其上播放消息的 SpeakerHub 的设备 ID。
  required: true
  type: string
message:
  description: 要播放的文本消息。
  required: true
  type: string
tone:
  description: >
    在消息之前播放的提示音。可选值为 `emergency`、`alert`、`warn`
    或 `tip`。
  required: false
  type: string
  default: tip
volume:
  description: 仅用于此消息的音量，介于 0 到 15 之间。
  required: false
  type: integer
  default: 8
repeat:
  description: 消息重复播放的次数，介于 0 到 10 之间。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门未关上时发出通知

当前门保持打开超过两分钟时，此自动化会在你的 YoLink SpeakerHub 上播放语音提醒。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **到**：打开
  - **至少持续**：`00:02:00`
- **动作**：YoLink: 在 SpeakerHub 上播放
  - **SpeakerHub 设备**：你的 SpeakerHub
  - **文本消息**：`The front door is open`
  - **提示音**：Alert

{% details "YAML example for announcing an open door" %}

{% example %}
automation: |
  alias: "Announce front door left open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
      for:
        minutes: 2
  actions:
    - action: yolink.play_on_speaker_hub
      data:
        target_device: 12a34b56c7d8ef9ghijklm0n1op2345q
        message: "The front door is open"
        tone: "alert"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
