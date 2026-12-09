---
title: "使用 AI 创建个性"
related:
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: Assistant with Home Assistant Link
  - docs: /voice_control/voice_remote_local_assistant/
    title: Local Assistant pipeline
  - url: https://www.nabucasa.com
    title: Home Assistant Link
  - docs: /integrations/google_generative_ai_conversation/
    title: Google Generative AI integration
  - docs: /integrations/openai_conversation/
    title: OpenAI Conversation integration
  - docs: /voice_control/voice_remote_expose_devices/
    title: Exposing entities to voice assistants
    
---

您可以通过使用 AI 对话代理（conversation agent）为您的语音助手赋予个性。

## 在 Assist 中使用 AI 能做什么？

使用基于 AI 的{% term "conversation agent" %}，您的{% term assistant %}可以执行以下操作：

- 以您在对话代理的**指令**中描述的角色风格进行回答。例如，超级马里奥。
- 理解您自由表达的请求，而不仅仅是内置的句子。
- 控制您暴露给 Assist 的{% term entities %}，运行您暴露的{% term scripts %}，并回答关于它们的问题。例如，它可以打开灯或告诉您客厅的温度。为此，对话代理需要**设备控制**这组{% term "AI tools" %}。新建的对话代理默认已选中它。在 Ollama 中，您需要自行选择。Ollama 模型也必须支持工具。详情请参阅 [Ollama 集成](/home-assistant/integrations/ollama/#controlling-home-assistant)。

要获得最佳效果，请遵循[最佳实践](/home-assistant/voice_control/best_practices/)。例如，为您的区域和实体取容易说出口的名称。

观看这段 1 分钟的短片，了解 Assist 如何使用 AI 控制智能家居。

<lite-youtube videoid="KXoIpwKsekY" videotitle="Demo of using Assist with an AI to control your smart home!"></lite-youtube>

## 有哪些 AI 集成可用？

许多 AI 集成会添加使用 AI 的对话代理。其中一些使用云端服务。例如，[OpenAI](/home-assistant/integrations/openai_conversation/)、[Anthropic](/home-assistant/integrations/anthropic/) 和 [Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/)。另一些则在您自己的硬件上运行模型。例如，[Ollama](/home-assistant/integrations/ollama/)。有关 AI 集成的完整列表，请参阅 [AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)。

AI 模型变化频繁。要比较不同模型与 Home Assistant 配合的效果，请参阅 [Home Assistant 数据集报告](https://github.com/allenporter/home-assistant-datasets/tree/main/reports)。例如，它们展示了每个模型控制设备和回答问题的效果如何。

## 创建具有 AI 个性的助手

使用此流程创建一个以某个角色身份回答问题的{% term assistant %}。例如，超级马里奥。您需要设置一个使用 AI 的{% term "conversation agent" %}，在其指令中描述该角色，然后创建一个使用此对话代理的助手。

前提条件：

- Home Assistant 的管理员账户。
- 已设置并带有对话代理的 [AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)。例如，[Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/)。它有免费方案。具体步骤请参阅您的 AI 集成的文档。
  - 大多数 AI 集成在设置时会添加一个对话代理。例如，OpenAI 会添加 **OpenAI Conversation**。
  - 对于在您自己硬件上运行的模型，请设置 [Ollama](/home-assistant/integrations/ollama/)。Ollama 本身不会添加对话代理。在其集成页面上，选择**添加对话代理**，然后选择一个模型。
  - 角色设置属于对话代理。每个使用此对话代理的助手都会以该角色身份回答。如果另一个助手已经在使用它，请为该角色添加一个单独的对话代理：在您的 AI 集成页面上，选择**添加对话代理**。
- 要让角色控制您的设备：需要暴露给{% term Assist %}的{% term entities %}。具体步骤请参阅[向语音助手暴露实体](/home-assistant/voice_control/voice_remote_expose_devices/)。

要创建具有 AI 个性的助手：

1. 前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}，然后选择**添加助手**。
2. 在**配置**下，为助手输入一个**名称**，并选择**语言**。
   - 例如，输入 `Super Mario`。
3. 在**对话代理**下，选择您的 AI 集成的对话代理。
4. 在其旁边，选择**代理设置** {% icon "mdi:cog" %}，并描述该角色。
   - 在**指令**字段中，描述角色应如何回答。例如，输入 `You are Super Mario from Mario Bros. Be funny.`
   - 在 **AI 工具**下，选择**设备控制**以让角色控制您的设备。例如，它可以打开灯。如果只想与角色聊天，请清除所有{% term "AI tools" %}组。
     - **设备控制**只能控制[已暴露](/home-assistant/voice_control/voice_remote_expose_devices/)给 Assist 的{% term entities %}。
     - 如果{% term "voice satellites" %}或非管理员用户使用此助手，请不要选择 **Home Assistant**。只有管理员才能使用 Home Assistant AI 工具。来自语音卫星设备和其他用户的请求将会失败，**设备控制**也会停止工作。如果您自己想使用 Home Assistant AI 工具，请为它们设置一个单独的助手。具体步骤请参阅[为 Home Assistant AI 工具设置单独的助手](/home-assistant/integrations/llm/#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools)。
   - 要查看更多选项，请清除**推荐模型设置**。例如，有关 OpenAI 的选项，请参阅 [Model](/home-assistant/integrations/openai_conversation/#model)。
   - 选择**提交**。如果对话框显示更多选项，请再次选择**提交**。
5. 决定是否保持**优先在本地处理命令**开启。它默认是开启的。

   ![Prefer handling commands locally toggle](/home-assistant/images/assist/fallback-assist-toggle.png)

   - 如果保持开启，内置的 **Home Assistant** 对话代理会首先处理每条命令。如果它理解该命令，就会立即执行并回答。例如，它会打开灯。回答很快，但没有个性。它无法理解的命令会发送到您的 AI 对话代理。如果您想要快速回答，并且不介意角色并非总是回答，请保持开启。
   - 如果关闭它，内置的 **Home Assistant** 对话代理将不会处理您的命令。它们会发送到您的 AI 对话代理。回答需要更长时间，但会由角色回答。例如，如果您的角色是圣诞老人且绝不应脱离角色，请关闭它。
   - 无论此设置开启还是关闭，您的[句子触发器](/home-assistant/triggers/conversation/)都会首先运行。如果某条命令匹配一个句子触发器，您的自动化会处理它。该命令随后不会发送到您的 AI 对话代理。
6. 要通过语音与角色对话，请在**语音转文本**和**文本转语音**下，选择将您的语音转换为文本以及将回答转换为语音的引擎。
   - 您的 AI 对话代理不会将语音转换为文本或将文本转换为语音。您在此处选择的引擎会完成这些工作。例如，如果您有 Home Assistant Link 订阅，请选择 **Home Assistant Link**。
   - 在**文本转语音**下，您可以选择适合该角色的声音。
7. 选择**创建**。
8. 要测试该助手，在 **Assist** 卡片上，选择新助手的三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**开始对话**。
9. 向角色提问。例如，询问 `Who are you?`
   - 结果：角色以其自己的风格回答。

如果对话代理没有回答，请参阅您的 AI 集成的故障排除部分。例如，请参阅 [OpenAI 故障排除](/home-assistant/integrations/openai_conversation/#troubleshooting)。

## 教程：使用 OpenAI 设置 Assist

来自 Home Assistant Release Party 2024.6 直播的分步教程，包含一些背景信息。

<lite-youtube videoid="xMFC8yaVtpI" videoStartAt="176" videotitle="Home Assistant Release Party 2024.6"></lite-youtube>

## 在您的设备上使用 AI 语音助手

要了解如何在您的设备上使用 AI 助手，请根据您想要用来与之交互的硬件，参阅以下教程之一：

- [ESP32-S3-BOX 语音助手](/home-assistant/voice_control/s3_box_voice_assistant/)
- [使用 ATOM Echo 的 13 美元语音助手](/home-assistant/voice_control/thirteen-usd-voice-remote/)
- [Android 上的 Assist](/home-assistant/voice_control/android/)
- [Apple 上的 Assist](/home-assistant/voice_control/apple/)

## 演示

观看这段对 AI 马里奥角色的采访

<lite-youtube videoid="eLx8_NAqptk" videotitle="Give your voice assistant personality using the OpenAI integration"></lite-youtube>
