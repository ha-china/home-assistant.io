---
description: 在 Home Assistant 中使用 OpenAI 模型作为对话代理、AI 任务、语音转文字和文字转语音。
ha_release: 2023.2
ha_domain: openai_conversation
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /voice_control/assist_create_open_ai_personality/
    title: 创建 AI 个性
  - url: https://platform.openai.com/account/api-keys
    title: OpenAI API 密钥
  - url: https://www.openai.com
    title: OpenAI
---

**OpenAI** {% term integration %} 集成为 Home Assistant 添加由 [OpenAI](https://www.openai.com) 提供支持的对话代理、AI 任务、语音转文字和文字转语音功能。

控制 Home Assistant 是通过向 AI 提供**设备控制**工具集来实现的。你可以在 {% my voice_assistants title="已公开实体页面" %} 中控制它可以访问哪些设备和实体。AI 可以为你提供有关设备的信息并控制它们。

当你通过 {% term assistant %} 与 OpenAI 对话代理交谈时，Home Assistant 会首先检查你的[句子触发器](/home-assistant/triggers/conversation/)。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当你直接调用对话代理时（例如使用 `conversation.process` 动作），句子触发器不会运行。当你回答对话代理的后续问题时，句子触发器也不会运行。

此集成需要 API 密钥才能使用，[你可以在此处生成密钥。](https://platform.openai.com/account/api-keys)。这是一项付费服务，我们建议你在 [OpenAI 门户](https://platform.openai.com/account)中密切关注你的费用，并配置[用量限制](https://platform.openai.com/account/billing/limits)，以避免因使用该服务而产生意外费用。

## 前提条件

{% important %}
此集成仅适用于官方 OpenAI API 端点，不支持与 OpenAI API 兼容的第三方服务、代理或其他后端。如果你需要支持其他提供商，可以考虑使用 [OpenRouter 集成](/home-assistant/integrations/open_router/)作为替代方案。
{% endimportant %}

OpenAI 密钥用于对 OpenAI API 的请求进行身份验证。要生成 API 密钥，请执行以下步骤：

- 登录 [OpenAI 门户](https://platform.openai.com/account)或注册一个账户。
- 使用有效的信用卡启用账单功能。
- 配置[用量限制](https://platform.openai.com/account/billing/limits)。
- 访问 [API 密钥页面](https://platform.openai.com/account/api-keys)以获取用于配置集成的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "来自 OpenAI 的用于身份验证的 API 密钥。"
{% endconfiguration_basic %}

要在设置完成后更改 API 密钥，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 OpenAI 集成条目上的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**重新配置**。

{% include integrations/option_flow.md %}

该集成提供以下类型的服务。每种类型在集成页面上都有自己的按钮，例如**添加对话代理**。

- [对话代理](/home-assistant/integrations/conversation/)
- [AI 任务](/home-assistant/integrations/ai_task/)
- AI 任务评估
- [语音转文字（STT）](/home-assistant/integrations/stt/)
- [文字转语音（TTS）](/home-assistant/integrations/tts/)

对话代理和 AI 任务具有以下配置选项。某些选项仅对其中之一或某些模型可用。

{% configuration_basic %}
Instructions:
  description: 关于 AI 应如何响应你的请求的指令。使用 [Home Assistant 模板](/home-assistant/docs/templating/)编写。仅对对话代理可用。
AI tools:
  description: "**设备控制**仅访问你[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可访问所有内容，且仅对管理员有效，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。仅对对话代理可用。"
Recommended model settings:
  description: 如果启用，将选择推荐的模型和设置。默认启用。
{% endconfiguration_basic %}

如果你关闭**推荐模型设置**，则可以配置以下选项：

{% configuration_basic %}
Model:
  description: GPT 语言模型用于文本生成。你可以在 [ChatGPT 文档](https://platform.openai.com/docs/models)中找到有关可用模型的更多详细信息。默认值为 "gpt-4o-mini"。
Maximum tokens to return in response:
  description: AI 模型在其响应中可以生成的最大 token 数。默认值为 3000。更多信息请参阅 [OpenAI 补全文档](https://platform.openai.com/docs/guides/completion/introduction)。
Temperature:
  description: 一个决定模型在生成文本时应使用的创造性和冒险程度的值。较高的 temperature 意味着模型更可能生成意想不到的结果，而较低的 temperature 会产生更确定性的结果。接受 0 到 2 之间的值。默认值为 1。对于 `gpt-5` 和 `gpt-6` 模型，仅在**推理力度**设置为**无**时适用。更多信息请参阅 [OpenAI 补全文档](https://platform.openai.com/docs/guides/completion/introduction)。
Top P:
  description: temperature 的替代方案。Top P 将模型限制为概率之和等于 Top P 值的最可能的词。较低的 Top P 意味着模型只考虑最可能的词。较高的 Top P 意味着它也会考虑不太可能的词。接受 0 到 1 之间的值。默认值为 1。对于 `gpt-5` 和 `gpt-6` 模型，仅在**推理力度**设置为**无**时适用。更多信息请参阅 [OpenAI 补全 API 参考](https://platform.openai.com/docs/api-reference/completions/create#completions/create-top_p)。
Store requests and responses in OpenAI:
  description: 如果启用，OpenAI 将存储请求和响应，你可以在 OpenAI 仪表盘日志中查看它们。默认禁用。
Service tier:
  description: 可用的服务层级包括 Auto、Standard、Flex 和 Priority。Flex 层级以较慢的响应时间换取更低的成本，这对于后台自动化可能很有用。[优先处理](https://openai.com/api-priority-processing/)以更高的价格提供比 Standard 层级显著更低且更一致的延迟。Auto 是默认值，它使用[项目设置](https://platform.openai.com/settings/organization/projects)。有关支持的模型的详细信息，请参阅[定价](https://developers.openai.com/api/docs/pricing)。当所选层级由于容量或爬坡速率限制而不可用时，请求将按 Standard 层级处理，并按 Standard 层级价格收费。
Pro mode:
  description: 执行更多的模型运算，以提高困难任务的可靠性并返回单个最终答案。当质量比延迟和 token 用量更重要时启用它。Pro 模式会汇总为产生最终答案而执行的模型运算，并按所选模型的标准 token 费率对这些 token 计费。Pro 模式比标准模式执行更多的模型运算，从而增加 token 用量和成本。此参数仅适用于 GPT-5.6 及更高版本；现有的 Pro 模型 ID 保持其当前的行为和定价。
Enable web search:
  description: 启用 OpenAI 提供的[网页搜索工具](https://openai.com/index/new-tools-for-building-agents/#web-search)。对话和 AI 任务子条目为支持的模型提供此选项。对于 AI 任务（包括具有结构化输出的任务），网页搜索和代码解释器可以一起启用。当**推理力度**选项设置为**最小**时不可用。
Search context size:
  description: 搜索由一个单独的微调模型执行，该模型拥有自己的上下文和自己的[定价](https://platform.openai.com/docs/pricing#built-in-tools)。此参数控制从网络检索多少上下文以帮助该工具形成响应。搜索工具使用的 token 不会影响主模型的上下文窗口。这些 token 也不会从一轮延续到另一轮——它们仅用于形成工具响应，然后被丢弃。此参数会影响搜索质量、成本和延迟。
Include home location:
  description: 此参数允许在搜索期间使用你的 Home Assistant 实例的位置，以提供更相关的搜索结果。
Include links in web search results:
  description: 如果启用，答案可以包含搜索所使用的网页链接。如果禁用，将要求模型不包含来源引用。默认禁用。
Enable code interpreter tool:
  description: 允许模型运行 Python 代码来回答问题。默认禁用。某些模型不可用，例如 `gpt-5-pro` 和 Codex 模型。当**推理力度**选项设置为**最小**时也不可用。
Reasoning effort:
  description: 模型在回答之前进行推理的程度。更多的推理可以改善对困难问题的回答，但耗时更长且使用更多 token。仅适用于推理模型，例如 `o` 系列、`gpt-5` 和 `gpt-6`，但不适用于 `gpt-5-pro`。选项取决于模型，包括**无**、**最小**、**低**、**中**、**高**、**超高**和**最大**。默认值为**低**。
Reasoning summary:
  description: 模型推理摘要的长度和详细程度。选项包括**关闭**、**自动**、**简洁**和**详细**。**简洁**不适用于 `o` 系列模型。默认值为**自动**。仅适用于推理模型。
Image generation model:
  description: AI 任务用于生成图像的模型。仅适用于 AI 任务，且仅适用于支持图像生成的模型。默认值为 `gpt-image-2.5-flare`。
{% endconfiguration_basic %}

这些选项中的大多数位于对话框的第二步**模型特定选项**中。显示哪些选项取决于你选择的模型。

语音转文字（STT）子条目具有以下配置选项：

{% configuration_basic %}
Instructions:
  description: 可用于提高转录质量的指令，通过为模型提供额外的上下文，类似于你提示其他 LLM 的方式。模型将尝试匹配提示的风格、语言和上下文。你还可以使用它传入一个包含常见易误解单词的正确拼写的词典。请查看 [OpenAI 关于提示 STT 模型的指南](https://developers.openai.com/api/docs/guides/speech-to-text#prompting)以获取更多提示。此处不支持模板。
Model:
  description: 用于音频转录的语音转文字模型。选择 `gpt-4o-transcribe`、`gpt-4o-mini-transcribe` 或 `whisper-1`，或输入其他模型的名称。默认值为 `gpt-4o-mini-transcribe`。
{% endconfiguration_basic %}

文字转语音（TTS）子条目具有以下配置选项：

{% configuration_basic %}
Instructions:
  description: 关于 AI 应如何朗读你的文本的指令。你可以提示模型控制语音的各个方面，包括口音、情感范围、语调、模仿、语速、音调、耳语等。此处不支持模板。
Speed:
  description: 额外调整生成语音的速度。接受 0.25 到 4.0 之间的值，其中 1.0 为默认速度。

{% endconfiguration_basic %}

文字转语音始终使用 `gpt-4o-mini-tts` 模型。

AI 任务评估子条目具有以下配置选项：

{% configuration_basic %}
Model:
  description: 用于评估 AI 任务的模型。默认值为 `gpt-6-luna`。你也可以输入其他模型的名称。
{% endconfiguration_basic %}

## 通过电话与超级马里奥交谈

你可以使用 OpenAI 集成来[与超级马里奥交谈，并且如果需要，让它控制你家中的设备](/home-assistant/voice_control/assist_create_open_ai_personality/)。

## 已知限制

- 不支持一些较旧的模型，例如 `o1-mini`、`o1-preview` 和实时预览模型。如果你选择其中之一，Home Assistant 会显示**此模型不受支持，请选择其他模型**。

## 故障排除

{% details "OpenAI 再次要求输入 API 密钥" %}

### 症状："需要重新身份验证。请输入你更新后的 API 密钥。"

在 {% my integrations title="**设置** > **设备与服务**" %} 中，OpenAI 列在**需要注意**之下。当你选择**重新配置**时，对话框会显示消息"需要重新身份验证。请输入你更新后的 API 密钥。"

#### 描述

当 Home Assistant 启动该集成时，OpenAI 拒绝了该 API 密钥。例如，当密钥在 OpenAI 门户中被删除时会发生这种情况。

#### 解决方法

1. 在 [API 密钥页面](https://platform.openai.com/account/api-keys)上，创建一个新的 API 密钥。
2. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
3. 在**需要注意**下，在 OpenAI 卡片上选择**重新配置**。
4. 输入新的 API 密钥，然后选择**提交**。
   - 结果：集成被重新设置，OpenAI 不再列在**需要注意**之下。

{% enddetails %}

{% details "修复问题：需要组织验证" %}

### 症状："你的组织必须经过验证才能使用此模型。"

在 {% my repairs title="**设置** > **系统** > **修复**" %} 中，出现修复问题**需要组织验证**。当对话代理或 AI 任务使用需要经过验证的组织的模型时会出现此问题。

#### 描述

OpenAI 仅允许经过验证的组织使用某些模型。你选择的模型就是其中之一。详情请参阅 [OpenAI 关于组织验证的帮助文章](https://help.openai.com/en/articles/10910291-api-organization-verification)。

#### 解决方法

1. 在 [OpenAI 组织设置](https://platform.openai.com/settings/organization/general)中，选择**验证组织**，并按照步骤操作。
2. 等待最多 15 分钟。OpenAI 授予你对该模型的访问权限可能需要这么长时间。
3. 再次与对话代理交谈，或再次运行 AI 任务。
   - 结果：模型会回答。修复问题将保留在列表中，直到 Home Assistant 重启。
   - 如果你不想验证你的组织，请改为选择其他模型。为此，在 OpenAI 集成页面上，在对话代理或 AI 任务所在的行中，选择**重新配置对话代理**或**重新配置 AI 任务** {% icon "mdi:cog-outline" %}。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
