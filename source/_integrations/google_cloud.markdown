---
description: Google Cloud Platform 集成。
ha_release: 0.95
ha_domain: google_cloud
---

**Google Cloud** {% term integration %} 集成允许您使用 [Google Cloud Platform](https://cloud.google.com/) API，并将其集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

## 获取服务账号文件

1. 访问 [Cloud Resource Manager](https://console.cloud.google.com/cloud-resource-manager)。
2. 点击顶部的 `CREATE PROJECT` 按钮。
3. 输入合适的 `Project name`，然后点击 `CREATE` 按钮。
4. [确保您的 Google Cloud Platform 项目已启用结算功能](https://cloud.google.com/billing/docs/how-to/modify-project)。
5. 通过以下链接之一或 [APIs library](https://console.cloud.google.com/apis/library) 启用所需的 Cloud API，从下拉列表中选择您的 `Project`，然后点击 `Continue` 按钮：

    - [Text-to-speech](https://console.cloud.google.com/flows/enableapi?apiid=texttospeech.googleapis.com)
    - [Speech-to-text](https://console.cloud.google.com/flows/enableapi?apiid=speech.googleapis.com)

6. 设置身份验证：

   1. 访问[此链接](https://console.cloud.google.com/apis/credentials/serviceaccountkey)
   2. 在 `Service account` 列表上方的工具栏中，选择 `Create service account`。
   3. 在 `Service account name` 字段中，输入任意名称。

      如果您正在设置文本转语音（text-to-speech）：

        1. 不要从角色（Role）列表中选择任何值。**访问此服务无需任何角色**。
        2. 点击 `Create`。如果出现提示，警告此服务账号没有角色，您可以忽略它。
        3. 返回 `Service account` 列表页面，点击您创建的服务账号以查看此服务账号的详细信息。
        4. 在此服务账号的详细信息视图中，选择 `Keys` 标签页。
        5. 在 `Add Key` 下拉菜单中，选择 `Create New Key`。
        6. 选择 `JSON` 密钥类型，然后点击 `Create`。
        7. 一个 `[serviceaccountname].json` 文件将下载到您的浏览器。
        8. 在集成设置中提示时上传此文件。


## Google Cloud 文本转语音

[Google Cloud text-to-speech](https://cloud.google.com/text-to-speech/) 可将文本转换为[50 多种语言和变体的 380 多种声音](https://cloud.google.com/text-to-speech/docs/voices)的类人语音。它应用了语音合成领域的突破性研究和 Google 强大的神经网络，以提供高保真音频。借助这个易于使用的 API，您可以与用户创建逼真的交互，从而改变客户服务、设备交互和其他应用。

### 定价

Cloud text-to-speech API 按月计费，费用基于发送到该服务以合成音频的字符数。有关最新定价，请参见[此处](https://cloud.google.com/text-to-speech/pricing)。

### 文本转语音配置

以下设置可以在集成选项以及 [**Speak**](/home-assistant/actions/tts.speak/) 动作的 **Options** 字段中进行配置。

{% configuration %}
encoding:
  description: "默认音频编码。有关支持的值，请参见 [Google Cloud text-to-speech API 参考](https://cloud.google.com/text-to-speech/docs/reference/rest/v1/AudioEncoding)。"
  required: false
  type: string
  default: mp3
gain:
  description: >
    默认音量增益，单位为分贝。支持的值范围为 `-96.0` 到 `16.0`。
    如果未设置，或设置为 0.0（dB），则以正常的原始信号幅度播放。
    值为 `-6.0`（dB）时，播放幅度约为正常原始信号幅度的一半。
    值为 `+6.0`（dB）时，播放幅度约为正常原始信号幅度的两倍。
    我们强烈建议不要超过 `+10`（dB），因为超过该值后响度通常不会再有效提升。
  required: false
  type: float
  default: 0.0
gender:
  description: "默认语音性别。有关支持的语音和性别，请参见 [Google Cloud text-to-speech 语音文档](https://cloud.google.com/text-to-speech/docs/voices)。"
  required: false
  type: string
  default: neutral
language:
  description: "语音的默认语言，例如 `en-US`。有关支持的语言，请参见 [Google Cloud text-to-speech 语音文档](https://cloud.google.com/text-to-speech/docs/voices)。"
  required: false
  type: string
  default: en-US
pitch:
  description: "语音的默认音高。支持的值范围为 `-20.0` 到 `20.0`。"
  required: false
  type: float
  default: 0.0
profiles:
  description: "要应用的默认音频配置文件。有关支持的值，请参见 [Google Cloud 音频配置文件文档](https://cloud.google.com/text-to-speech/docs/audio-profiles)。"
  required: false
  type: list
  default: []
speed:
  description: "语音的默认语速。支持的值范围为 `0.25` 到 `4.0`。"
  required: false
  type: float
  default: 1.0
text_type:
  description: "默认文本类型。使用 `text` 或 `ssml`。更多信息请参见 [Google Cloud SSML 文档](https://cloud.google.com/text-to-speech/docs/ssml)。"
  required: false
  type: string
  default: "text"
voice:
  description: "默认语音名称，例如 `en-US-Wavenet-F`。设置后将覆盖 `language` 和 `gender`。有关支持的语音，请参见 [Google Cloud text-to-speech 语音文档](https://cloud.google.com/text-to-speech/docs/voices)。"
  required: false
  type: string
{% endconfiguration %}

### 使用 Chirp 3: HD 语音进行流式传输

当您使用 [Chirp 3: HD 语音](https://cloud.google.com/text-to-speech/docs/chirp3-hd)时，Home Assistant 会以流式方式传输响应。它每次向 Google Cloud 发送一句话，并在整个响应就绪之前就开始播放音频。例如，使用语音助手时，您可以更早听到答案，尤其是当答案较长时。

要使用流式传输，请将 **Default voice name (overrides language and gender)** 设置为 Chirp 3: HD 语音，例如 `en-US-Chirp3-HD-Charon`。您可以更改语速，但流式传输仅适用于以下设置：

- **Default pitch of the voice** 和 **Default volume gain (in dB) of the voice** 为 `0`。
- **Default audio profiles** 为空。
- **Default text type** 为 `text`。

这也适用于您在 **Speak** 动作中设置的选项。如果您使用其他语音或更改了这些设置之一，Home Assistant 会先生成完整音频，然后再播放。

### 在自动化中使用 Google Cloud 文本转语音

要在自动化或脚本中播放消息，请使用 [**Speak**](/home-assistant/actions/tts.speak/) 动作，并选择您的 Google Cloud 文本转语音实体作为目标。

要从自动化或脚本中播报消息：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下，选择您的 Google Cloud 文本转语音实体。
6. 在该目标显示的动作中，选择 **Speak**。要使用 Google Cloud 特定的设置，请在 **Options** 中进行设置。有关支持的选项，请参见[文本转语音配置](#text-to-speech-configuration)。
7. 选择要在其上播放消息的 **Media player entity**，设置 **Message**，并根据需要设置其他选项。
8. 选择 **Save**。

如果您仍在 `configuration.yaml` 中使用旧版 Google Cloud 文本转语音平台，请使用 [**Say a TTS message**](/home-assistant/actions/tts.say/) 动作。在 YAML 中，旧版 Google Cloud 动作为 `tts.google_cloud_say`。

## Google Cloud 语音转文本

[Google Cloud speech-to-text](https://cloud.google.com/speech-to-text) 可将音频转换为文本转录，支持 [125 种语言和变体](https://cloud.google.com/speech-to-text/docs/speech-to-text-supported-languages)。

### 定价

Speech-to-text 按每月该服务成功处理的音频量计费，以一秒为增量计算。有关最新定价，请参见[此处](https://cloud.google.com/speech-to-text/pricing)中的 Speech-to-text v1 API。

### 语音转文本配置

{% configuration %}
stt_model:
  description: "[此处](https://cloud.google.com/speech-to-text/docs/transcription-model)列出的转录模型之一。默认为 `latest_short`，因为这是推荐的模型。如果您收到：`400 Invalid recognition 'config': The requested model is currently not supported for language : <language code>`，请尝试将其更改为旧版的 `command_and_search`。"
  required: false
  type: string
{% endconfiguration %}
