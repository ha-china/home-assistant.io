---
description: 有关如何在 Home Assistant 中设置 Fish Audio 集成的说明。
ha_release: 2026.1
ha_domain: fish_audio
---

**Fish Audio** {% term integration %} 为 Home Assistant 带来高质量的声音克隆和丰富多样的公共语音。它提供文本转语音（<abbr title="text-to-speech">TTS</abbr>）服务，让你能够创建富有表现力、类人的语音。

Fish Audio 支持 `s2-pro` 和 `s2.1-pro` 模型，这些模型支持情感和语气标记，可让语音听起来更自然。

## 先决条件

- 需要一个 [Fish Audio](https://fish.audio) 账户。
- 你需要一个 API 密钥，可在你的 [Fish Audio API 密钥仪表板](https://fish.audio/app/api-keys) 中创建。
- 你的 Home Assistant 实例必须能够访问互联网，以连接到 Fish Audio API。

{% include integrations/config_flow.md %}

设置过程分为两步。首先，使用你的 API 密钥配置集成，然后你可以添加一个或多个语音。

### 初始设置

系统会要求你提供 [Fish Audio](https://fish.audio) API 密钥。提供后，集成将被添加。

### 添加语音

要添加文本转语音（TTS）语音，请选择集成卡片上的 **添加 TTS 语音** 按钮。你可以重复此过程以添加多个语音。

添加语音的过程包括两步：

1. 语音筛选：
   - 首先，你将选择是仅查看你的私有克隆语音，还是也查看 Fish Audio 推荐的公共语音。
2. 语音配置：
   - 根据你的筛选选择，你将在下一个屏幕上看到以下选项：
     - **语音**：从可用语音的下拉列表中选择一个语音。你也可以输入来自 Fish Audio 网站的自定义语音 ID。
     - **AI 语音模型**：选择默认后端模型。`s2-pro` 是最新且最先进的模型。`s2-pro` 和 `s1` 模型都支持[情感标记](#using-with-large-language-models-llms)。
     - **延迟模式**：在 `normal`（质量更好）和 `balanced`（延迟更低）之间选择。
     - **语速**：设置语音说话的速度，从 `0.5`（较慢）到 `2.0`（较快）。默认值为 `1.0`。此设置按语音存储，因此当你在 Assist 管道中使用该语音时也会应用。
     - **名称**：设置将要创建的 TTS 实体的名称。

你添加的每个语音都会创建一个新的 TTS 实体。

### 语言和口音

Fish Audio 根据输入文本确定口语语言，而不是为语音设置固定语言。这意味着你可以将英文文本提供给西班牙语语音，它会用西班牙语口音说英语。同样，将西班牙语文本提供给英语语音，会用英语口音说西班牙语。

当前支持的语言包括：

- 阿拉伯语
- 中文
- 英语
- 法语
- 德语
- 日语
- 韩语
- 西班牙语
- 任意：选择 **任意** 可让 Fish Audio 根据输入文本自动确定口语语言，从而实现上述跨语言口音行为。

## 文本转语音（TTS）

`tts.speak` 服务允许你在自动化和脚本中使用 Fish Audio 语音。选择 `tts.fish_audio` 实体，选择一个媒体播放器，然后输入你的消息。

YAML 中 `tts.speak` 动作的示例：

```yaml
actions:
  - action: tts.speak
    target:
      entity_id: tts.fish_audio
    data:
      media_player_entity_id: media_player.living_room_speaker
      message: "Hello, this is a test of my new voice!"
      options:
        voice_id: "802e3bc2b27e49c2995d23ef70e6ac89"
        backend: "s2-pro"
        latency: "normal"
        speed: 1.15
```

### 在 Assist 管道中使用

你创建的 TTS 实体可以设置为 Assist 管道的语音。这允许你的语音助手使用高质量的 Fish Audio 语音进行回复。

要进行配置：

1. 转到 {% my voice_assistants title="**Settings** > **Voice assistants**" %}。
2. 选择你要配置的助手。
3. 在 **文本转语音** 部分，从下拉菜单中选择你创建的语音之一。

你的助手现在将使用你为 Fish Audio 集成配置的默认语音和模型来进行语音回复。

### 与大型语言模型（LLM）配合使用

`s2-pro`、`s1` 和 `v1.6` 模型能够通过使用特殊的情感和语气标记来进行高度富有表现力的语音表达。要与大型语言模型（LLM）配合使用此功能，你可以在提示词中添加指令，引导 LLM 在其响应中生成这些标记。有关可用标记的完整列表和更高级的示例，你可以参考[情感控制文档](https://docs.fish.audio/developer-guide/core-features/emotions)，以帮助你根据自己的需求编写完美的提示词。

例如，你可以将主要请求与一组给 LLM 的指令组合起来，如下所示：

**提示词：**

> 宣布房子现在处于电影模式。灯光已调暗，百叶窗已关闭。

**给 LLM 的指令：**

```text
Apply emotion control by inserting markers before text.

- Use emotion markers: (angry), (sad), (excited), (surprised), (sarcastic), (joyful), (empathetic)
- Use tone markers: (in a hurry tone), (shouting), (screaming), (whispering), (soft tone)
- Use special markers: (laughing), (chuckling), (sobbing), (sighing), (panting), (crowd laughing)
- Optionally add onomatopoeia with markers, for example: "Ha,ha,ha" for laughter.
- Place markers immediately before the dialogue they modify.
- Default to neutral if no marker is specified.
```

然后，LLM 可能会生成如下响应：

`(soft tone) Movie mode has been activated. The lights are dimmed, and the blinds are closed. (empathetic) Enjoy the show.`

## 故障排除

### 不显示私有语音

#### 症状：“没有可用的私有语音”

当尝试在启用“仅私有模型”选项的情况下添加语音时，你的克隆语音不会出现在语音选择列表中。

#### 描述

这意味着你在 Fish Audio 账户中创建的私有语音尚未通过 API 提供，或者尚未创建。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保你已在你的 [Fish Audio 账户](https://fish.audio/app/my-voices/) 中创建克隆语音。
2. 确保语音已完全处理并可供使用。
3. 创建后，请等待几分钟，让新语音通过 API 可用。

### TTS 实体显示为重复名称

如果某个 TTS 实体名为“Adam”，它在界面中可能会显示为“Adam Adam”。这是一个已知问题。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
