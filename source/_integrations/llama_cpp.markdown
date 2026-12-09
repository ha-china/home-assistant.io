---
description: 关于如何将 llama.cpp（及其他 OpenAI 兼容服务器）集成为对话代理的说明。
ha_release: 2026.8
ha_domain: llama_cpp
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /voice_control/assist_create_open_ai_personality/
    title: 创建 AI 个性
---

**llama.cpp** {% term integration %} 集成允许您使用实现了 OpenAI 兼容聊天补全 API 的本地或远程服务器，作为 Home Assistant 中的对话代理。

此集成可让您连接运行在 llama.cpp、llama-cpp-python、vLLM、DeepSeek 或其他兼容 API 后端等服务器上的自托管模型。

{% note %}
如果您使用的是 Ollama，建议优先使用官方的 [Ollama](/home-assistant/integrations/ollama/) 集成。
{% endnote %}

{% note %}
如果您使用的是 OpenRouter，建议优先使用官方的 [OpenRouter](/home-assistant/integrations/open_router/) 集成。
{% endnote %}

控制 Home Assistant 是通过向 AI 提供**设备控制**工具集来实现的。您可以在 {% my voice_assistants title="exposed entities page" %} 中控制它可以访问哪些设备和实体。AI 可以为您提供设备信息并控制它们。

当您通过 {% term assistant %} 助手与 llama.cpp 对话代理交谈时，Home Assistant 会首先检查您的[句子触发器](/home-assistant/triggers/conversation/)。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 `conversation.process` 动作），句子触发器不会运行。当您回答对话代理的后续问题时，它们也不会运行。

## 前提条件

此集成需要一个运行 OpenAI 兼容 API 的外部服务器。兼容服务器及其典型 URL 的标准示例包括：

- **llama.cpp**：运行在 `http://localhost:8080/v1` 或您选择的其他端口上。详情请参阅 [llama.cpp 快速入门指南](https://github.com/ggml-org/llama.cpp/tree/master#quick-start)。
- **llama-cpp-python**：运行在 `http://localhost:8000/v1` 或您选择的其他端口上。详情请参阅 [llama-cpp-python 安装指南](https://llama-cpp-python.readthedocs.io/en/latest/#installation)。
- **vLLM**：运行在 `http://localhost:8000/v1` 或您选择的其他端口上。详情请参阅 [vLLM 安装指南](https://docs.vllm.ai/en/latest/getting_started/installation/)。
- **LM Studio**：在 LM Studio 中启动服务器后，运行在 `http://localhost:1234/v1`。如果 Home Assistant 运行在另一台设备上，请在 LM Studio 中开启 **Serve on Local Network**，并使用该计算机的 IP 地址代替 `localhost`。详情请参阅 [LM Studio OpenAI 兼容性指南](https://lmstudio.ai/docs/developer/openai-compat)。
- **DeepSeek**：使用云端 API URL `https://api.deepseek.com`。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "您运行的 OpenAI 兼容服务器的基础 URL。例如，`http://localhost:8080/v1`。"
API key:
  description: "连接到服务器时使用的 API 密钥。如果您的服务器不需要身份验证，则此项可选。"
{% endconfiguration_basic %}

连接建立后，系统将提示您选择要使用的聊天模型。

{% include integrations/option_flow.md %}

对话代理具有以下配置选项：

{% configuration_basic %}
Instructions:
  description: "关于 AI 应如何响应您的请求的指令。使用 [Home Assistant Templating](/home-assistant/docs/templating/) 编写。"
AI tools:
  description: "**设备控制**仅访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可访问所有内容，且仅对管理员有效，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。"
Recommended model settings:
  description: "选择是否使用推荐的模型设置。如果启用，最大 token 数、温度和 top P 将使用默认值。"
{% endconfiguration_basic %}

如果您选择不使用推荐设置，则可以配置以下选项：

{% configuration_basic %}
Model:
  description: "用于文本生成的语言模型。"
Maximum tokens to return in response:
  description: "AI 模型在完成提示时应生成的最大 token 数。"
Temperature:
  description: "决定模型在生成文本时应采用的创造性和冒险程度的值。温度越高，模型越有可能生成意想不到的结果；温度越低，结果则越具确定性。"
Top P:
  description: "温度的替代方案，top P 决定模型在生成文本时应考虑的最可能的词语选择的比例。"
{% endconfiguration_basic %}

## 支持的功能

**llama.cpp** 集成提供以下实体：

- **对话代理**：一个可以处理基于文本的查询、响应请求，并在配置后控制 Home Assistant 设备的对话代理

## 已知限制

此集成需要一个实现了 OpenAI 兼容聊天补全 API 的外部服务器。依赖于特定专有 API 属性的功能（例如计费或用量跟踪）不受支持。

## 故障排除

### 无法连接到服务器

#### 症状：设置期间连接失败或超时

在配置集成时，您收到连接错误。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认服务器正在运行，并且可以从 Home Assistant 主机访问。
2. 验证 URL 包含正确的协议（HTTP 或 HTTPS）、主机名、端口和路径（例如 `/v1`）。
3. 确保任何防火墙或网络设置不会阻止 Home Assistant 与服务器之间的连接。
4. 如果需要身份验证，请验证 API 密钥是否正确。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
