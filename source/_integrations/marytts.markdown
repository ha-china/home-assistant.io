---
description: 如何在 Home Assistant 中设置 MaryTTS 的说明。
ha_release: 0.43
ha_domain: marytts
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MaryTTS** {% term integration %} 集成使用 [MaryTTS](https://marytts.github.io/) 文本转语音引擎，以自然的声音朗读文本。

## 配置

要启用 MaryTTS 的文本转语音功能，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
tts:
  - platform: marytts
```

{% configuration %}
host:
  description: MaryTTS 服务器的主机名或 IP 地址。
  required: false
  type: string
  default: localhost
port:
  description: MaryTTS 服务器的端口。
  required: false
  type: integer
  default: 59125
codec:
  description: "音频编解码器。支持的编解码器有 `AIFF_FILE`、`AU_FILE` 和 `WAVE_FILE`。"
  required: false
  type: string
  default: "`WAVE_FILE`"
voice:
  description: 说话人的声音。
  required: false
  type: string
  default: "`cmu-slt-hsmm`"
language:
  description: "要使用的语言。支持的语言有 `de`、`en_GB`、`en_US`、`fr`、`it`、`lb`、`ru`、`sv`、`te` 和 `tr`。"
  required: false
  type: string
  default: "`en_US`"
effect:
  description: "应应用于语音输出的效果字典。"
  required: false
  type: map
{% endconfiguration %}

详情请参阅[文档](https://marytts.github.io/documentation/index.html)。

## 语音效果

有关不同效果的更多信息，请查看您的 MaryTTS 安装的演示页面（`http://localhost:59125/`）。

在那里您可以了解每种效果，并可以即时进行测试。

## 完整配置示例

包含可选变量的完整配置示例：

```yaml
# Example configuration.yaml entry
tts:
  - platform: marytts
    host: "localhost"
    port: 59125
    codec: "WAVE_FILE"
    voice: "cmu-slt-hsmm"
    language: "en_US"
    effect:
      Volume: "amount:2.0;"
      TractScaler: "amount:1.5;"
      F0Scale: "f0Scale:2.0;"
      F0Add: "f0Add:50.0;"
      Rate: "durScale:1.5;"
      Robot: "amount:100.0;"
      Whisper: "amount:100.0;"
      Stadium: "amount:100.0"
      Chorus: "delay1:466;amp1:0.54;delay2:600;amp2:-0.10;delay3:250;amp3:0.30"
      FIRFilter: "type:3;fc1:500.0;fc2:2000.0"
      JetPilot: ""
```
