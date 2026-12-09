---
title: "在 configuration.yaml 中设置自定义句子"
related:
  - docs: /voice_control/aliases/
    title: 创建别名
  - docs: /actions/set_conversation_response/
    title: 设置对话响应动作
  - docs: /triggers/conversation/
    title: 句子触发器
  - docs: /triggers/conversation/#sentence-wildcards
    title: 句子通配符
  - url: https://contributors.home-assistant.io/core/internals/built-in-intents/
    title: 查看现有意图
---

可以在 `configuration.yaml` 文件的 [`conversation`](/home-assistant/integrations/conversation/) 配置中添加意图（intent）和句子：


```yaml
# Example configuration.yaml
conversation:
  intents:
    HassTurnOn:
      - "activate [the] {name}"
```


这扩展了 `HassTurnOn` 意图的默认英语句子，使您除了可以说“打开厨房的灯”之外，还可以说“激活厨房的灯”。

也可以添加新的意图，并使用 [`intent_script`](/home-assistant/integrations/intent_script/) 集成来定义其响应和动作：


```yaml
# Example configuration.yaml
conversation:
  intents:
    YearOfVoice:
      - "how is the year of voice going"
      
intent_script:
  YearOfVoice:
    speech:
      text: "Great! We're at over 40 languages and counting."
```


除了文本响应之外，`intent_script` 还可以触发 Home Assistant 中可用的任何 `action`（动作），例如调用服务或触发事件。

## 在配置目录中设置句子

还可以在 Home Assistant 的 `config` 目录中进行更多自定义。例如，`config/custom_sentences/en` 中的 YAML 文件将在请求英语句子（语言代码 `en`）时被加载。

以下示例创建了一个新的 `SetVolume` 意图，用于更改两个媒体播放器之一的音量：


```yaml
# Example config/custom_sentences/en/media.yaml
language: "en"
intents:
  SetVolume:
    data:
      - sentences:
          - "(set|change) {media_player} volume to {volume} [percent]"
          - "(set|change) [the] volume for {media_player} to {volume} [percent]"
lists:
  media_player:
    values:
      - in: "living room"
        out: "media_player.living_room"
      - in: "bedroom"
        out: "media_player.bedroom"
  volume:
    range:
      from: 0
      to: 100
```


如上所述，您随后可以使用 `intent_script` 集成为 `SetVolume` 实现动作并提供响应：


```yaml
# Example configuration.yaml
intent_script:
  SetVolume:
    action:
      service: "media_player.volume_set"
      data:
        entity_id: "{{ media_player }}"
        volume_level: "{{ volume / 100.0 }}"
    speech:
      text: "Volume changed to {{ volume }}"
```


## 自定义响应

现有意图的响应也可以在 `config/custom_sentences/<language>` 中进行自定义：


```yaml
# Example config/custom_sentences/en/responses.yaml
language: "en"
responses:
  intents:
    HassTurnOn:
      default: "I have turned on the {{ slots.name }}"
```


## 相关设备和安装教程

- [自定义句子主页面](/home-assistant/voice_control/custom_sentences)
- [13 美元的 Home Assistant 语音助手](/home-assistant/voice_control/thirteen-usd-voice-remote/)
- [S3-BOX-3 语音助手](/home-assistant/voice_control/s3_box_voice_assistant/)
