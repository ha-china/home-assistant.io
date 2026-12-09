---
title: "启用唤醒词"
---

本教程介绍如何在 Home Assistant 中*启用*唤醒词，并不介绍如何*使用*它。

要在 openWakeWord 中*使用*唤醒词，您需要一个带有麦克风的语音卫星设备（voice satellite）。该卫星设备会采集音频并将其流式传输到 Home Assistant，由 openWakeWord 检测所配置的唤醒词。

一个低成本的选择是 [M5Stack ATOM Echo Development Kit](https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit)。要完成设置，请按照[$13 语音助手 for Home Assistant](/home-assistant/voice_control/thirteen-usd-voice-remote/)操作。如果您想使用连接到 Linux 计算机的麦克风，实验性的 [Linux-Voice-Assistant](https://github.com/OHF-Voice/linux-voice-assistant) 可以将其变成语音卫星设备。在 Home Assistant Operating System 主机上，实验性的 [Assist Satellite app](https://github.com/OHF-Voice/apps/tree/main/assist_satellite) 提供相同的功能。更多信息请参阅[语音卫星设备选项](/home-assistant/voice_control/#expand-and-experiment)。请注意，Home Assistant Voice Preview Edition 目前不支持自定义唤醒词。

## 启用唤醒词

启用唤醒词包括 2 个步骤：

1. 安装 **openWakeWord** 应用（app，以前称为加载项（add-on））。
2. 为特定的语音助手启用唤醒词。

### 前提条件

- Home Assistant 2023.10 或更高版本，且使用 Home Assistant Operating System 安装
- [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的[本地 Assist 管道](/home-assistant/voice_control/voice_remote_local_assistant)

### 安装 openWakeWord 应用

1. 前往 {% my supervisor_addon addon="core_openwakeword" title="**Settings** > **Apps** > **openWakeWord**" %} 并选择 **Install**。
2. **Start** 该应用。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 在 **Discovered** 下，您现在应该能看到 **Wyoming** 集成的 **openWakeWord** 组件。
   - 选择 **Configure** 和 **Submit**。
   - 结果：您已成功安装 **openWakeWord** 应用和 **Wyoming** 集成。

### 为您的语音助手启用唤醒词

1. 前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}
2. 选择助手：
   - 要为现有助手启用唤醒词，请选择该助手并继续执行步骤 6。
   - 要创建新助手：选择 **Add assistant**。
3. 为您的助手命名，例如您将要使用的唤醒词。
4. 选择您用来与 Home Assistant 对话的语言。
   - 如果 **Text-to-speech** 和 **Speech-to-text** 部分没有提供语言选择器，则表示您尚未设置 Assist 管道。
   - 请设置 [Home Assistant Link](https://www.nabucasa.com) 或手动配置的 [Assist 管道](/home-assistant/voice_control/voice_remote_local_assistant)。
5. 在 **Text-to-speech** 下，选择您希望 Home Assistant 与您对话时使用的语言和语音。
6. 要定义唤醒词引擎，请在对话框右上角选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Add streaming wake word**。
   - 故障排除：如果您没有看到三个点 {% icon "mdi:dots-vertical" %} 菜单，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，确保已添加 **Wyoming** 集成的 **openWakeWord** 组件。
   - 结果：在页面底部，您现在会看到一个新部分 **Streaming wake word engine**。
   - 故障排除：如果您没有看到三个点 {% icon "mdi:dots-vertical" %} 菜单，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，确保已添加 **Wyoming** 集成的 **openWakeWord** 组件。
   - 结果：在页面底部，您现在会看到一个新部分 **Streaming wake word engine**。
   - 选择 **openwakeword**，然后选择 **ok nabu**。
   - 如果您创建了新助手，请选择 **Create**。
   - 如果您编辑了现有助手，请选择 **Update**。
   - 结果：您现在拥有一个会监听唤醒词的语音助手。
7. 首次运行时，建议使用 **ok nabu**，以测试设置是否正常。
   - 完成所有设置后，您可以[创建自己的唤醒词](/home-assistant/voice_control/create_wake_word/)。

## 相关主题

### 关于唤醒词和助手

- [创建您自己的唤醒词](/home-assistant/voice_control/create_wake_word/)
- [关于唤醒词](/home-assistant/voice_control/about_wake_word/)
- [使用 Home Assistant Link 创建助手](/home-assistant/voice_control/voice_remote_cloud_assistant/)
- [创建本地助手](/home-assistant/voice_control/voice_remote_local_assistant)

### 使用唤醒词的额外硬件

- [M5Stack ATOM Echo Development Kit](https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit)
  - [教程：$13 语音助手 for Home Assistant](/home-assistant/voice_control/thirteen-usd-voice-remote/)
- [ESP32-S3-BOX-3](https://www.aliexpress.us/item/1005005920207976.html)
  - [教程：ESP32-S3-BOX-3 语音助手](/home-assistant/voice_control/s3_box_voice_assistant/)
