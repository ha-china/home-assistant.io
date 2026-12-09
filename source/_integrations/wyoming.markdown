---
description: 将远程语音服务连接到 Home Assistant。
ha_release: '2023.5'
ha_domain: wyoming
---

**Wyoming** {% term integration %} 集成使用[小型协议](https://github.com/rhasspy/rhasspy3/blob/master/docs/wyoming.md)将外部语音服务连接到 Home Assistant。这使 [Assist](/home-assistant/voice_control/) 能够使用多种本地[语音转文本](/home-assistant/integrations/stt/)、[文本转语音](/home-assistant/integrations/tts/)和[唤醒词检测](/home-assistant/integrations/wake_word/)系统，例如：

- Speech-to-Phrase {% my supervisor_addon badge addon="core_speech-to-phrase" %}
- Whisper {% my supervisor_addon badge addon="core_whisper" %}
- Piper {% my supervisor_addon badge addon="core_piper" %}
- openWakeWord {% my supervisor_addon badge addon="core_openwakeword" %}

## 安装本地语音管道

Home Assistant 的 Wyoming、Piper 和 Whisper 应用（以前称为附加组件（add-on））用于创建完全本地的语音管道。要了解如何操作，请按照[安装本地语音管道](/home-assistant/voice_control/voice_remote_local_assistant/)中的步骤进行。

## 连接外部 Wyoming 服务

Wyoming 服务可以在本地网络中的另一台设备上运行。这对于资源密集型服务（如 Whisper）非常有用，可以让语音转文本处理在更强大的计算机上运行，而 Home Assistant 运行在另一台设备上。

要连接运行在另一台设备上的服务，请添加 **Wyoming Protocol** 集成，并输入该 Wyoming 服务的主机名或 IP 地址和端口。

{% include integrations/config_flow.md %}
