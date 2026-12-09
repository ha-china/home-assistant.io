---
title: "在 Assist 卫星上提问"
action: assist_satellite.ask_question
domain: assist_satellite
response: required
description: "在 Assist 卫星上提问并获取响应。"
related_actions:
  - assist_satellite.announce
  - assist_satellite.start_conversation
---

使用此动作在 Assist 卫星上提问，监听响应，并将其与可能的答案列表进行匹配。匹配到的答案会返回到响应变量中，以便你决定在自动化或脚本中接下来要做什么。

如果你以文本形式提供问题，卫星会使用其配置的[管道](/home-assistant/voice_control/voice_remote_local_assistant/)的[文本转语音](/home-assistant/integrations/tts/)系统将其转换为音频。响应会使用同一管道的[语音转文本](/home-assistant/integrations/stt/)系统进行转写。

{% include actions/ui_header.md %}

要从自动化或脚本中提问：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **在 Assist 卫星上提问**。
6. 选择要在其上提问的 **实体**，设置 **问题**，并添加可能的 **答案**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，你在 **实体** 字段中选择卫星。

### UI 中的选项

{% options_ui %}
实体:
  description: 要在其上提问的 Assist 卫星。
  required: true
问题:
  description: 要提问的问题。卫星会使用文本转语音将其朗读出来。
  required: false
问题媒体 ID:
  description: 用于代替文本转语音来提问的媒体 ID。
  required: false
答案:
  description: 用于与响应进行匹配的可能答案。每个答案都有一个 ID 和一组句子模板。
  required: false
预播报:
  description: 在提问前播放声音。默认开启。
  required: false
预播报媒体 ID:
  description: 用于在提问前代替默认提示音播放的自定义媒体 ID。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `assist_satellite.ask_question`。将卫星作为 `entity_id` 传入，并将结果存储在响应变量中：

{% example %}
action: |
  action: assist_satellite.ask_question
  data:
    entity_id: assist_satellite.kitchen
    question: What kind of music would you like to listen to?
    answers:
      - id: jazz
        sentences:
          - "[some] jazz [music] [please]"
          - something spicy
      - id: rock
        sentences:
          - "[some] rock [music] [please]"
          - something with a beat
  response_variable: answer
{% endexample %}

这会在 `assist_satellite.kitchen` 上提问，并将匹配到的答案存储在 `answer` 响应变量中。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要在其上提问的 Assist 卫星。
  required: true
  type: string
question:
  description: 要提问的问题。卫星会使用文本转语音将其朗读出来。
  required: false
  type: string
question_media_id:
  description: 用于代替文本转语音来提问的媒体 ID。
  required: false
  type: string
answers:
  description: 用于与响应进行匹配的可能答案。每个答案都有一个 id 和一组句子。
  required: false
  type: list
preannounce:
  description: 在提问前播放声音。
  required: false
  type: boolean
  default: true
preannounce_media_id:
  description: 用于在提问前代替默认提示音播放的自定义媒体 ID。
  required: false
  type: string
{% endoptions_yaml %}

`answers` 中的每个条目具有以下结构：

- `id`：答案的唯一标识符，当响应匹配时会返回该标识符。
- `sentences`：用于与响应进行匹配的[句子模板](https://contributors.home-assistant.io/translate/voice/template-syntax/#template-syntax)列表。

句子模板可以包含通配符 `{slots}`，用于捕获响应的一部分。例如，`play {album} by {artist}` 会匹配 "play the white album by the beatles"，将 "the white album" 存储在 `slots.album` 中，并将 "the beatles" 存储在 `slots.artist` 中。

## 响应数据

{% include actions/response.md %}

此动作会在响应变量中返回匹配到的答案，包含以下字段：

- `id`：匹配答案的 ID，如果没有匹配项则为空。
- `sentence`：响应的转写文本。
- `slots`：匹配句子中任何通配符 `{slots}` 捕获的值。

如果省略 `answers`，此动作不会尝试匹配任何内容，转写后的响应可在 `sentence` 中获取。

## 注意事项

- 默认会在提问前播放提示音。要使用自己的声音，请设置预播报媒体 ID。要关闭提示音，请将 preannounce 设置为 `false`。
- 与大多数动作不同，此动作将卫星作为 `entity_id` 值，而不是目标。

{% include actions/stuck.md %}

{% include actions/related.md %}
