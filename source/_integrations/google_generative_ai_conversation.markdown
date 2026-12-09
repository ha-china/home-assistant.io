---
description: 有关如何将 Google Gemini 集成为对话代理的说明
ha_release: 2023.6
ha_domain: google_generative_ai_conversation
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /voice_control/assist_create_open_ai_personality/
    title: 创建 AI 个性
  - url: https://aistudio.google.com/app/apikey
    title: Google Gemini API 密钥
  - url: https://ai.google.dev/
    title: Google AI
---

**Google Gemini** {% term integration %} 集成为 Home Assistant 添加了由 [Google Gemini](https://ai.google.dev/) 驱动的对话代理、语音转文字和文字转语音实体。可以选择允许该对话代理控制 Home Assistant。

控制 Home Assistant 的方式是让 AI 访问**设备控制**这组工具。您可以在 {% my voice_assistants title="已公开实体页面" %} 中控制它可以访问哪些设备和实体。AI 可以为您提供有关设备的信息并控制它们。

当您通过 {% term assistant %} 与 Google Gemini 对话代理交谈时，Home Assistant 会首先检查您的[句子触发器](/home-assistant/triggers/conversation/)。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 `conversation.process` 动作），句子触发器不会运行。当您回答对话代理的后续问题时，句子触发器也不会运行。

此集成需要 API 密钥才能使用，[您可以在此处生成](https://aistudio.google.com/app/apikey)，并且您需要位于[可用区域](https://ai.google.dev/gemini-api/docs/available-regions)之一。

{% include integrations/config_flow.md %}

## 生成 API 密钥

API 密钥用于对 Google Gemini API 的请求进行身份验证。要生成 API 密钥，请执行以下步骤：

- 访问 [API 密钥页面](https://aistudio.google.com/app/apikey)以获取用于配置集成的 API 密钥。

在同一页面上，您可以看到您的方案：如果关联的 Google Cloud 项目未启用结算，则为*免费*；如果关联的 Google Cloud 项目已启用结算，则为*按量付费*。
各方案的比较请参见[此定价页面](https://ai.google.dev/pricing)。主要区别包括：免费方案有速率限制，且免费的提示/回复会被用于产品改进。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Instructions:
  description: 给 AI 的指令，说明它应如何响应您的请求。使用 [Home Assistant 模板](/home-assistant/docs/templating/)编写。
AI tools:
  description: "**设备控制**仅访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可访问所有内容，但仅适用于管理员，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。"
Recommended settings:
  description: 如果启用，将选择推荐的模型和设置。
{% endconfiguration_basic %}

如果您选择不使用推荐设置，可以配置以下选项：

{% configuration_basic %}
Model:
  description: 用于生成回复的模型。
Temperature:
  description: 支持自定义采样的模型在回复中允许的创造性程度。值越高，回复越随机、越多样。
Top P:
  description: top-p 采样的概率阈值。此设置仅适用于支持自定义采样的模型。
Top K:
  description: 生成期间要考虑的最高得分 token 数量。此设置仅适用于支持自定义采样的模型。
Maximum Tokens to Return in Response:
  description: AI 模型应生成的单词或“token”的最大数量。
Thinking budget:
  description: 模型生成回复之前内部推理的 token 预算（仅限 Gemini 2.5 模型）。将其设置为 `-1` 可让模型自动决定，设置为 `0` 可禁用推理（不适用于 Gemini 2.5 Pro），或设置为正数以使用自定义预算。
Thinking level:
  description: Gemini 3 及更高版本文本模型（包括最新文本别名）的内部推理级别。您可以选择 **Minimal**、**Auto**、**Low**、**Medium** 或 **High**。**Minimal** 在 Pro 模型、最新文本别名以及 Gemini 3.6 及更高版本模型上不可用（Gemini 3.6 Flash 除外，Flash-Lite 也不支持）。如果您选择的级别不受支持，集成将使用模型默认值并保留您保存的选择。例如，当您选择 **Minimal** 时，Gemini 3.8 会使用模型默认值。Gemini 2.5 模型则改用思考预算。
Safety settings:
  description: 不同[有害类别](https://ai.google.dev/gemini-api/docs/safety-settings)的阈值。
Enable Google Search tool:
  description: 使模型能够[查询 Google 搜索](https://ai.google.dev/gemini-api/docs/grounding)。只有在 **AI 工具**中未选择任何内容时才能启用。请参阅下文了解与**设备控制**配合使用的变通方法。
{% endconfiguration_basic %}

Temperature、top-p 和 top-k 适用于版本号在 3.6 之前的数字版本 Gemini 模型，但 Gemini 3.5 Flash-Lite 和 Gemini 3.5 Transcribe 除外。它们也适用于 Gemini Robotics-ER 1.6 和非 Gemini 模型。对于其他 Gemini 模型（包括最新文本别名），集成会在请求中省略这些设置并使用模型默认值。当您切换回支持自定义采样的模型时，您保存的值仍然可用。无法识别的旧版 Gemini 模型可能会使用其默认值而不是您保存的值。

对于文字转语音，相同的模型特定行为也适用于 temperature。思考设置适用于受支持的文本模型。切换模型会保留您保存的设置，而选择推荐设置会重置可配置选项。

## Google 搜索

由于 API 的限制，我们无法将 [Google 搜索工具](https://ai.google.dev/gemini-api/docs/grounding)与其他工具一起使用。请求会失败并返回 `400 INVALID_ARGUMENT. {'error': {'code': 400, 'message': 'Tool use with function calling is unsupported', 'status': 'INVALID_ARGUMENT'}}`。
但您可以采用以下变通方法，将一个脚本公开给语音助手。该脚本会调用一个仅启用了 Google 搜索工具的 Google Gemini 对话代理。

{% details "Google 搜索工具的变通方法" %}

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Google Gemini**。
2. 选择 **添加对话代理**。
3. 在 **AI 工具**下，清除**设备控制**以及任何其他已选择的 AI 工具集。
4. 清除**推荐模型设置**。
   - 结果：会出现更多选项。
5. 选择 **启用 Google 搜索工具**。
6. 增加**回复中返回的最大 token 数**。
7. 选择 **提交**。
8. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}，选择 **创建脚本** > **创建新脚本**。
9. 选择 **菜单** {% icon "mdi:dots-vertical" %} > **在 YAML 中编辑**，然后输入以下内容。将 `conversation.google_generative_ai_2` 更改为您在第 2 步中添加的对话代理的实体 ID：

    ```yaml
    sequence:
      - action: conversation.process
        metadata: {}
        data:
          agent_id: conversation.google_generative_ai_2
          text: "{{ query }}"
        response_variable: result
      - variables:
          result:
            response: "{{ result.response.speech.plain.speech }}"
      - stop: ""
        response_variable: result
    alias: "Assist: Search Google"
    description: >-
      Uses Google Search to answer questions that are completely unrelated to
      the smart home, and focus on current events or information in real time,
      such as the current president, last night's game results, or release
      dates.
    fields:
      query:
        selector:
          text: null
        name: Query
        description: The query to search Google for
        required: true
    ```

10. 选择 **保存**。
11. 选择 **菜单** {% icon "mdi:dots-vertical" %} > **设置** > **语音助手**。
12. 在 **公开**下，打开 **Assist**。

{% enddetails %}

## 在自动化中使用 Google Gemini 文字转语音

**Google Gemini** 集成会添加一个文字转语音实体。要从自动化或脚本中播放语音消息，请使用 [**Speak**](/home-assistant/actions/tts.speak/) 动作，并选择您的 Google Gemini 文字转语音实体作为目标。

要从自动化或脚本中播放语音消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择 **添加动作**。
5. 选择您要控制的对象。在**按目标**下，选择您的 Google Gemini 文字转语音实体。
6. 从该目标显示的动作中，选择 **Speak**。要选择 Gemini 语音，请在**选项**中设置 `voice`。有关支持的选项，请参阅 [Google Gemini 文字转语音动作选项](#google-gemini-text-to-speech-action-options)。
7. 选择要在其上播放消息的**媒体播放器实体**，设置**消息**，并设置您想使用的其他任何选项。
8. 选择 **保存**。

{% details "YAML 配置示例" %}

```yaml
action: tts.speak
target:
  entity_id: tts.google_ai_tts
data:
  media_player_entity_id: media_player.living_room
  message: "Say cheerfully: Have a wonderful day!"
  options:
    voice: achernar
```

{% enddetails %}

### Google Gemini 文字转语音动作选项

{% configuration %}
voice:
  description: "用于生成语音的语音名称。默认为 `zephyr`。有关可用的语音，请参阅 [Google AI 语音生成文档](https://ai.google.dev/gemini-api/docs/speech-generation#voices)。"
  required: false
  type: string
{% endconfiguration %}

Google Gemini 会自动检测输入语言。有关支持的语言，请参阅 [Google AI 语音生成文档](https://ai.google.dev/gemini-api/docs/speech-generation#languages)。

## 与超级马里奥交谈

您可以使用 Google Gemini 按照[超级马里奥语音助手教程](/home-assistant/voice_control/assist_create_open_ai_personality/)操作，让他控制您家中的设备。

该教程使用的是 OpenAI，但您可以使用 Google Gemini 集成采用相同的方法。

## 视频教程

本视频教程讲解了如何设置 Google Gemini、如何在您到家时将 AI 生成的消息发送到您的智能音箱，以及如何在有人按门铃时立即分析门铃摄像头拍摄的图像。

<lite-youtube videoid="ivoYNd2vMR0" videotitle="AI in Home Assistant - A Complete Guide!" posterquality="maxresdefault"></lite-youtube>

## 故障排除

- 为了帮助诊断问题，在 {% term "`configuration.yaml`" %} 中添加以下内容以开启详细日志记录可能会有所帮助：

```yaml
logger:
  logs:
    homeassistant.components.conversation: debug
    homeassistant.components.conversation.chat_log: debug
    homeassistant.components.google_generative_ai_conversation: debug
```

## 移除集成

{% include integrations/remove_device_service.md %}
