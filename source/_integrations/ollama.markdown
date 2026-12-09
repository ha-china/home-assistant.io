---
description: 有关如何集成 Ollama 的说明
ha_release: 2024.4
ha_domain: ollama
related:
  - docs: /docs/templating/
    title: Home Assistant 模板
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /triggers/conversation/
    title: 句子触发器
---

**Ollama** {% term integration %} 集成让您可以在自己的硬件上本地运行 AI。[Ollama](https://ollama.com/) 是一台在您家中的计算机上运行 AI 模型的服务器，而不是在云服务中运行。该集成将 Home Assistant 连接到您的 Ollama 服务器，并添加使用其模型的 {% term "conversation agents" %}（对话代理）和 AI 任务。

- 对话代理让您可以通过 {% term Assist %} 与模型对话。使用 **设备控制** 这组 {% term "AI tools" %}（AI 工具），它还可以为您提供设备信息并控制设备。它只能访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给 Assist 的 {% term entities %}（实体）。
- [AI 任务](/home-assistant/integrations/ai_task/) 让您的自动化和脚本使用模型生成数据。例如，它可以以您定义的结构返回数据。如果您的模型支持图像，它还可以描述摄像头图像。AI 任务仅接受图像作为附件。

当您通过 {% term assistant %}（助手）与 Ollama 对话代理对话时，Home Assistant 会首先检查您的[句子触发器](/home-assistant/triggers/conversation/)。如果其中之一匹配，则由句子触发器回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 `conversation.process` 动作），句子触发器不会运行。当您回答对话代理的后续问题时，它们也不会运行。

## 前提条件

1. 在您网络中的一台计算机上安装 Ollama 服务器。这台计算机将运行 AI 模型。Ollama 适用于 macOS、Linux 和 Windows。具体步骤请参阅 [Ollama 下载说明](https://ollama.com/download)。
2. 使 Ollama 服务器可以通过您的网络访问，以便 Home Assistant 能够连接到它。具体步骤请参阅 Ollama FAQ 中的 [如何在我的网络上公开 Ollama？](https://github.com/ollama/ollama/blob/main/docs/faq.mdx#how-can-i-expose-ollama-on-my-network)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: 您的 Ollama 服务器的 URL，例如 `http://192.168.1.10:11434`。
API key:
  description: 您的 Ollama 服务器的 API 密钥。如果您的 Ollama 服务器不需要身份验证，请留空。
{% endconfiguration_basic %}

## 配置选项

该集成在集成页面上将 {% term "conversation agents" %}（对话代理）和 AI 任务作为单独的条目添加。设置集成时，它还不会添加其中任何一项。

- 要添加一项，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Ollama**，然后选择 **添加对话代理** 或 **添加 AI 任务**。
- 要在之后更改某一项，请在其所在行中选择 **重新配置对话代理** 或 **重新配置 AI 任务** {% icon "mdi:cog-outline" %}。

如果该模型尚未在您的 Ollama 服务器上，Home Assistant 会在您保存对话代理或 AI 任务时下载它。**正在下载模型** 屏幕显示下载正在进行中。根据模型的大小，这可能需要很长时间。

对话代理和 AI 任务具有以下选项。**指令** 和 **AI 工具** 仅适用于对话代理。

{% configuration_basic %}
Name:
  description: 对话代理或 AI 任务的名称。您在添加时设置它。要在之后更改，请在其所在行中选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重命名**。对话代理的默认名称为 `Ollama Conversation`，AI 任务的默认名称为 `Ollama AI Task`。
Model:
  description: 要使用的 [Ollama 模型](https://ollama.com/library)。列表首先显示已经在您的 Ollama 服务器上的模型，标记为 **（已下载）**，然后是来自 Ollama 库的其他模型。您也可以输入任何其他模型的名称和标签。默认值为 `qwen3:4b-instruct`。
Instructions:
  description: 关于 AI 应如何响应您的请求的指令。它使用 [Home Assistant 模板](/home-assistant/docs/templating/) 编写。仅适用于对话代理。
AI tools:
  description: "**设备控制** 只能访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给 Assist 的实体。**Home Assistant** 可以访问所有内容，但它仅适用于管理员，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。只有支持[工具](https://ollama.com/search?c=tools)的模型才能使用 AI 工具。详情请参阅[设置带有设备控制的 Ollama 助手](#setting-up-an-ollama-assistant-with-device-control)。仅适用于对话代理。"
Context window size:
  description: 模型可以接受的输入 token 数量。对于带有 **设备控制** 的对话代理，这包括您公开的实体。默认值为 8192，最小值为 2048。较大的值支持拥有更多公开实体的家庭。较小的值在您的 Ollama 服务器上使用更少的内存。请选择您的模型支持的值。
Max history messages:
  description: 每个对话保留的最大消息数。较旧的消息将被丢弃。默认值为 20。输入 0 可保留所有消息。
Keep alive:
  description: Ollama 在一条消息之后将模型保留在内存中的秒数。输入 -1 可将其保留在内存中，或输入 0 可立即卸载。默认值为 -1。
Think before responding:
  description: 如果开启，模型会在响应之前思考其答案。这需要更长时间，但可以给出更好的答案。并非所有模型都支持思考。对于对话代理，请在 Assist 对话框中选择 **显示详情** 以查看模型的思考内容。默认关闭。
{% endconfiguration_basic %}

## 设置带有设备控制的 Ollama 助手

使用 **设备控制** 这组 {% term "AI tools" %}（AI 工具），Ollama {% term "conversation agent" %}（对话代理）可以控制您的设备、告诉您它们的状态，并运行您公开的 {% term scripts %}（脚本）。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。它只能访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给 {% term Assist %} 的 {% term entities %}（实体）。

前提条件：

- Home Assistant 中的管理员账户。
- 已设置 Ollama 集成。
- 您想要控制的实体已[公开给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/)。在您自己的硬件上运行的模型通常比云服务的模型小，而较小的模型更容易出错。因此，只公开您希望助手使用的实体。详情请参阅[公开（最少数量的）实体](/home-assistant/voice_control/best_practices/#expose-the-minimum-entities)。

要设置带有设备控制的 Ollama 助手：

1. 为您的设备添加一个对话代理。具体步骤请参阅[配置选项](#configuration-options)。
   - 输入一个 **名称**。例如，输入 `Ollama devices`。
   - 在 **模型** 下，选择一个支持工具的模型。只有这些模型才能使用 AI 工具。有关列表，请参阅 Ollama 库中的[支持工具的模型](https://ollama.com/search?c=tools)。
   - 在 **AI 工具** 下，选择 **设备控制**。
2. 可选：一些较小的模型在选择 AI 工具时对话效果不佳。如果您的模型属于这种情况，请以相同的方式添加第二个用于聊天的对话代理。
   - 输入一个 **名称**。例如，输入 `Ollama chat`。
   - 在 **模型** 下，选择相同的模型。
   - 在 **AI 工具** 下，清除所有 AI 工具集。
3. 为每个对话代理创建一个 {% term assistant %}（助手）。具体步骤请参阅[创建具有 AI 个性的助手](/home-assistant/voice_control/assist_create_open_ai_personality/#creating-an-assistant-with-an-ai-personality)。
   - 在 **对话代理** 下，选择 `Ollama devices`，第二个助手则选择 `Ollama chat`。
4. 在仪表盘上，在右上角选择 **Assist** {% icon "mdi:comment-processing-outline" %}。
   - 在窄屏幕上，它位于 **菜单** {% icon "mdi:dots-vertical" %} 下。在计算机上，您也可以按 <kbd>A</kbd>。
5. 在对话框顶部，选择助手的名称，并选择使用 `Ollama devices` 的助手。
   - 要聊天，请改为选择使用 `Ollama chat` 的助手。
   - Assist 对话框会记住您上次选择的助手。
   - 要将此助手设为默认，请将其设置为首选：前往 {% my voice_assistants title="**设置** > **语音助手**" %}，在 **Assist** 卡片上选择助手的三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **设为首选** {% icon "mdi:star" %}。使用首选助手的语音卫星设备随后也会使用它。当您尚未选择助手时，Assist 对话框会使用它。
6. 向助手询问您某个公开的实体。例如，询问 `厨房的灯开着吗？`
   - 结果：助手会以该实体的状态回答。
