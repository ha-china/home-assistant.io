---
description: 在流式音频中检测唤醒词。
ha_release: '2023.9'
ha_domain: wake_word
---

唤醒词检测（wake-word-detection）{% term entity %} 允许其他 {% term integrations %} 或应用程序在流式音频中检测唤醒词。

唤醒词检测实体无法手动创建，但可以由诸如 [Wyoming](/home-assistant/integrations/wyoming) 之类的集成提供。[Assist Pipelines](https://contributors.home-assistant.io/core/internals/assist-pipelines/) 中的 API 使唤醒词检测成为 [Assist](/home-assistant/voice_control/) 的一部分。

{% include integrations/building_block_integration.md %}

## 唤醒词检测状态

唤醒词检测 {% term entity %} 的 {% term state %} 是一个时间戳，显示上次检测到唤醒词的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。
