---
title: "添加自定义句子以触发自动化"
related:
  - docs: /voice_control/aliases/
    title: 创建别名
  - docs: /actions/set_conversation_response/
    title: 设置对话响应动作
  - docs: /triggers/conversation/
    title: 句子触发器
  - docs: /triggers/conversation/#sentence-wildcards
    title: 句子通配符
  - docs: voice_control/custom_sentences_yaml
    title: 自定义响应
  - url: https://contributors.home-assistant.io/core/internals/built-in-intents/
    title: 查看现有意图
---

您可以通过扩展现有[意图（intent）](https://contributors.home-assistant.io/core/internals/built-in-intents/)或创建新意图，向意图识别器添加自己的句子。您还可以为现有意图[自定义响应](/home-assistant/voice_control/custom_sentences_yaml#customizing-responses)。

## 前提条件

### 前提条件

您需要一个可正常工作的 Assist 配置。如果您还没有完成配置，请查看 [Assist 起步页面](/home-assistant/voice_control/)，为您的设置做好准备。


### 添加自定义句子以触发自动化

这是开始使用自定义句子触发自动化的最简单方法。

1. 在 **{% my automations title="Settings > Automations & Scenes" %}** 下，点击右下角的 **创建自动化**。
2. 在 **触发器** 下拉菜单中，选择 **句子**。
3. 输入一个或多个您希望触发自动化的句子。
   - 不要使用标点符号。
   - 您可以添加多个句子，它们都将触发该自动化。
   ![添加自定义句子](/home-assistant/images/assist/sentence_trigger_01.png)
4. 要添加自定义响应，请选择 **添加动作**。一直向下滚动，选择 **其他动作**。
   - 然后，选择 **设置对话响应**。
     ![设置对话响应](/home-assistant/images/assist/assist_set-conversation-response.png)
5. 在文本框中，输入您希望从 Assist 听到的响应，然后选择 **保存**。

   ![输入响应文本](/home-assistant/images/assist/assist_set-conversation-response_02.png)  

   - 您还可以使用[通配符](/home-assistant/triggers/conversation/#sentence-wildcards)。例如，触发器：

      ```yaml
      play {album} by {artist}
      ```

      可以有如下响应：


      ```yaml
      Playing {{ trigger.slots.album }} by {{ trigger.slots.artist }}
      ```


   - 更多详情，请参考 [**设置对话响应**](/home-assistant/actions/set_conversation_response/) 动作。
 
6. 要测试该自动化，请前往 **概览**，并在右上角打开 Assist。
   - 输入其中一个句子。
7. 如果没有成功，请查看[故障排除](/home-assistant/voice_control/troubleshooting/)部分。
   - 原因之一可能是您所针对的设备尚未暴露给 Assist。
8. 拿起您的语音控制设备，说出自定义句子。
   - 您的自动化现在应该已被触发。

### 在 configuration.yaml 中设置自定义句子
要在配置文件中设置自定义句子，请按照[此教程](/home-assistant/voice_control/custom_sentences_yaml/)操作。


## 相关设备和安装教程

- [13 美元的 Home Assistant 语音助手](/home-assistant/voice_control/thirteen-usd-voice-remote/)
- [S3-BOX-3 语音助手](/home-assistant/voice_control/s3_box_voice_assistant/)
- [适用于 Apple 的 Assist](/home-assistant/voice_control/apple/)
- [适用于 Android 的 Assist](/home-assistant/voice_control/android/)
