---
description: 有关如何在 Home Assistant 中设置语音转文字（STT）的说明。
ha_release: '0.102'
ha_domain: stt
related:
  - url: https://support.nabucasa.com/hc/articles/29718084245149
    title: Home Assistant Link 语音转文字服务
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 设置语音助手
  - docs: /voice_control/voice_remote_local_assistant/
    title: 设置本地语音助手
  - docs: /voice_control/builtin_sentences/
    title: 可与 Assist 配合使用的受支持语句
  - docs: /integrations/?cat=speech-to-text
    title: 使用语音转文字集成的集成
---

语音转文字（STT）实体允许其他集成或应用程序将语音数据流式传输到 STT API 并获取返回的文字。

{% include integrations/building_block_integration.md %}

## 语音转文字状态

语音转文字实体的{% term state %}是一个时间戳，显示该实体最后一次用于处理语音的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可能具有以下状态。每一项都显示了界面标签，其后是存储的状态：

- **不可用**（`unavailable`）：该实体当前不可用。
- **未知**（`unknown`）：状态尚未可知。
