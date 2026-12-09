---
description: 关于如何将 Model Context Protocol 服务器添加到 Home Assistant 的说明。
featured: true
ha_release: 2025.2
ha_domain: mcp_server
related:
  - docs: /integrations/conversation/
    title: 对话
  - docs: /integrations/mcp/
    title: Model Context Protocol 客户端
  - docs: /integrations/llm/
    title: LLM
---

**Model Context Protocol**（<abbr title="Model Context Protocol">MCP</abbr>）集成让您可以将 {% term "AI app" %}（例如 ChatGPT 或 Claude）连接到 Home Assistant。之后，AI 应用就可以控制您的设备并查看您家中的当前状态。

使用此集成时，Home Assistant 是 MCP _服务器_。它向 AI 应用提供其 {% term "AI tools" %}。AI 工具按组划分。除非您更改设置，否则 AI 应用可以使用所有组的 AI 工具。Home Assistant 内置了两组 AI 工具：

- **设备控制**：读取并控制您在 {% my voice_assistants title="已公开实体页面" %} 上公开给语音助手的 {% term entities %}。
- **Home Assistant**：查看并管理 Home Assistant 本身。它可以读取所有实体、日志和历史记录，以及您的自动化、脚本和场景。它可以执行任何动作。它还可以添加和更改集成、整理您的区域、楼层、标签、设备和实体、更改您的能源设置，以及修复修复问题。完整列表请参阅 [Home Assistant AI 工具列表](/home-assistant/integrations/llm/#list-of-home-assistant-ai-tools)。只有管理员可以使用它。

集成可以添加更多组的 AI 工具。例如，[KNX](/home-assistant/integrations/knx/) 会添加一个 **KNX** 组。

要选择 AI 应用可以使用哪些组的 AI 工具，请参阅[配置选项](#configuration-options)。

{% tip %}
Home Assistant 有两个 MCP 集成，它们的工作方向相反：

- **Model Context Protocol**（本页）：AI 应用（例如 Claude 或 ChatGPT）控制 Home Assistant。
- [**Model Context Protocol 客户端**](/home-assistant/integrations/mcp/)：您的 Home Assistant 对话代理使用来自其他服务的 AI 工具。

如果您希望 Home Assistant 的 {% term "conversation agent" %} 使用来自其他服务（例如网页搜索）的 AI 工具，您需要 [Model Context Protocol 客户端](/home-assistant/integrations/mcp/)集成。
{% endtip %}

## 前提条件

- 您的 MCP 服务器 URL。获取方法：
  1. 前往 {% my config_ai title="**设置** > **系统** > **AI**" %}。
  2. 如果 **Model Context Protocol** 卡片显示 **启用** 按钮，请选择它。
  3. 在您想使用的 URL 旁边，选择 **复制 URL** {% icon "mdi:content-copy" %}。
     - **主 URL** 公开您在[配置选项](#configuration-options)中选择的 {% term "AI tools" %} 组。
     - 在 **单独 URL** 下，每组 AI 工具都有自己的 URL。
- 一个支持 MCP 服务器的 {% term "AI app" %}。
- 如果 AI 应用在云端运行，例如您通过网站使用它，那么您的 Home Assistant 实例必须可以从互联网访问。请使用 [Home Assistant Link](/home-assistant/integrations/cloud/) 或其他[远程访问](/home-assistant/docs/configuration/remote/)方法。

有关详细的配置说明，请参阅[客户端配置](#client-configuration)部分。

{% include integrations/config_flow.md %}

设置集成时，主 URL 会公开所有 {% term "AI tools" %} 组，并且需要管理员账户。要更改此设置，请前往 {% my config_ai title="**设置** > **系统** > **AI**" %}，在 **主 URL** 旁边选择 **配置** {% icon "mdi:cog" %}。

## 配置选项

该集成提供以下配置选项。它们仅适用于主 URL（`/api/mcp`），即在 {% my config_ai title="**设置** > **系统** > **AI**" %} 中显示为 **主 URL** 的那个。

每组 {% term "AI tools" %} 也有自己的 URL，列在 **单独 URL** 下。例如，`/api/mcp/assist` 只公开 **设备控制**。这些 URL 会忽略以下选项。它们永远不会是只读的，并且除 **设备控制** URL 外，所有 URL 都需要管理员账户。

{% configuration_basic %}
公开所有 AI 工具:
  description: 如果主 URL 公开每一组 AI 工具，包括集成稍后添加的 AI 工具组。此选项默认开启。如果您在此选项出现之前就设置了集成，它将保持关闭，以便您的客户端保留您选择的 AI 工具组。关闭它可以选择单独的 AI 工具组。
AI 工具:
  description: 当 **公开所有 AI 工具** 关闭时，主 URL 公开的 AI 工具组。**设备控制** 只访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 访问所有内容，并且需要管理员账户。
需要管理员账户:
  description: 是否只有管理员账户可以使用主 URL。此选项默认开启。如果您在此选项出现之前就设置了集成，它将保持关闭，以便您的客户端继续正常工作。当主 URL 公开 **Home Assistant** 时（例如在 **公开所有 AI 工具** 的情况下），始终需要管理员账户。
只读:
  description: 主 URL 是否只公开被标记为不进行任何更改的 AI 工具，例如获取您家中的当前状态。例如，它会排除 **Home Assistant** 组中的 **调用动作** 和 **重新加载配置项**，以及 **设备控制** 中控制您设备的 AI 工具。此选项默认关闭。
{% endconfiguration_basic %}

## 客户端配置

Home Assistant 实现了标准的 Model Context Protocol，包括带 <abbr title="Proof Key for Code Exchange">PKCE</abbr> 的 OAuth 2.0。它支持 [OAuth Client ID Metadata Documents](https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/)，因此 {% term "AI apps" %} 会自动设置客户端 ID 和回调 URL。

### 示例：Claude

开始之前，请按照[前提条件](#prerequisites)中的说明复制您的 MCP 服务器 URL。

{% note %}
Claude 从云端连接到您的 MCP 服务器，即使您使用 Claude Desktop 也是如此。您的 Home Assistant 实例必须可以从互联网访问。
{% endnote %}

1. 打开添加连接器的表单：
   - 在 claude.ai 上，前往 [Claude 连接器页面](https://claude.ai/new#customize/connectors/yours)。在右上角，选择 **添加** > **添加自定义连接器**。
   - 在 Claude Desktop 中，前往 **设置** > **连接器**，然后选择 **添加** > **添加自定义连接器**。
2. 输入以下详细信息：
   - **名称**：`Home Assistant`
   - **MCP 服务器 URL**：粘贴您的 MCP 服务器 URL。
3. 选择 **添加**。
4. Claude 会验证 MCP 服务器并显示一个对话框。输入以下详细信息：
   - **身份验证**：选择 **立即登录**。
   - **OAuth 客户端**：选择 **使用 Claude 的公开身份**。
5. 选择 **添加**。
6. 在您的新连接器页面上，选择 **连接**。
7. 登录到您的 Home Assistant 实例。
   - 结果：现在您可以在与 Claude 聊天时启用来自 Home Assistant 的 {% term "AI tools" %}。这让您可以像使用 Assist 一样控制 Home Assistant。Claude 在使用 AI 工具之前会征求您的许可，除非您选择始终允许。

   ![Claude Desktop 向 Home Assistant 待办事项列表添加项目的截图](/home-assistant/images/integrations/mcp_server/claude-todo-list-control.png)

### 示例：ChatGPT

开始之前，请按照[前提条件](#prerequisites)中的说明复制您的 MCP 服务器 URL。

{% note %}
如果您在 chatgpt.com 上使用 ChatGPT，您的 Home Assistant 实例必须可以从互联网访问。
{% endnote %}

1. 打开添加 MCP 服务器的表单：
   - 在 chatgpt.com 上，前往 [ChatGPT 插件页面](https://chatgpt.com/plugins)。在右上角，选择 **添加** > **添加自定义 MCP 服务器**。
   - 在 ChatGPT Desktop 中，前往 **设置** > **插件**，然后选择 **添加** > **添加 MCP 服务器**。
2. 输入以下详细信息：
   - **名称**：`Home Assistant`
   - **连接**：粘贴您的 MCP 服务器 URL。
   - **身份验证**：选择 **OAuth**。
3. 选择 **我理解并想继续**。
4. 选择 **创建为插件**。
5. ChatGPT 会提示 **连接 Home Assistant**。选择 **继续前往 Home Assistant**。
6. 登录到您的 Home Assistant 实例。

### 示例：Claude Code

Claude Code 仅通过 HTTPS 连接到 MCP 服务器。请使用您的可远程访问的 Home Assistant 实例的 MCP 服务器 URL，如[前提条件](#prerequisites)中所述。

1. 安装 [Claude Code](https://claude.com/product/claude-code) 并登录。
2. 在您的终端中，运行以下命令。将 `<your_mcp_server_url>` 替换为您的 MCP 服务器 URL。

   ```bash
   claude mcp add --transport http home-assistant <your_mcp_server_url>
   ```

3. 运行以下命令：

   ```bash
   claude mcp login home-assistant
   ```

4. 在您的网页浏览器中，登录到您的 Home Assistant 实例。
   - 结果：在 Claude Code 中，运行 `/mcp` 并选择 `home-assistant` 以查看已连接的服务器及其可用的 {% term "AI tools" %}。

### 示例：Codex

1. 安装 [Codex](https://developers.openai.com/codex/cli/) 并登录。
2. 在您的终端中，运行以下命令。将 `<your_mcp_server_url>` 替换为您的 MCP 服务器 URL，例如 `http://homeassistant.local:8123/api/mcp`。

   ```bash
   codex mcp add homeassistant --url <your_mcp_server_url>
   ```

3. Codex 会在您的网页浏览器中打开您的 Home Assistant 实例。登录到您的 Home Assistant 实例。

### 示例：OpenCode

1. 安装 [OpenCode](https://opencode.ai)。
2. 在您的终端中，运行以下命令。将 `<your_mcp_server_url>` 替换为您的 MCP 服务器 URL。

   ```bash
   opencode mcp add home-assistant --url <your_mcp_server_url>
   ```

3. 运行以下命令：

   ```bash
   opencode mcp auth home-assistant
   ```

4. 在您的网页浏览器中，登录到您的 Home Assistant 实例。

## 支持的功能

### 工具

Home Assistant 将其 {% term "AI tools" %} 作为 [MCP 工具](https://modelcontextprotocol.io/docs/concepts/tools)提供。{% term "AI app" %} 可以使用这些 AI 工具来读取信息并控制 Home Assistant。每个 URL 只公开其 AI 工具组中的 AI 工具。**Home Assistant** 组中的 AI 工具请参阅 [Home Assistant AI 工具列表](/home-assistant/integrations/llm/#list-of-home-assistant-ai-tools)。

### 提示

Home Assistant 提供一个默认的 [MCP 提示](https://modelcontextprotocol.io/docs/concepts/prompts)。它告诉 {% term "AI app" %} 如何使用 {% term "AI tools" %}。它包含该 URL 公开的 AI 工具组的说明。

### 资源

当 URL 公开 **设备控制** 时，Home Assistant 还提供一个名为 `homeassistant://assist/context-snapshot` 的只读 [MCP 资源](https://modelcontextprotocol.io/docs/concepts/resources)。

此资源返回您公开的 {% term entities %} 当前状态的纯文本快照。它与 **获取实时上下文** {% term "AI tool" %}（`homeassistant__GetLiveContext`）的输出一致。当静态快照就足够时，它很有用。例如，您可以用它来检查 {% term "AI app" %} 看到了什么。没有 **设备控制** 时，此资源不可用。

## 已知限制

Home Assistant Model Context Protocol 集成目前仅支持 MCP 功能的一个子集：

- **提示**：支持
- **工具**：支持
- **资源**：支持（仅限 **设备控制**）
- **采样**：不支持
- **通知**：不支持


## 故障排除

### 反复出现 OAuth 失败

#### 症状：多次登录尝试失败后无法访问 Home Assistant

如果在 OAuth 设置流程中身份验证一直失败，最可能的原因是一个或多个 OAuth 详细信息不正确，例如客户端 ID 或 Home Assistant URL。

##### 解决方法

1. 检查客户端中的 OAuth 配置并验证详细信息：
   - 确保 **客户端 ID** 是 {% term "AI app" %} 的基础 URL（例如 Claude 使用 `https://claude.ai`，ChatGPT 使用 `https://chatgpt.com`），而绝不是您的 Home Assistant 实例 URL。IndieAuth 会验证重定向 URI 与客户端 ID 共享相同的协议和域名；将客户端 ID 设置为您的 Home Assistant 实例会导致授权流程失败。
   - Home Assistant 不使用客户端密钥。如果客户端应用程序要求填写该字段，请输入任意文本；如果它是可选的，请留空。
   - 确保用于访问 Home Assistant 的 URL 与 {% my network title="**设置** > **系统** > **网络**" %} 中配置的 **内部 URL** 或 **外部 URL** 相匹配。
2. 如果您在 Home Assistant 中明确启用了 IP 封禁，并且反复失败的登录尝试导致了封禁，请检查 Home Assistant 配置目录中的 `ip_bans.yaml` 文件。如果您的计算机 IP 地址或客户端的 IP 地址列在其中，请将其删除，重启 Home Assistant，然后再次尝试进行身份验证。

#### 症状：OAuth 发现失败或授权服务器元数据被拒绝

当通过隧道、反向代理或自定义域名连接外部客户端（例如 ChatGPT 或 Claude）时，客户端无法完成 OAuth 发现，或者拒绝元数据并报出与 `issuer` 或注册端点相关的错误。

##### 描述

这可能由两个原因导致：

- **主机名或代理不匹配**：Home Assistant 会根据其配置的内部和外部 URL 检查传入的请求。如果 {% term "AI app" %} 使用的主机名与配置的 URL 不匹配，或者反向代理头（`X-Forwarded-Host`、`X-Forwarded-Proto`）缺失或不匹配，Home Assistant 将无法解析 `/.well-known/oauth-authorization-server` 中的 `issuer` 并返回相对路径。符合规范的 OAuth 客户端会拒绝此元数据，因为 RFC 8414 要求 `issuer` 与用于发现它的 URL 相匹配。
- **不支持动态客户端注册（RFC 7591）**：Home Assistant 使用 `draft-ietf-oauth-client-id-metadata-document` 标准（`client_id_metadata_document_supported: true`），而不是 RFC 7591 动态客户端注册。严格要求 RFC 7591 动态客户端注册的 AI 应用无法自动注册。

##### 解决方法

1. 前往 {% my network title="**设置** > **系统** > **网络**" %}，确保 **外部 URL**（或 **内部 URL**）与 AI 应用访问 Home Assistant 时使用的确切主机名和协议相匹配。
2. 如果使用反向代理或隧道（例如 Cloudflare Tunnel），请确保 Home Assistant 已配置为信任来自代理的转发头。有关配置 **信任 X-Forwarded-For** 和 **受信任的代理** 的详细信息，请参阅 [HTTP 集成文档中的反向代理](/home-assistant/integrations/http/#reverse-proxies)。
3. 如果 AI 应用支持手动 OAuth 配置（例如 ChatGPT 的用户自定义 OAuth 客户端），请手动输入授权和令牌端点，而不是依赖自动发现。
4. 使用 [Home Assistant Link](/home-assistant/integrations/cloud/)（`https://<your-id>.ui.nabu.casa`）可以避免反向代理和隧道配置的陷阱，因为它会自动处理规范主机名和 SSL 终止。

## 移除集成

此集成可以通过以下步骤移除：

{% include integrations/remove_device_service.md %}
