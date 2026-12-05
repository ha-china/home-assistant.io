---
description: 有关如何在 Home Assistant 中设置 Amazon Polly 的说明。
ha_release: 0.37
ha_domain: amazon_polly
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Amazon Polly** {% term integration %} 集成与 [Amazon Polly](https://aws.amazon.com/polly/) 配合使用以生成语音输出。
Polly 是 Amazon Web Services 的一项付费服务。前 12 个月有[免费套餐](https://aws.amazon.com/polly/pricing/)，之后按每百万字符收费。

## 设置

更多信息，请阅读 [AWS General Reference regarding Security Credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html) 以获取所需的详细信息。另外，请查看 [boto3 文档](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/credentials.html#shared-credentials-file) 中关于配置文件（profile）的内容，以及 [AWS Regions and Endpoints Reference](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints) 了解可用区域。

可用语音列表见 [Amazon 文档](https://docs.aws.amazon.com/polly/latest/dg/voicelist.html)。

## 配置

开始使用时，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中（以 Amazon Polly 为例）。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
tts:
  - platform: amazon_polly
    aws_access_key_id: AWS_ACCESS_KEY_ID
    aws_secret_access_key: AWS_SECRET_ACCESS_KEY
```

{% configuration %}
aws_access_key_id:
  description: "您的 AWS Access Key ID。如果提供此项，则还必须提供 `aws_secret_access_key`，并且**不得**提供 `profile_name`。"
  required: true
  type: string
aws_secret_access_key:
  description: "您的 AWS Secret Access Key。如果提供此项，则还必须提供 `aws_access_key_id`，并且**不得**提供 `profile_name`。"
  required: true
  type: string
profile_name:
  description: 凭证配置文件（profile）名称。如果提供此项，则**不得**提供 `aws_access_key_id` 或 `aws_secrete_access_key`。 
  required: false
  type: string
region_name:
  description: 要连接的区域标识符。
  required: false
  type: string
  default: us-east-1
text_type:
  description: "默认情况下是将消息解释为 `text` 还是 [`ssml`](https://docs.aws.amazon.com/polly/latest/dg/ssml.html)。"
  required: false
  type: string
  default: text
voice:
  description: 默认用于生成语音的[语音名称/ID](https://docs.aws.amazon.com/polly/latest/dg/voicelist.html)。 
  required: false
  type: string
output_format:
  description: "覆盖默认输出格式。可选 `mp3`、`ogg_vorbis` 或 `pcm`。"
  required: false
  type: string
  default: mp3
sample_rate:
  description: "覆盖默认采样率。可能的值为：8000、16000、22050、24000。"
  required: false
  type: string
  default:  22050 for MP3 and Ogg Vorbis, 16000 for pcm
engine:
  description: "覆盖默认引擎。可以是 [`standard`](https://docs.aws.amazon.com/polly/latest/dg/standard-voices.html)、[`neural`](https://docs.aws.amazon.com/polly/latest/dg/neural-voices.html)、[`long-form`](https://docs.aws.amazon.com/polly/latest/dg/long-form-voices.html) 或 [`generative`](https://docs.aws.amazon.com/polly/latest/dg/generative-voices.html)。兼容的区域和语音请参阅 Amazon 文档。"
  required: false
  type: string
  default: standard  
{% endconfiguration %}

## 用法

对所有 `media_player` 设备实体说：

```yaml
- action: tts.amazon_polly_say
  data:
    message: "<speak>Hello from Amazon Polly</speak>"
```

或者

```yaml
- action: tts.amazon_polly_say
  data:
    message: >
      <speak>
          Hello from Amazon Polly
      </speak>
```

对 `media_player.living_room` 设备实体说：

```yaml
- action: tts.amazon_polly_say
  target:
    entity_id: media_player.living_room
    message: >
      <speak>
          Hello from Amazon Polly
      </speak>
```

带停顿地说：

```yaml
- action: tts.amazon_polly_say
  data:
    message: >
      <speak>
          Hello from
          <break time=".9s" />
          Amazon Polly
      </speak>
```

以指定的语音和引擎作为选项说：

```yaml
- action: tts.amazon_polly_say
  data:
    message: "Hello from Amazon Polly"
    entity_id: media_player.living_room
    language: en-GB
    options:
      voice: Amy
      engine: generative
```

## 高级用法

Amazon Polly 支持带口音的双语语音，您可能希望将喜欢的语音放慢或加快。如果语音速度是个问题，Amazon Polly 提供了使用 SSML 标签进行修改的功能。首先在配置中启用 SSML：

```yaml
  - platform: amazon_polly
    ...
    text_type: ssml
    ...
```

注意：现在您需要将所有新的和之前的 TTS 输入都包含在 `<speak></speak>` 标签中。例如，要在自动化中使用 SSML，您可以按照以下步骤操作：

```yaml
action: tts.amazon_polly_say
data:
  cache: true
  entity_id: media_player.mpd
  message: >-
    <speak> <prosody rate="75%">나는  <prosody rate="75%">천천히</prosody> <lang
    xml:lang="fr-FR">parle</lang>.하고 있다식기세척!</speak>
  language: ko-KR
```
