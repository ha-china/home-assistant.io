---
title: "使用 AI 配置 Home Assistant"
description: "让带 AI 的 Assist 或 AI 应用帮你整理家庭、解释自动化、设置能源仪表盘并修复修复问题。"
related:
  - docs: /integrations/llm/
    title: LLM
  - docs: /integrations/mcp_server/
    title: Model Context Protocol
  - docs: /docs/configuration/troubleshooting/#troubleshooting-with-ai
    title: 使用 AI 进行故障排除
---

AI 可以帮助你配置 Home Assistant 并整理你的家庭。你用自己的话提问，AI 会在 Home Assistant 中替你完成工作。例如，它可以把你的设备移动到正确的区域、解释某个自动化的作用，或者把你的太阳能板添加到**能源**仪表盘。

你可以向带 AI {% term "conversation agent" %}（对话代理）的 {% term Assist %} 提问，也可以使用 {% term "AI app" %}（AI 应用），例如 Claude 或 ChatGPT。两者都使用 **Home Assistant** 的 {% term "AI tools" %}（AI 工具）集合。只有管理员才能使用这套工具。

## 你可以让 AI 做什么

借助 **Home Assistant** 的 {% term "AI tools" %} 集合，对话代理或 AI 应用可以通过以下方式帮助你：

- 整理你的家庭。它可以创建、重命名和删除 {% term areas %}（区域）、楼层和标签。它还可以重命名 {% term devices %}（设备）和 {% term entities %}（实体）、将它们移动到其他区域，以及禁用它们。
  - 例如，可以问“哪些灯还没有分配区域？”，然后再问“把 Ceiling light 和 Spots 移动到 Kitchen 区域。”
- 理解你的 {% term automations %}（自动化）和 {% term scripts %}（脚本）。它可以读取它们的配置，因此能解释某个自动化的作用。但它不能创建或编辑它们。
  - 例如，可以问“Good morning 自动化是做什么的？”
- 设置[能源仪表盘](/home-assistant/docs/energy/)。它可以读取和修改其设置，还能找到适合每个条目的统计数据。
  - 例如，可以问“把我的太阳能板添加到能源仪表盘。”
- 修复[修复问题](/home-assistant/integrations/repairs/)。它可以列出 Home Assistant 发现的问题，并修复 Home Assistant 提供了修复方案的问题。如果修复需要用到你的浏览器（例如登录某个账户），则需要你自己修复该问题。
  - 例如，可以问“哪些修复问题还未解决，其中哪些你能修复？”
- 添加和设置 {% term integrations %}（集成）。它可以添加集成或辅助元素（helper），并修改已设置集成的选项。它还可以设置 Home Assistant 发现的设备。
  - 例如，可以问“用 Ceiling light 和 Spots 创建一个灯组。”
- 修改关于你家庭的信息。例如，它可以修改名称、位置、时区和单位系统。
- 协助处理模板和动作。它可以解释模板或动作、根据你的需求推荐合适的模板或动作，并帮助你修复模板。在使用它的建议之前请先测试。例如，可以在 {% my tools_template title="**Settings** > **Tools** > **Template**" %} 下的模板编辑器中测试模板。有关模板的更多帮助，请参阅[调试模板](/home-assistant/docs/templating/debugging/)。

