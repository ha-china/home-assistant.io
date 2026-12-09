---
description: 有关如何在 Home Assistant 中设置 Microsoft 文字转语音的说明。
ha_release: 0.57
ha_domain: microsoft
related:
  - docs: /actions/tts.speak/
    title: 朗读动作
  - docs: /voice_control/
    title: 语音助手
  - url: https://learn.microsoft.com/azure/ai-services/speech-service/text-to-speech
    title: Microsoft Azure 文字转语音文档
---

**Microsoft 文字转语音**（Text-to-speech）{% term integration %} 使用 [Azure AI 语音的文字转语音服务](https://learn.microsoft.com/azure/ai-services/speech-service/text-to-speech) 将文本转换为自然流畅的语音。

您可以用它让 Home Assistant 在您的媒体播放器上播报通知和提醒，或将其作为[语音助手](/home-assistant/voice_control/)的文字转语音引擎。

## 前提条件

要使用此集成，您需要一个 Azure 语音（Speech）资源的 API 密钥。语音资源的**免费（F0）**定价层每月免费提供 500,000 个字符的文字转语音额度。有关当前的限额和价格，请参阅 [Azure AI 语音定价](https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/)。

1. 使用您的 Microsoft 账户登录 [Azure 门户](https://portal.azure.com)。如果您还没有 Azure 订阅，请[创建一个](https://azure.microsoft.com)。
2. [创建 Azure 语音资源](https://portal.azure.com/#create/Microsoft.CognitiveServicesSpeechServices)。
   - 要使用免费层，请将**定价层**选择为 **Free F0**。
   - 记下您为该资源选择的**区域**。设置过程中需要用到它。
3. 资源创建完成后，打开它并前往**资源管理** > **密钥和终结点**。
4. 复制其中一个密钥。这就是您的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "您的 Azure 语音资源的密钥。详情请参阅[前提条件](#prerequisites)。"
Region:
  description: "您的 Azure 语音资源的区域，例如 **East US**。它必须与您创建资源时选择的区域一致。"
Language:
  description: "语音的默认语言，例如 **English (United States)**。"
Gender:
  description: "语音的性别。选择 **Female** 或 **Male**。"
Voice:
  description: "不带语言前缀的语音名称，例如 `JennyNeural` 或 `RyanNeural`。该语音必须适用于所选语言。语音列表请参阅 [Microsoft 语言和语音支持文档](https://learn.microsoft.com/azure/ai-services/speech-service/language-support?tabs=tts)。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

这些选项可让您调整语音的音色。更改后，集成会重新加载，并将新设置用于所有新消息。

{% configuration_basic %}
Speaking rate:
  description: "加快或减慢语速，以百分比表示。范围为 -100 到 100。默认值为 0。"
Volume:
  description: "提高或降低语音音量，以百分比表示。范围为 -100 到 100。默认值为 0。"
Pitch:
  description: "语音的音调，例如 `default`、`high` 或 `+10%`。默认值为 `default`。"
Pitch contour:
  description: "语音过程中音调的变化，采用 SSML `contour` 格式，例如 `(0%, -1st) (100%, +10st)`。此设置会覆盖**音调**设置。详情请参阅 [W3C SSML 规范](https://www.w3.org/TR/speech-synthesis/#pitch_contour)。留空则不更改音调轮廓。"
{% endconfiguration_basic %}

## 支持的功能

**Microsoft 文字转语音**集成提供以下实体。

### 文字转语音

- **文字转语音**
  - **描述**：使用您配置中的语言、性别和语音将文本转换为语音。您可以在 {% my voice_assistants title="**Settings** > **Voice assistants**" %} 下将其选为语音助手的文字转语音引擎。
  - **实体 ID**：默认为 `tts.microsoft_text_to_speech`

## 在自动化中使用 Microsoft 文字转语音

要从自动化或脚本中播放消息，请使用[**朗读**（Speak）](/home-assistant/actions/tts.speak/)动作，并选择您的 Microsoft 文字转语音实体作为目标。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**那么做**（Then do）部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**（By target）下，选择您的 Microsoft 文字转语音实体。
6. 在该目标显示的动作中，选择**朗读**。
7. 选择要播放消息的**媒体播放器实体**，并输入**消息**。
8. 可选：为此消息设置**语言**和**选项**。支持的选项请参阅[朗读动作的选项](#options-of-the-speak-action)。
9. 选择**保存**。

{% details "朗读动作的 YAML 示例" %}

{% example %}
action: |
  action: tts.speak
  target:
    entity_id: tts.microsoft_text_to_speech
  data:
    media_player_entity_id: media_player.living_room
    message: "There is a person at the front door."
{% endexample %}

{% enddetails %}

### 朗读动作的选项

要为单条消息使用不同的语音，请在**朗读**动作的**选项**字段中设置这些选项。如果不设置，集成将使用您配置中的值。

- `gender`：语音的性别，`female` 或 `male`。
- `type`：不带语言前缀的语音名称，例如 `RyanNeural`。该语音必须适用于消息的语言。

{% details "使用不同语言和语音的 YAML 示例" %}

{% example %}
action: |
  action: tts.speak
  target:
    entity_id: tts.microsoft_text_to_speech
  data:
    media_player_entity_id: media_player.living_room
    message: "There is a person at the front door."
    language: en-gb
    options:
      gender: male
      type: RyanNeural
{% endexample %}

{% enddetails %}

## 已知限制

- 您选择的语音必须适用于消息的语言。如果更改了语言，也请选择匹配的语音。
- 如果您的 API 密钥发生更改，请移除该集成，然后使用新密钥重新添加。

## 故障排除

{% details "设置时 API 密钥被拒绝" %}

### 症状：“API 密钥被拒绝”

设置集成时，表单显示 API 密钥被拒绝。

#### 解决方法

1. 确保您从 Azure 语音资源的**资源管理** > **密钥和终结点**中复制了完整的密钥。
2. 确保您选择的**区域**与 Azure 语音资源的区域一致。密钥只能在其资源所在区域使用。

{% enddetails %}

{% details "语音合成失败并报错 400" %}

### 症状：消息未被朗读，日志显示错误 400

当 Home Assistant 向 Microsoft 文字转语音服务发送消息时，没有任何播放。日志显示 HTTP 状态码 400（Bad Request）的错误。

#### 描述

语音必须适用于消息的语言。如果语音与语言不匹配，服务将无法合成语音并拒绝请求。当您在**朗读**动作中设置了不同的**语言**，或通过 `type` 选项设置了不同的语音，而没有同时更改另一个时，就可能出现这种情况。

#### 解决方法

1. 在 [Microsoft 语言和语音支持文档](https://learn.microsoft.com/azure/ai-services/speech-service/language-support?tabs=tts)中查看您的语言有哪些可用语音。
2. 确保语音与语言匹配：
   - 如果所有消息都出现此错误，请检查集成的**语言**和**语音**。要更改它们，请移除集成并重新添加。
   - 如果错误仅出现在某个特定的**朗读**动作中，请检查该动作的**语言**和 `type` 选项。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成后，如果不再需要，您还可以在 Azure 门户中删除该 Azure 语音资源。
