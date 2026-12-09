---
description: 关于如何将 Model Context Protocol (MCP) 服务器中的 AI 工具添加到使用 AI 的 Home Assistant 对话代理的说明。
ha_release: 2025.2
ha_domain: mcp
related:
  - docs: /integrations/conversation/
    title: Conversation
  - docs: /integrations/mcp_server/
    title: Model Context Protocol
---

**Model Context Protocol Client** {% term integration %} 集成可将您选择的 MCP 服务器中的 {% term "AI tools" %} 添加到 Home Assistant。使用 AI 的 {% term "conversation agent" %} 随后即可使用这些 AI 工具。例如，您可以连接您已经在使用的服务的 MCP 服务器，例如项目跟踪器或笔记应用，然后向 Assist 询问相关信息。您还可以连接到能让 Assist 在对话之间记住信息，或以 Home Assistant 自身无法实现的方式搜索网络的 MCP 服务器。

[Model Context Protocol](https://modelcontextprotocol.io)（<abbr title="Model Context Protocol">MCP</abbr>）是一项开放标准，允许 AI 软件使用来自其他服务的工具和信息。通过此集成，Home Assistant 充当 MCP *客户端*。它连接到 MCP 服务器，并将该服务器的工具作为 AI 工具传递给您的对话代理。

{% tip %}
Home Assistant 有两个 MCP 集成，它们的工作方向相反：

- **Model Context Protocol Client**（本页）：您的 Home Assistant 对话代理使用来自其他服务的 AI 工具。
- [**Model Context Protocol**](/home-assistant/integrations/mcp_server/)：由 {% term "AI app" %}（例如 Claude 或 ChatGPT）控制 Home Assistant。

如果您想与 Claude 或 ChatGPT 对话并让它打开您的灯，您需要 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成。
{% endtip %}

## 前提条件

- Home Assistant 中使用 AI 且能够使用 AI 工具的对话代理。例如 [Anthropic](/home-assistant/integrations/anthropic/)、[Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/)、[Ollama](/home-assistant/integrations/ollama/) 或 [OpenAI](/home-assistant/integrations/openai_conversation/)。
- Home Assistant 可以通过网络访问的 [MCP 服务器](https://modelcontextprotocol.io/examples) 的 URL。
- 如果您的 MCP 服务器仅使用 <abbr title="Standard input/output">*stdio*</abbr> 在本地运行，您还需要一个 MCP 代理（例如 [mcp-proxy](https://github.com/sparfenyuk/mcp-proxy)）来使其可通过网络访问。
- 如果您的 MCP 服务器要求登录，则需要来自提供该 MCP 服务器的服务的 OAuth 客户端 ID 和客户端密钥。

{% include integrations/config_flow.md %}

如果您在 Home Assistant 中安装的应用提供了 MCP 服务器，Home Assistant 可以自动发现它。该 MCP 服务器随后会显示在 {% my integrations title="**Settings** > **Devices & services**" %} 的 **Discovered** 下方，您只需确认即可。

## 配置选项

该集成提供以下配置选项：

{% configuration_basic %}
URL:
  description: MCP 服务器的 URL。Streamable HTTP 和 Server-Sent Events (SSE) 端点均可使用，例如 `http://example.local:8000/mcp` 或 `http://example.local:8000/sse`。
{% endconfiguration_basic %}

### 登录 MCP 服务器

如果 MCP 服务器要求您登录，Home Assistant 会在您输入 URL 后检测到这一点。首次使用时，它会要求您提供 MCP 服务器的 OAuth **Client ID** 和 **Client Secret**，并将其存储为[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials/)。

如果您之前为某个 MCP 服务器输入过 OAuth 凭据，Home Assistant 会改为询问您希望如何登录：

- **Set up new credentials**：为 MCP 服务器输入新的 OAuth **Client ID** 和 **Client Secret**。
- **Use existing credentials**：重复使用您之前输入的 OAuth 凭据。

之后，您登录提供该 MCP 服务器的服务，并授予 Home Assistant 访问权限。

## 在对话代理中使用 MCP 工具

添加集成后，在您允许之前，您的对话代理不会使用新的 AI 工具。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择您的对话代理的集成，例如 **OpenAI**。
2. 在对话代理旁边，选择齿轮图标 {% icon "mdi:cog-outline" %}。
3. 在 **AI tools** 下方，选择 MCP 服务器的 AI 工具集。它会列在 MCP 服务器的名称下。您也可以保持 **Device control** 处于选中状态，以便对话代理仍能控制您的家。
4. 选择 **Submit**。

下次您与此对话代理对话时，它就可以使用来自 MCP 服务器的 AI 工具了。

## 工作原理

Home Assistant 充当您指定的 MCP 服务器的客户端。它连接到 MCP 服务器并请求其提供的工具列表。这些工具随后会作为 AI 工具提供给 Home Assistant 对话代理，其方式与 **Device control** 工具集中的 AI 工具相同。有关该协议的更多详细信息，请参阅 [Model Context Protocol 介绍](https://modelcontextprotocol.io/introduction#general-architecture)。

Home Assistant 通过网络连接到 MCP 服务器。它首先尝试 [Streamable HTTP 传输](https://modelcontextprotocol.io/docs/concepts/transports#streamable-http)。如果 MCP 服务器不支持，Home Assistant 会改用 [Server-Sent Events (SSE) 传输](https://modelcontextprotocol.io/docs/concepts/transports#server-sent-events-sse)。

许多 MCP 服务器被设计为本地命令行工具，由您计算机上的 AI 软件使用 [stdio](https://modelcontextprotocol.io/docs/concepts/transports#standard-input-output-stdio) 传输直接启动。Home Assistant 无法自行启动这些服务器。请使用 MCP 代理（例如 [mcp-proxy](https://github.com/sparfenyuk/mcp-proxy)）来运行服务器，并使其可通过网络供 Home Assistant 访问。

## 支持的功能

### 工具

[MCP Tools](https://modelcontextprotocol.io/docs/concepts/tools) 允许对话代理执行操作或查询信息。MCP 服务器的工具会成为您允许使用它们的对话代理的 AI 工具。

### 授权

Model Context Protocol 支持 OAuth，因此您可以授予 Home Assistant 访问需要登录的 MCP 服务器的权限。Home Assistant 会将 MCP 服务器的 OAuth 客户端 ID 和客户端密钥存储为[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials/)。有关设置步骤，请参阅[登录 MCP 服务器](#signing-in-to-the-mcp-server)。

## 数据更新

Home Assistant 每 30 分钟检查一次 MCP 服务器的可用工具列表。

## 已知限制

Model Context Protocol Client 集成仅支持 MCP 工具。它不支持以下 MCP 功能：

- Prompts（提示）
- Resources（资源）
- Sampling（采样）
- Notifications（通知）

## 故障排除

### MCP 服务器不支持所需的能力

#### 症状："The MCP server does not support a required capability (Tools)"

添加集成时，设置因该消息而停止。

##### 解决方法

Home Assistant 仅适用于提供工具的 MCP 服务器。请查看 MCP 服务器的文档，确保它提供工具，并且 URL 指向该服务器的 MCP 端点。

### MCP 常规故障排除

有关调试 MCP 的一般提示，请参阅 [Model Context Protocol: Debugging](https://modelcontextprotocol.io/docs/tools/debugging)。如果您正在开发自己的 MCP 服务器但它无法与 Home Assistant 配合使用，请使用 [MCP Inspector](https://github.com/modelcontextprotocol/inspector) 验证您的 MCP 服务器是否正常工作。

## 移除集成

此集成可以按照以下步骤移除：

{% include integrations/remove_device_service.md %}