要排查 AI 相关的问题，请参阅[使用 AI 进行故障排除](/home-assistant/docs/configuration/troubleshooting/#troubleshooting-with-ai)。有关该集合中每个 AI 工具的信息，请参阅[Home Assistant AI 工具列表](/home-assistant/integrations/llm/#list-of-home-assistant-ai-tools)。

{% important %}
**与 AI 提供商共享个人信息的风险**

对话代理或 AI 应用会把它读取到的内容发送给其 AI 提供商。使用 Home Assistant AI 工具时，这可能包括关于你的家庭和日常生活的详细信息。例如，可能包括你家的位置、房间和设备的名称、谁在家，以及自动化何时运行。还可能包括你的日志和能源使用情况。读取日志的 AI 工具会遮蔽看起来像凭据的值，但它无法识别所有机密信息。

为避免这种情况：

- 只在你需要帮助的任务上使用 Home Assistant AI 工具。其中大多数任务你都可以自己在 UI 中完成。在可能的情况下，[Home Assistant AI 工具列表](/home-assistant/integrations/llm/#list-of-home-assistant-ai-tools)会说明如何操作。
- 在询问日志相关内容之前，先检查日志中包含什么。详情请参阅[日志中的敏感信息](/home-assistant/common-tasks/general/logs/#sensitive-information-in-logs)。
- 如果你有一台性能强大的电脑，可以在其上运行本地 AI 模型。这样这些信息就不会离开你的网络。例如，使用来自 [Ollama](/home-assistant/integrations/ollama/) 的对话代理。
{% endimportant %}

{% caution %}
**意外更改的风险**

Home Assistant AI 工具会直接更改 Home Assistant，而不会先询问你。它们可以控制每一个实体，而不仅仅是你暴露给语音助手的实体。如果 AI 误解了请求，它可能会关闭设备、运行脚本，或者更改或删除你并不想更改的设置。当它删除区域、楼层或标签，或更改实体 ID 时，你的自动化和脚本不会随之更新。使用它们的自动化和脚本可能会停止工作。

为避免这种情况：

- 在让 AI 更改任何内容之前，先[创建备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)。
- 在重命名实体，或删除区域、楼层或标签之前，检查哪些自动化和脚本在使用它们。对于实体，打开其对话框，然后选择**菜单** {% icon "mdi:dots-vertical" %} > **相关**。
- 使用一个单独的助手来配置 Home Assistant。对于日常语音控制，保留一个其对话代理只使用**设备控制**的助手。具体步骤请参阅[为 Home Assistant AI 工具设置单独的助手](/home-assistant/integrations/llm/#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools)。
- 若想在不做任何更改的情况下试用，可以使用开启了**只读**的 AI 应用。对话代理总是获得整套 AI 工具，因此你无法将其限制为只读。
- 每次更改后，在 Home Assistant 中检查结果。
{% endcaution %}

## 使用带 AI 的 Assist 与使用 AI 应用的区别

两者使用相同的 **Home Assistant** {% term "AI tools" %} 集合，因此可以完成相同的任务。它们的区别在于提问的位置，以及与 Home Assistant 的连接方式：

- 带 AI {% term "conversation agent" %} 的 {% term Assist %}：你在 Home Assistant 或 {% term "Home Assistant Companion app" %} 的 Assist 对话框中提问。你需要一个能添加对话代理的 AI 集成。例如，[OpenAI](/home-assistant/integrations/openai_conversation/) 可以添加对话代理。Home Assistant AI 工具只有在使用管理员账户登录时才能工作。因此它们在 {% term "voice satellite" %}（语音卫星）上无法使用。
- {% term "AI app" %}：你在 Home Assistant 之外的应用（如 Claude 或 ChatGPT）中提问。它通过 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成进行连接。你可以将其设置为只读，这样它只能解释内容而不能进行更改。

## 向带 AI 的 Assist 提问

你可以在 Home Assistant 或 {% term "Home Assistant Companion app" %} 的 Assist 对话框中，向带 AI {% term "conversation agent" %} 的 {% term Assist %} 提问。关于可以问什么，请参阅[你可以让 AI 做什么](#what-you-can-ask-ai-to-do)。

前提条件：

- Home Assistant 中的管理员账户。
- 一个其对话代理使用 **Home Assistant** {% term "AI tools" %} 集合的助手。具体步骤请参阅[为 Home Assistant AI 工具设置单独的助手](/home-assistant/integrations/llm/#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools)。

向带 AI 的 Assist 提问的步骤：

1. 在仪表盘上，选择右上角的 **Assist** {% icon "mdi:comment-processing-outline" %}。
   - 在窄屏上，它位于**菜单** {% icon "mdi:dots-vertical" %} 下方。在电脑上，你也可以按 <kbd>A</kbd>。
2. 在对话框顶部，选择助手的名称，然后选择使用 Home Assistant AI 工具的助手。
3. 用你自己的话提出你想做的事情。
   - 例如，可以问“把 Ceiling light 和 Spots 移动到 Kitchen 区域。”
4. 可选：要查看对话代理做了什么，请选择回答上方的**显示详情**。
   - 结果：详情中列出了对话代理使用的 AI 工具，以及它得到的结果。
5. 在 Home Assistant 中检查结果。
   - 对话代理可能会出错。例如，在它移动设备之后，请在 {% my areas title="**Settings** > **Areas, labels & zones**" %} 下检查该设备的区域。
   - 要查看对话代理执行了哪些动作，请前往 {% my tools_action_history title="**Settings** > **Tools** > **Action history**" %}。

## 向 AI 应用提问

你也可以向 {% term "AI app" %} 提问。例如，你可以使用 Claude、ChatGPT、Claude Code、Codex 或 OpenCode。AI 应用通过 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成连接到 Home Assistant，然后使用与对话代理相同的 AI 工具。关于可以问什么，请参阅[你可以让 AI 做什么](#what-you-can-ask-ai-to-do)。

前提条件：

- Home Assistant 中的管理员账户。
- 一个支持 <abbr title="Model Context Protocol">MCP</abbr> 服务器的 AI 应用。
- 如果 AI 应用在云端运行（例如你通过网站使用它），你的 Home Assistant 实例必须可以从互联网访问。请使用 [Home Assistant Link](/home-assistant/integrations/cloud/) 或其他[远程访问](/home-assistant/docs/configuration/remote/)方式。

向 AI 应用提问的步骤：

1. 前往 {% my config_ai title="**Settings** > **System** > **AI**" %}。如果 **Model Context Protocol** 卡片显示**启用**按钮，请选择它。
2. 在 **Main URL** 旁边，选择**配置** {% icon "mdi:cog" %}，并检查 AI 应用是否获得了 **Home Assistant** 的 AI 工具集合。
   - 启用该集成时，主 URL 中会包含它。如果你之前已设置该集成，请检查 **Expose all AI tools** 是否已开启，或者 **AI tools** 下是否选中了 **Home Assistant**。
3. 可选：如果你只想要答案，请在同一对话框中开启**只读**。详情请参阅[配置选项](/home-assistant/integrations/mcp_server/#configuration-options)。
   - 结果：AI 应用仍然可以读取你的配置，但不能进行任何更改。例如，它不能移动设备或执行动作。
4. 在 **Main URL** 旁边，选择**复制 URL** {% icon "mdi:content-copy" %}。然后将该 URL 添加到你的 AI 应用中，并使用管理员账户登录。
   - 具体步骤请参阅 Model Context Protocol 文档中的[客户端配置](/home-assistant/integrations/mcp_server/#client-configuration)。
   - 请使用 **Main URL**。各个单独的 URL 会忽略该集成的配置选项，包括**只读**。
5. 在 AI 应用中，用你自己的话提出你想做的事情。
   - 例如，可以问“创建一个名为 Outdoor 的标签，并将它添加到 Fairy lights 和 Floodlight。”
6. 在 Home Assistant 中检查结果。
   - AI 应用可能会出错。例如，在它移动设备之后，请在 {% my areas title="**Settings** > **Areas, labels & zones**" %} 下检查该设备的区域。
