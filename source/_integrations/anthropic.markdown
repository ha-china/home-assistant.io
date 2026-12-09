---
description: 将 Anthropic Claude 与 Home Assistant 集成的说明
ha_release: 2024.9
ha_domain: anthropic
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /voice_control/assist_create_open_ai_personality/
    title: 创建 AI 个性
  - url: https://console.anthropic.com/settings/keys
    title: Anthropic API 密钥
  - url: https://www.anthropic.com
    title: Anthropic
  - url: https://claude.ai
    title: Claude
---

**Anthropic** {% term integrations %} 为 Home Assistant 添加了由 [Anthropic](https://www.anthropic.com) 的 Claude 模型驱动的对话代理和 AI 任务实体。

控制 Home Assistant 的方式是让 AI 访问**设备控制**这组工具。您可以在 {% my voice_assistants title="已公开实体页面" %} 中控制它可以访问哪些设备和实体。AI 可以为您提供有关设备的信息并控制它们。

当您通过 {% term assistant %} 与 Anthropic 对话代理交谈时，Home Assistant 会首先检查您的[句子触发器](/home-assistant/triggers/conversation/)。如果其中之一匹配，则由句子触发器回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 `conversation.process` 动作），句子触发器不会运行。当您回答对话代理的后续问题时，句子触发器也不会运行。

法律声明：个人和爱好者欢迎使用 Anthropic API [进行个人使用](https://support.anthropic.com/en/articles/8987200-can-i-use-the-claude-api-for-individual-use)，但无论您是个人还是代表公司，API 的使用均受其[商业服务条款](https://www.anthropic.com/legal/commercial-terms)约束。

## 前提条件

- 此集成需要 API 密钥才能使用，[您可以在此处生成](https://console.anthropic.com/settings/keys)。
- 这是一项付费服务，我们建议您在 [Anthropic 门户](https://console.anthropic.com/settings/cost)中密切关注您的费用。

### 生成 API 密钥

Anthropic API 密钥用于对 Anthropic API 的请求进行身份验证。要生成 API 密钥，请执行以下步骤：

1. 登录 [Anthropic 门户](https://console.anthropic.com)或注册一个账户。
2. 在[套餐页面](https://console.anthropic.com/settings/plans)上使用有效的信用卡启用计费。
3. 访问 [API 密钥页面](https://console.anthropic.com/settings/keys)以获取用于配置集成的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "来自 Anthropic 的用于身份验证的 API 密钥。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

该集成提供以下类型的子条目：

- [对话](/home-assistant/integrations/conversation/)
- [AI 任务](/home-assistant/integrations/ai_task/)

{% configuration_basic %}
Instructions:
  description: 给 AI 的关于如何响应您请求的指令。使用 [Home Assistant 模板](/home-assistant/docs/templating/)编写。
AI tools:
  description: "**设备控制**仅访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可访问所有内容，且仅对管理员有效，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。"
Recommended settings:
  description: 如果启用，将选择推荐的模型和设置。
{% endconfiguration_basic %}

如果您选择不使用推荐设置，可以配置以下选项：

{% configuration_basic %}
Model:
  description: 将用于完成您提示词的模型。更多详情和选项请参阅[模型概览](https://platform.claude.com/docs/en/models/overview)。
Maximum tokens to return in response:
  description: 要生成的最大输出 token 数，包括思考 token 和最终响应。Claude 可能会在达到此限制之前停止。启用思考时，请为推理和答案都留出足够空间。上限取决于所选模型；详情请参阅[模型概览](https://platform.claude.com/docs/en/models/overview)。
Caching strategy:
  description: 通过允许从提示词中的特定前缀恢复来优化您的 API 使用。这可以显著减少多轮对话的处理时间和成本，但可能会增加单轮对话的成本。缓存持续时间为 5 分钟，缓存写入按基础输入 token 价格的 1.25 倍[计费](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing)，缓存读取 token 为基础输入 token 价格的 0.1 倍。这意味着如果您可能会调用工具来控制您的家（这也算作多轮对话），或者向模型回复后续问题，缓存可以降低您的成本和延迟。有 3 种缓存策略可用：`Disabled`（如果您经常提出没有后续问题的常识性问题）、`System prompt`（缓存系统提示词和工具，适用于您经常进行简短对话，例如询问时间或开灯）和 `Full`（缓存每条用户消息，适用于您经常进行长对话）。
Thinking type:
  description: 控制 Claude 何时花费额外的 token 来推理请求或工具结果。**Disabled** 关闭思考，**Enabled** 使用思考预算，**Adaptive** 让 Claude 决定何时思考以及思考多少。**Between tool calls** 关闭预先思考，因此 Claude 在回答之前不会思考，只在工具调用之间写简短的笔记。对于无法关闭思考的模型（如 Claude Sonnet 5.5），这是最低的设置。在支持该功能的模型上，默认值为 **Adaptive**。如果所选模型仅支持一种类型，则不显示此选项。详情请参阅[思考](https://platform.claude.com/docs/en/build-with-claude/thinking)。
Thinking budget:
  description: 当**思考类型**为 **Enabled** 时，可用于[扩展思考](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)的 token 数。预算必须小于**响应中返回的最大 token 数**。更大的预算可以改善复杂请求的推理，但可能会增加响应时间和成本。此选项在支持手动扩展思考的模型上可用，在其他思考类型下不使用。要关闭思考，请在**思考类型**下选择 **Disabled**（如果模型支持）。
Effort:
  description: 控制 Claude 在响应中投入多少工作，在彻底性、响应时间和 token 使用之间取得平衡。根据模型的不同，可用级别为 **Low**、**Medium**、**High**、**X-High** 和 **Max**。默认值为 **Low**。Effort 独立于**思考类型**应用，包括在禁用思考或在同时支持两者的模型上使用手动思考预算时。某些模型在更高的 effort 级别下需要思考。**X-High** 和 **Max** 不适用于 **Between tool calls**。详情请参阅 [effort](https://platform.claude.com/docs/en/build-with-claude/effort)。
Code execution:
  description: 启用服务器端[代码执行工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool)。使用此工具，模型可以在安全的沙盒环境中分析数据、执行复杂计算、运行系统命令，包括编写代码。
Enable web search:
  description: 启用服务器端[网络搜索工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)，直接访问实时网络内容，使其能够用超出其知识截止日期的最新信息回答问题。请注意，此工具有自己的[定价](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#usage-and-pricing)。在支持[动态过滤](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#dynamic-filtering)的模型上，还应启用**代码执行**，以便在将搜索结果添加到对话之前对其进行过滤。
Maximum web searches:
  description: 限制每个用户请求可以执行的网络搜索次数。达到限制后，在该对话期间将不再执行其他搜索。
Include home location:
  description: 此参数允许您根据 Home Assistant 的位置对搜索结果进行本地化。
Enable web fetch:
  description: 启用服务器端[网页抓取工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool)，以实时网络内容增强 Claude 的上下文。该工具允许 Claude 从指定的网页和 PDF 文档中检索完整内容。请注意，出于安全原因，网页抓取工具只能抓取之前出现在对话上下文中的 URL。这包括用户消息中的 URL、客户端工具结果中的 URL，以及之前网络搜索或网页抓取结果中的 URL。此工具有自己的[定价](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool#usage-and-pricing)。在支持动态过滤的模型上，还应启用**代码执行**，以便在将抓取的内容添加到对话之前对其进行过滤。
Maximum web fetches:
  description: 限制每个用户请求可以执行的网页抓取次数。
Enable tool search tool:
  description: 使用[此工具](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)，Claude 不再将所有工具定义预先加载到上下文窗口中，而是搜索工具目录并仅加载它需要的工具。如果您不需要每次都控制设备，或者您的提示词很长或有很多额外的工具，这可能会提高性能。
{% endconfiguration_basic %}

## 支持的功能

### 模型

该集成使用 Anthropic 报告的功能和 token 限制来为所选模型提供设置。新发布的模型如果引入了不向后兼容的 API 更改，可能需要更新 Home Assistant。

Anthropic 会随时间推移[弃用和停用模型](https://platform.claude.com/docs/en/about-claude/model-deprecations)。已弃用的模型在停用之前仍可使用，但您应在停用日期之前替换它们。已停用的模型不再可用，也无法在集成中选择。

当配置的模型被弃用或停用时，Home Assistant 会创建一个修复问题。打开**设置** > **系统** > **修复**，并为每个受影响的对话或 AI 任务配置选择一个有效的替代模型。

### 功能矩阵

下表描述了支持和不支持哪些 [API 功能](https://platform.claude.com/docs/en/build-with-claude/overview)。一般来说，我们不支持 beta 功能。

#### 模型功能

| 功能 | 描述 | 状态 | 备注 |
|---|---|---|---|
| [上下文窗口](https://platform.claude.com/docs/en/build-with-claude/context-windows) | 最多 1M token，用于处理大型文档、庞大的代码库和长对话。 | 支持 | 这是基本功能，默认支持 |
| [自适应思考](https://platform.claude.com/docs/en/build-with-claude/thinking) | 让 Claude 根据请求决定何时思考以及思考多少。 | 支持 | 在可用的情况下，在**思考类型**下选择 **Adaptive**，并使用 **Effort** 调整 Claude 在响应中投入的工作量 |
| [批处理](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | 异步处理大量请求以节省成本。每批发送多个查询。批处理 API 调用的成本比标准 API 调用低 50%。 | 不支持 | 此功能不适用于 Home Assistant。目前批处理没有明确的智能家居用例。 |
| [引用](https://platform.claude.com/docs/en/build-with-claude/citations) | 将 Claude 的响应建立在源文档的基础上。通过引用，Claude 可以提供对其用于生成响应的确切句子和段落的详细参考，从而产生更可验证、更值得信赖的输出。 | 不支持 | 我们支持接收引用，但目前不在界面中显示它们 |
| [数据驻留](https://platform.claude.com/docs/en/build-with-claude/data-residency) | 使用地理控制来控制模型推理的运行位置。通过 `inference_geo` 参数为每个请求指定 `"global"` 或 `"us"` 路由。 | 不支持 | 我们以后可能会添加支持，但不清楚为什么您在 Home Assistant 中需要这个 |
| [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) | 使用 effort 参数控制 Claude 响应时使用的 token 数量，在响应彻底性和 token 效率之间进行权衡。 | 支持 | 在支持该功能的模型上使用 **Effort**，包括在禁用思考时 |
| [扩展思考](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) | 针对复杂任务的增强推理能力，在给出最终答案之前提供 Claude 逐步思考过程的透明度。 | 支持 | 在支持的模型上，在**思考类型**下选择 **Enabled** 并设置**思考预算**。思考摘要在 Assist 界面中显示 |
| [PDF 支持](https://platform.claude.com/docs/en/build-with-claude/pdf-support) | 处理和分析 PDF 文档中的文本和视觉内容。 | 支持 | 使用带附件的 `ai_task.generate_data` 动作来使用此功能 |
| [搜索结果](https://platform.claude.com/docs/en/build-with-claude/search-results) | 通过提供带有正确来源归属的搜索结果，为 RAG 应用启用自然引用。为自定义知识库和工具实现网络搜索级别的引用质量。 | 不支持 | 我们会收到引用，但目前不在界面中显示。响应文本本身通常提供足够的信息。 |
| [结构化输出](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | 通过两种方式保证符合模式：用于结构化数据响应的 JSON 输出，以及用于验证工具输入的严格工具使用。 | 支持 | 使用带响应模式的 `ai_task.generate_data` 动作来使用此功能 |

#### 工具

| 功能 | 描述 | 状态 | 备注 |
|---|---|---|---|
| [代码执行](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) | 在沙盒环境中运行代码，用于高级数据分析、计算和文件处理。 | 支持 | 使用**代码执行**参数启用 |
| [网页抓取](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool) | 从指定的网页和 PDF 文档中检索完整内容，进行深入分析。 | 支持 | 使用**启用网页抓取**参数启用 |
| [网络搜索](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) | 用来自整个网络的当前真实数据来增强 Claude 的全面知识。 | 支持 | 使用**启用网络搜索**参数启用 |
| [Bash](https://platform.claude.com/docs/en/agents-and-tools/tool-use/bash-tool) | 执行 bash 命令和脚本以与系统 shell 交互并执行命令行操作。 | 不支持 | 这是一个客户端工具，bash 隐含在 Home Assistant 一侧，这可能会危及安全，并且与使用沙盒环境的代码执行功能相比没有实际好处。 |
| [计算机使用](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) | 通过截屏和发出鼠标和键盘命令来控制计算机界面。 | 不支持 | 这可能不适用于 Home Assistant 的用例 |
| [记忆](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) | 使 Claude 能够跨对话存储和检索信息。随时间构建知识库、维护项目上下文并从过去的交互中学习。 | 不支持 | 这更像是一个 SDK 功能而不是 API 功能。因此，它可以作为第三方 LLM API 实现。 |
| [文本编辑器](https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool) | 使用内置的文本编辑器界面创建和编辑文本文件，用于文件操作任务。 | 不支持 | 这可能不适用于 Home Assistant 的用例 |
| [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) | 使用 Skills 扩展 Claude 的能力。使用预构建的 Skills（PowerPoint、Excel、Word、PDF）或使用指令和脚本创建自定义 Skills。Skills 使用渐进式披露来高效管理上下文。 | 不支持 | 此功能仍处于 beta 阶段 |
| [MCP 连接器](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) | 直接从 Messages API 连接到远程 MCP 服务器，无需单独的 MCP 客户端。 | 不支持 | 此功能仍处于 beta 阶段 |
| [工具搜索](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) | 通过基于正则表达式的搜索按需动态发现和加载工具，扩展到数千个工具，优化上下文使用并提高工具选择准确性。 | 支持 | 使用**启用工具搜索工具**参数来使用此功能 |
| [Files API](https://platform.claude.com/docs/en/build-with-claude/files) | 上传和管理文件以供 Claude 使用，无需在每次请求时重新上传内容。支持 PDF、图像和文本文件。 | 不支持 | 此功能仍处于 beta 阶段 |

#### 上下文管理

| 功能 | 描述 | 状态 | 备注 |
|---|---|---|---|
| [压缩](https://platform.claude.com/docs/en/build-with-claude/compaction) | 针对长时间运行对话的服务器端上下文摘要。当上下文接近窗口限制时，API 会自动总结对话的较早部分。 | 不支持 | 此功能仍处于 beta 阶段 |
| [上下文编辑](https://platform.claude.com/docs/en/build-with-claude/context-editing) | 使用可配置的策略自动管理对话上下文。支持在接近 token 限制时清除工具结果，以及在扩展思考对话中管理思考块。 | 不支持 | 此功能仍处于 beta 阶段 |
| [自动提示词缓存](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#automatic-caching) | 将提示词缓存简化为单个 API 参数。系统会自动缓存请求中最后一个可缓存的块，并随着对话的增长将缓存点向前移动。 | 支持 | 将**缓存策略**设置为 **Full** 以使用此功能 |
| [提示词缓存（5 分钟）](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 为 Claude 提供更多背景知识和示例输出，以降低成本和延迟。 | 支持 | 将**缓存策略**设置为 **System prompt**，为系统提示词和工具启用缓存，但不为单个对话消息启用缓存，以便在典型的 Home Assistant 智能家居用例中保持较低的 Anthropic API 成本 |
| [提示词缓存（1 小时）](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#1-hour-cache-duration) | 为较少访问但重要的上下文提供延长的 1 小时缓存持续时间，作为标准 5 分钟缓存的补充。 | 不支持 | 这是提示词缓存的更昂贵版本；对于智能家居来说可能不值得，但我们将来可能会添加此选项。此外，Home Assistant 中的聊天会话在 5 分钟后过期 |
| [Token 计数](https://platform.claude.com/docs/en/api/messages-count-tokens) | Token 计数使您能够在将消息发送给 Claude 之前确定消息中的 token 数量，帮助您对提示词和使用做出明智的决策。 | 不支持 | 这可能不适用于 Home Assistant 的用例 |

### 可用性

启动时，集成会验证连接和 API 密钥的有效性，在此连接测试成功之前不会加载配置条目。此外，启动后还会进行定期连接检查。当连接被认为已中断时，`conversation` 和 `ai_task` 实体将显示为 `不可用`，直到连接再次成功。这不会阻止动作的执行。

## 用例

该集成提供由 Anthropic API 驱动的 `conversation` 和 `ai_task` 实体。更多详情和示例请参阅相应的集成：

- [对话](/home-assistant/integrations/conversation/)
- [AI 任务](/home-assistant/integrations/ai_task/)

几个示例：

### Assist 管道

按照[语音指南](/home-assistant/voice_control/assist_create_open_ai_personality/)中的描述，在 [Assist 管道](/home-assistant/integrations/assist_pipeline/)中设置并配置 Claude 作为对话代理。然后，您可以使用此管道通过 Home Assistant 网页界面聊天，在 [Android](/home-assistant/voice_control/android/) 或 [Apple](/home-assistant/voice_control/apple/) 设备上使用 [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/) 聊天，或通过 [Assist 卫星设备](/home-assistant/integrations/assist_satellite/)进行语音聊天。

[公开实体](/home-assistant/voice_control/voice_remote_expose_devices/)并为您希望模型控制的实体配置别名。

### Home Assistant 界面

您可以将 Claude AI 任务实体设置为默认的 AI 任务实体。为此，请转到 {% my config_ai title="**设置** > **系统** > **AI**" %} 并选择 Claude AI 任务实体。这会使 Claude AI 任务实体成为蓝图以及界面各处**使用 AI 建议**按钮的默认选项。

### 自动化

您可以在脚本和自动化中使用 `conversation.process` 和 `ai_task.generate_data` 动作。
下面是一个简单的自动化，它使用 [Telegram bot 集成](/home-assistant/integrations/telegram_bot)实现了一个 Claude Telegram 聊天机器人：


```yaml
triggers:
  - trigger: state
    entity_id:
      - event.bot_update_event # Replace with your Telegram bot event entity
conditions: "{{ trigger.to_state.attributes.event_type == 'telegram_text' }}"
actions:
  - action: conversation.process
    data:
      agent_id: conversation.claude_conversation # Replace with your Claude conversation entity
      conversation_id: "telegram_{{ trigger.to_state.attributes.chat_id }}"
      text: "{{ trigger.to_state.attributes.text }}"
    response_variable: response
  - action: telegram_bot.send_message
    data:
      chat_id: "{{ trigger.to_state.attributes.chat_id }}"
      message: "{{ response.response.speech.plain.speech }}"
      parse_mode: plain_text
      config_entry_id: "{{ trigger.to_state.attributes.bot.config_entry_id }}"
```


## 故障排除

### 响应在句子中间被截断，或者模型说它会执行控制设备的动作但没有执行

当**响应中返回的最大 token 数**集成选项值太小时，可能会发生这种情况。较小的保守限制有利于降低成本，但在某些情况下可能不是最佳选择。

### 集成设置失败，日志显示 ImportError 或 AttributeError

如果 Python anthropic 客户端未能升级到正确的版本，可能会发生这种情况。如果您知道如何登录 Home Assistant 容器并手动重新安装客户端，可以尝试这样做。否则，降级再重新升级 Home Assistant 应该会有所帮助。

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
