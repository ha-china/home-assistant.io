---
title: "在自动化中使用 Piper TTS"
toc: false
---

此流程向您展示如何创建一个文本转语音（text-to-speech）{% term action %}。为此，我们使用本地文本转语音引擎 Piper 以及媒体播放器{% term service %}。这样，Home Assistant 就可以在{% term automation %}中通过您的媒体播放器向您播报语音。

1. 前往 **{% my automations title="Settings > Automations & Scenes" %}**，然后选择 **创建自动化**。
2. 选择 **创建新的自动化**，然后选择 **添加动作**。
3. 在下拉菜单中，搜索或选择 **TTS: Speak**。
   ![选择 TTS 动作](/images/assist/speak-action.png)
4. 要使用完全本地的文本转语音处理，请在 **选择实体** 控件中选择 **piper**。
   ![选择 Piper](/images/assist/select-entity.png)
5. 选择您希望自动化使用的媒体播放器。
6. 输入您希望在此自动化中听到的文本。
   ![输入要播报的文本](/images/assist/media-message.png)
7. 您的文本转语音动作现在已可以在脚本或自动化中使用了。
8. 保存您的动作。
