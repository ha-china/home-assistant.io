---
description: 如何在 Home Assistant 中设置 VoiceRSS TTS 的说明。
ha_release: 0.35
ha_domain: voicerss
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**VoiceRSS** {% term integration %} 使用 [VoiceRSS](http://www.voicerss.org/) 文本转语音引擎，以自然的声音朗读文本。

## 配置

要启用 VoiceRSS 的文本转语音功能，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
tts:
  - platform: voicerss
    api_key: YOUR_API_KEY
```

{% configuration %}
api_key:
  description: VoiceRSS 的 API 密钥。
  required: true
  type: string
language:
  description: 要使用的语言。
  required: false
  type: string
  default: "`en-us`"
codec:
  description: 音频编解码器。
  required: false
  type: string
  default: mp3
format:
  description: 音频采样格式。
  required: false
  type: string
  default: 8khz_8bit_mono
{% endconfiguration %}

允许的取值请查看 [VoiceRSS API 文档](http://www.voicerss.org/api/)。

## 完整配置示例

下面的配置示例展示了一个条目的样子：

```yaml
# Example configuration.yaml entry
tts:
  - platform: voicerss
    api_key: YOUR_API_KEY
    language: "de-de"
    codec: mp3
    format: "8khz_8bit_mono"
```

某些 media_player 需要特定的格式。例如 Sonos 需要使用 '44khz_16bit_stereo' 格式。
