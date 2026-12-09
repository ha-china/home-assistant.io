---
title: "语音播报"
action: tts.speak
domain: tts
description: "使用文本转语音在媒体播放器上播报消息。"
related_actions:
  - tts.say
  - tts.clear_cache
---

使用此动作将文本转换为语音并在媒体播放器上播放。每个文本转语音（text-to-speech）实体代表一个语音提供程序，因此您需要先选择所需语音对应的实体，然后选择播放声音的媒体播放器。

{% include actions/ui_header.md %}

要从自动化或脚本中播报消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要使用的文本转语音实体。
6. 在该目标显示的动作中，选择 **语音播报**。
7. 选择用于播放消息的 **媒体播放器实体**，设置 **消息** 以及其他选项。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Media player entity:
  description: 用于播放消息的媒体播放器。
Message:
  description: 您想要转换为语音的文本。
Cache:
  description: 将此消息存储在本地，这样当再次请求相同文本时，可以更快地生成输出。
  required: false
Language:
  description: 播报消息所用的语言，使用文本转语音实体要求的格式。
  required: false
Options:
  description: 文本转语音实体特有的其他设置，例如语音或音频格式。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tts.speak`。一个基本示例如下：

{% example %}
action: |
  action: tts.speak
  target:
    entity_id: tts.example
  data:
    media_player_entity_id: media_player.kitchen
    message: "May the force be with you."
{% endexample %}

这会使用 `tts.example` 实体在 `media_player.kitchen` 上播报一条消息。

### YAML 中的选项

{% options_yaml %}
media_player_entity_id:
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
  default: true
language:
  description: 播报消息所用的语言，使用文本转语音实体要求的格式。
  required: false
  type: string
options:
  description: 文本转语音实体特有的其他设置，例如语音或音频格式。
  required: false
  type: map
{% endoptions_yaml %}

`options` 设置可以包含[首选音频设置](/home-assistant/integrations/tts/#preferred-audio-settings)，以及文本转语音实体支持的其他设置，例如语音或语速。请查阅您的文本转语音集成的文档，了解它接受的设置。

{% include actions/targets.md %}

## 了解更多

- 缓存会存储已合成的语音结果，这样下次播放相同消息时速度更快。更多详情，请参阅[缓存部分](/home-assistant/integrations/tts/#cache)。
- 如果媒体播放器无法播放提供程序生成的音频格式，请在 `options` 中设置[首选音频设置](/home-assistant/integrations/tts/#preferred-audio-settings)来进行转换。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每天早上播报天气

每天早上，在厨房的媒体播放器上播报当前天气。

- **触发器**：时间：07:00
- **动作**：语音播报
  - **目标**：文本转语音实体
  - **媒体播放器实体**：厨房
  - **消息**：早上好。今天天气晴朗。

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Speak the weather every morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: tts.speak
      target:
        entity_id: tts.example
      data:
        media_player_entity_id: media_player.kitchen
        message: "Good morning. Today's weather is sunny."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
