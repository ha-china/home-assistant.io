---
title: "制作你自己的 Assist 设备"
related:
  - docs: /voice_control/best_practices/
    title: 最佳实践
---

如果你想开发自己的 Assist 设备，以下是我们能想到的一些实用建议：

1. 确保你了解语音助手（voice Assistant）的设置及其影响。作为参考，我们强烈建议你查看[贡献者网站](https://contributors.home-assistant.io/core/internals/assist-pipelines/)上的信息。

2. 确保你的设置在添加语音助手后能够以足够好的质量正常工作。

3. 查看硬件选项，文档中介绍的一些选项包括：
- [ATOM Echo](/home-assistant/voice_control/thirteen-usd-voice-remote/)
- [ESP32-S3-BOX 设备](/home-assistant/voice_control/s3_box_voice_assistant/)
- 对于[固定电话设置](/home-assistant/voice_control/worlds-most-private-voice-assistant/)，请确保拥有 [VOIP](/home-assistant/integrations/voip/)

1. 请务必检查文本转语音和语音转文本所涉及的所有加载项（add-on），例如 [Wyoming 协议](/home-assistant/integrations/wyoming/)。
