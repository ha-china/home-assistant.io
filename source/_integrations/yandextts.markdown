---
description: 如何在 Home Assistant 中设置 Yandex SpeechKit TTS 的说明。
ha_release: 0.36
ha_domain: yandextts
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Yandex TTS** {% term integration %} 集成使用 [Yandex SpeechKit](https://tech.yandex.com/speechkit/) 文本转语音引擎，以自然的声音朗读文本。

{% important %}
此集成仅适用于旧的 API 密钥。对于新的 API 密钥，无法使用此集成。
{% endimportant %}

## 配置

要启用 Yandex SpeechKit 的文本转语音功能，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
tts:
  - platform: yandextts
    api_key: THE_API_KEY
```

{% configuration %}
api_key:
  description: 使用此服务所需的 API 密钥。
  required: true
  type: string
language:
  description: "要使用的语言。支持的语言有 `en-US`、`ru-RU`、`uk-UK` 和 `tr-TR`。"
  required: false
  type: string
  default: "`en-US`"
codec:
  description: "音频编解码器。支持的编解码器有 `mp3`、`wav` 和 `opus`。"
  required: false
  type: string
  default: "`mp3`"
voice:
  description: "说话人声音。支持的女性声音有 `jane`、`oksana`、`alyss`、`omazh`、`silaerkan`、`nastya`、`sasha`、`tanya`、`tatyana_abramova`、`voicesearch` 和 `zombie`。男性声音有 `zahar`、`ermil`、`levitan`、`ermilov`、`kolya`、`kostya`、`nick`、`erkanyavas`、`zhenya`、`anton_samokhvalov`、`ermil_with_tuning`、`robot`、`dude` 和 `smoky`。"
  required: false
  type: string
  default: "`zahar`"
emotion:
  description: "说话人的情感语调。支持的情感有 `good`（友好）、`evil`（愤怒）和 `neutral`（中性）"
  required: false
  type: string
  default: "`neutral`"
speed:
  description: 语音速度。最高速度为 `3`，最低为 `0,1`
  required: false
  type: float
  default: "`1`"
{% endconfiguration %}

详情请查阅 [API 文档](https://tech.yandex.com/speechkit/cloud/doc/guide/concepts/tts-http-request-docpage/)。英文版文档似乎已过时。您可以[通过电子邮件](https://tech.yandex.com/speechkit/cloud/)或[在线](https://developer.tech.yandex.ru/)申请 API 密钥。

## 完整配置示例

下面的配置示例展示了一个条目的样子：

```yaml
# Example configuration.yaml entry
tts:
  - platform: yandextts
    api_key: YOUR_API_KEY
    language: "ru-RU"
    codec: mp3
    voice: oksana
    emotion: evil
    speed: 2
```
