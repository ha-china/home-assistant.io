---
title: "使用 Home Assistant Link 设置语音助手"
description: "让 Assist 快速良好运行的最快方法：使用 Home Assistant Link 订阅附带的高质量语音转文字和文字转语音语音。"
related:
  - docs: /voice_control/best_practices/
    title: Assist 最佳实践
  - docs: /voice_control/expanding_assist/
    title: 扩展 Assist
  - docs: /voice_control/voice_remote_local_assistant/
    title: 创建本地助手
  - docs: /voice_control/voice_remote_expose_devices/
    title: 将实体暴露给语音助手
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition - 文档
---

要让语音助手快速上手并获得出色的语音效果，最快的方法是使用 [Home Assistant Link](https://www.nabucasa.com/config/) 订阅附带的语音转文字和文字转语音语音。它们在 Nabu Casa 的服务器上处理最繁重的部分（将您的语音转换为文字，并将 Home Assistant 的回复转换为自然听起来的语音），因此您无需额外硬件即可使用 Assist。

只有音频会被发送到云端进行处理。Assist 在您家中实际执行的所有操作，例如开灯、锁门、运行自动化，仍然在您自己的 Home Assistant 上进行。

如果您希望将所有内容完全保留在本地，请参阅[完全本地语音助手指南](/home-assistant/voice_control/voice_remote_local_assistant/)。


## 使用 Home Assistant Link 设置助手

要获得处理速度最快的语音助手体验，请按照以下步骤操作：

1. 如果您尚未执行此操作，请先[启用 Home Assistant Link](https://www.nabucasa.com/config/)。
2. 连接到 Home Assistant Link 后，系统已为您创建了一个语音助手。
   - 该语音助手使用的文字转语音和语音转文字引擎基于您的 Home Assistant 用户的区域设置。
3. 要查看设置，请前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}，在 **Assist** 下选择 **Home Assistant Link**。
     - 故障排除：如果此处没有显示任何助手，说明您没有使用[默认配置](/home-assistant/integrations/default_config)。在这种情况下，您需要在 `configuration.yaml` 文件中添加以下内容：

       ```yaml
       # Example configuration.yaml entry
       assist_pipeline:
       ```
4. 如果预定义的语言设置符合您的需求，请跳过下一步。
5. 如果您想进行一些更改：
   - 您可以根据喜好更改名称。您可以选择任何对您有意义的名称。
   - 如果您不同意预定义的语言，请选择您想要使用的语言。
   - 在 **Conversation agent** 下，选择 **Home Assistant**。
   - 在 **Speech-to-text** 下，选择您想要使用的语言。
   - 在 **Text-to-speech** 下，选择您希望 Assist 与您对话时使用的语言。
   - 根据您的语言，您可能可以选择不同的语言变体。

6. 就这样。您现在可以对着设备说话，设备会以您定义的语言进行回答。

## 后续步骤

配置好 Assist 后，您就可以开始使用了。您现在可以通过设备进行对话（[Android](/home-assistant/voice_control/android/)、[iOS](/home-assistant/voice_control/apple/) 或 [Voice Preview edition](https://support.nabucasa.com/hc/en-us/categories/24451727188125-Home-Assistant-Voice-Preview-Edition)）。

要获得最佳的语音交互体验，别忘了查看[最佳实践](/home-assistant/voice_control/best_practices/)。
