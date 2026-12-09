---
description: 有关如何在 Home Assistant 中设置 Pico 文本转语音的说明。
ha_release: 0.36
ha_domain: picotts
---

**Pico TTS** {% term integration %} 集成使用 [Pico TTS 库](https://github.com/naggety/picotts) 以自然的声音朗读文本。
Pico TTS 是一个强大的开源引擎，可在本地运行（无需云端），因此即使没有互联网连接也能工作。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Language:
  description: "要使用的语言。支持的语言有 `en-US`、`en-GB`、`de-DE`、`es-ES`、`fr-FR` 和 `it-IT`。"
{% endconfiguration_basic %}

## 支持的功能

**Pico TTS** 集成提供以下实体。

### 文本转语音

**Pico TTS** {% term integration %} 集成为您配置的语言添加一个文本转语音实体。要将文本转换为语音，您可以使用 [**Text-to-speech (TTS): Speak** (`tts.speak`)](/home-assistant/actions/tts.speak) {% term action %} 动作。

{% example %}
action: |
  action: tts.speak
  target:
    entity_id: tts.pico_tts_en_us
  data:
    media_player_entity_id: media_player.living_room
    message: "The frogs have escaped from their containment!"
{% endexample %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
