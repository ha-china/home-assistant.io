---
title: "播放 TTS 消息"
action: tts.say
domain: tts
description: "使用旧版文本转语音平台在媒体播放器上播放一条消息。"
related_actions:
  - tts.speak
  - tts.clear_cache
---

使用此动作将文本转换为语音，并通过通过 YAML 设置的旧版文本转语音（text-to-speech）平台在媒体播放器上播放。如果您是通过 UI 设置文本转语音的，请改用 [Speak](/home-assistant/actions/tts.speak/)。

每个旧版平台都会注册自己的此动作版本，以平台命名。例如，Google Translate 平台将其注册为 `tts.google_translate_say`。请将平台部分替换为您使用的平台。

{% include actions/ui_header.md %}

要在自动化或脚本中播放一条消息：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择您所用平台的 **Say a TTS message**。
6. 选择要在其上播放消息的 **Entity**，设置 **Message** 以及其他选项。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Entity:
  description: 用于播放消息的媒体播放器。
Message:
  description: 您想要转换为语音的文本。
Cache:
  description: 将此消息存储在本地，这样当再次请求相同文本时，可以更快地生成输出。
  required: false
Language:
  description: 播放消息所用的语言，使用平台要求的格式。
  required: false
Options:
  description: 平台特有的其他设置，例如语音或音频格式。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，通过其平台特定的名称引用此动作，例如 `tts.google_translate_say`。将媒体播放器作为 `entity_id` 传入：

{% example %}
action: |
  action: tts.google_translate_say
  data:
    entity_id: media_player.living_room
    message: "May the force be with you."
{% endexample %}

这会使用 Google Translate 平台在 `media_player.living_room` 上播放一条消息。要在所有媒体播放器上播放，请将 `entity_id` 设置为 `all`。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 用于播放消息的媒体播放器。
  required: true
  type: string
message:
  description: 您想要转换为语音的文本。
  required: true
  type: string
cache:
  description: 将此消息存储在本地，这样当再次请求相同文本时，可以更快地生成输出。
  required: false
  type: boolean
  default: false
language:
  description: 播放消息所用的语言，使用平台要求的格式。
  required: false
  type: string
options:
  description: 平台特有的其他设置，例如语音或音频格式。
  required: false
  type: map
{% endoptions_yaml %}

`options` 设置可以包含[首选音频设置](/home-assistant/integrations/tts/#preferred-audio-settings)，以及平台支持的其他任何设置，例如语音或语速。请查阅您的文本转语音平台的文档，了解其接受的设置。

## 了解更多

- 此动作将媒体播放器作为 `entity_id` 值传入，而不是作为目标（target）。
- 缓存会存储已合成的语音结果，这样下次播放相同消息时速度更快。更多详情，请参阅[缓存部分](/home-assistant/integrations/tts/#cache)。
- 如果媒体播放器无法播放平台生成的音频格式，请在 `options` 中设置[首选音频设置](/home-assistant/integrations/tts/#preferred-audio-settings)来进行转换。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
