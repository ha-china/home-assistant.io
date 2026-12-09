---
description: 关于如何在 Home Assistant 中将 LiteLLM 代理集成为对话代理、语音转文本、文本转语音以及 AI 任务评估服务的说明
ha_release: 2026.8
ha_domain: litellm
---

[LiteLLM](https://www.litellm.ai/) {% term integration %} 允许您在 Home Assistant 中将 LiteLLM 代理用作对话代理、[语音转文本](/home-assistant/integrations/stt/)服务、[文本转语音](/home-assistant/integrations/tts/)服务或 [AI 任务](/home-assistant/integrations/ai_task/)评估服务。

LiteLLM 在众多模型提供商之前提供一个统一的 OpenAI 兼容 API，因此您可以通过一个端点使用几乎任何模型。这类似于 OpenRouter 这样的服务，额外的好处是如果您希望一切都在自己的掌控之下，可以自行运行 LiteLLM。此集成让您可以将 Home Assistant 指向任何 LiteLLM 代理，无论是托管实例还是您自托管的实例。

Home Assistant 会列出 LiteLLM 返回的所有模型，并根据每个模型定义的模式（mode）进行筛选。为对话代理选择支持聊天补全（chat completions）的模型，为语音转文本服务选择支持音频转录的模型，为文本转语音服务选择支持语音生成的模型，或为 AI 任务评估选择 `decisions` 或 `evaluation` 模式。代理的设置可能与模型后端实际具备的能力不匹配，因此 LiteLLM 或模型后端可能会拒绝不兼容的请求。

## 前提条件

在添加此集成之前，您需要满足以下条件：

- **一个 Home Assistant 可以访问的 LiteLLM 代理。** 这是集成连接的端点。您可以使用托管的 LiteLLM 代理，也可以[自行运行一个](https://docs.litellm.ai/docs/simple_proxy)。
- **代理上至少配置了一个模型。** 当您添加对话代理、语音转文本服务、文本转语音服务或 AI 任务评估时，集成会发现可用的模型。
- **一个 API 密钥（如果您的代理需要身份验证）。** 它用于授权 Home Assistant 向代理发出的请求。如果您的代理不需要身份验证，可以将其留空。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: 您的 LiteLLM 代理的基础 URL，包括主机和端口。如果缺少 OpenAI 的 `/v1` 路径，集成会自动附加。
API key:
  description: 可选的 LiteLLM API 密钥或虚拟密钥。如果您的代理不需要身份验证，请将其留空。
{% endconfiguration_basic %}

### 添加对话代理

集成设置完成后，为您想使用的模型添加一个对话代理：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择您的 LiteLLM 条目。
2. 选择 **Add conversation agent**。
3. 填写以下字段：

{% configuration_basic %}
Model:
   description: "用于对话代理的模型。该列表是从您的 LiteLLM 代理中发现的。"
Instructions:
   description: "指示 LLM 应如何响应。此字段支持[模板](/home-assistant/docs/configuration/templating/)。"
AI tools:
   description: "**Device control** 仅访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可访问所有内容，且仅适用于管理员，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。如果您不希望代理控制 Home Assistant，请将其留空。"
{% endconfiguration_basic %}

之后若要更改模型、指令或工具，请选择该对话代理并选择 **Reconfigure conversation agent**。

### 添加语音转文本服务

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择您的 LiteLLM 条目。
2. 选择 **Add speech-to-text service**。
3. 填写以下字段。如果您开启 **Custom prompt/keywords**，请选择 **Submit** 以显示 **Prompt** 和 **Keywords** 字段。

{% configuration_basic %}
Model:
  description: "用于转录语音的模型。该列表是从您的 LiteLLM 代理中发现的。"
Custom prompt/keywords:
  description: "开启后可发送可选的提示和关键词提示。并非每个后端都支持它们。如果后端不支持某个参数，它会拒绝请求，Assist 将无法转录您的语音。要解决此问题，请清空该字段或关闭此选项。关闭此选项也会移除已保存的提示和关键词。"
Prompt:
  description: "可选的转录上下文或指令，需与音频使用相同的语言。支持[模板](/home-assistant/docs/templating/)。"
Keywords:
  description: "以逗号分隔的单词或短语（例如名称），以帮助模型识别它们。支持[模板](/home-assistant/docs/templating/)。"
{% endconfiguration_basic %}

该服务会显示为一个以模型命名的语音转文本实体。在 [Assist 管道](/home-assistant/integrations/assist_pipeline/)中选择它。Home Assistant 发送管道语言时不带地区信息。例如，`en-US` 会作为 `en` 发送。

之后若要更改这些设置，请选择该语音转文本服务并选择 **Reconfigure speech-to-text service**。

### 添加文本转语音服务

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择您的 LiteLLM 条目。
2. 选择 **Add text-to-speech service**。
3. 填写以下字段：

{% configuration_basic %}
Model:
  description: "用于生成语音的模型。该列表是从您的 LiteLLM 代理中发现的。"
Voice:
  description: "用于朗读的语音。列表中显示的是 OpenAI 的语音。对于其他后端，请输入该后端的语音名称，例如 Kokoro 的 `af_bella`。"
{% endconfiguration_basic %}

该服务会显示为一个以模型命名的文本转语音实体。在 [Assist 管道](/home-assistant/integrations/assist_pipeline/)中选择它，或将其与 `tts.speak` 动作一起使用。要为单条消息使用不同的语音，请在该动作的 `options` 中设置 `voice`。

之后若要更改这些设置，请选择该文本转语音服务并选择 **Reconfigure text-to-speech service**。

### 添加 AI 任务评估

AI 任务评估使用决策模型回答问题，例如通过 [Evaluate](/home-assistant/actions/ai_task.evaluate/) 动作。LiteLLM 通过其 `/v1/decisions` 端点将问题发送给决策模型。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择您的 LiteLLM 条目。
2. 选择 **Add AI task evaluation**。
3. 选择模型：

{% configuration_basic %}
Model:
  description: "用于回答问题的决策模型。该列表是从您的 LiteLLM 代理中发现的。"
{% endconfiguration_basic %}

该服务会显示为一个以模型命名的 AI 任务实体。要在动作未指定实体时使用它，请在 [AI 任务](/home-assistant/integrations/ai_task/)设置的 **Decisions** 下选择它。您可以为评估任务附加 JPEG、PNG、WebP 和 GIF 图像。其他附件类型会被拒绝。

之后若要更改模型，请选择该 AI 任务评估并选择 **Reconfigure AI task evaluation**。

## 模型列表

当您添加或重新配置服务时，Home Assistant 会从 LiteLLM 读取每个模型的模式，并仅列出模式匹配的模型：

- **对话代理**：`chat` 或 `responses`
- **语音转文本服务**：`audio_transcription`
- **文本转语音服务**：`audio_speech`
- **AI 任务评估**：`decisions` 或 `evaluation`

LiteLLM 知道大多数托管模型的模式。自定义模型（例如您自己服务器上的语音模型）通常没有模式。没有模式的模型会出现在每个列表中。若要使其仅显示在正确的列表中，请在您的 LiteLLM 代理配置中的 `model_info` 下设置 `mode`：

```yaml
model_list:
  - model_name: local-whisper
    litellm_params:
      model: openai/Systran/faster-whisper-small
      api_base: http://192.168.1.10:8000/v1
    model_info:
      mode: audio_transcription
```

如果 Home Assistant 无法从代理读取模式，每个列表都会显示所有模型。当您的 API 密钥无权访问 `/model/info` 端点时，可能会发生这种情况。

## 支持的功能

对于您添加的每个对话代理，您可以像使用其他任何对话代理一样在 [Assist](/home-assistant/voice_control/) 中使用它。您可以在 [Assist 管道](/home-assistant/integrations/assist_pipeline/)中选择语音转文本和文本转语音实体。AI 任务评估实体只能由 [Evaluate](/home-assistant/actions/ai_task.evaluate/) 动作使用。它们不能用于生成数据或图像。

当您在 **AI tools** 中选择工具时，代理可以调用它们来与您的设备和实体交互。要选择 **Device control** 可以访问哪些设备和实体，请参阅[向 Assist 公开实体](/home-assistant/voice_control/voice_remote_expose_devices/)。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
