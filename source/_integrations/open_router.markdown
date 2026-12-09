---
description: 有关如何将 OpenRouter 集成为对话代理的说明
ha_release: 2025.8
ha_domain: open_router
---

[OpenRouter](https://openrouter.ai/) {% term integration %} 允许您在 Home Assistant 中将 OpenRouter API 用作对话代理（conversation agent）。

此集成提供了一种与 OpenRouter 上提供的各种 AI 模型交互的方式，同时计费由 OpenRouter 处理。
您甚至可以使用自己的第三方（如 OpenAI）API 密钥。

{% include integrations/config_flow.md %}

## 生成 API 密钥

API 密钥用于对 OpenRouter 的请求进行身份验证。要生成 API 密钥，请执行以下步骤：

- 登录 [OpenRouter](https://openrouter.ai/) 或注册一个账户。
- 前往账户设置中的 **API Keys** 部分。
- 要生成新密钥，请选择 **Create API Key**。
- 为密钥命名，并务必设置计费限额。

## 对话代理选项

当您添加或重新配置对话代理时，可以设置以下选项：

{% configuration_basic %}
Model:
  description: 代理使用的 OpenRouter 模型。详情请参阅 [OpenRouter 模型](https://openrouter.ai/models)页面。
Instructions:
  description: 给 AI 的指令，说明它应如何响应您的请求。使用 [Home Assistant 模板](/home-assistant/docs/templating/)编写。
AI tools:
  description: "**设备控制**仅访问您[暴露](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可访问所有内容，但仅适用于管理员，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。"
Reasoning:
  description: "模型在回答之前是否进行推理，以及推理的程度。**Auto**（默认）使用模型自身的默认设置。**Off** 关闭推理，通常会使回答更快。**On** 以模型的默认级别开启推理。**Minimal**、**Low**、**Medium**、**High**、**X-High** 和 **Max** 设置推理力度：更高的级别可以改善对复杂请求的回答，但耗时更长且成本更高。并非每个模型都支持所有设置。不支持推理的模型只接受 **Auto**，始终进行推理的模型无法设置为 **Off**，并且只接受模型提供的力度级别。诸如 **Auto Router** 之类的路由器接受除 **Off** 之外的所有设置。如果模型不支持您的选择，保存时会显示错误。详情请参阅[推理令牌](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)。"
{% endconfiguration_basic %}

## 支持的功能

### 使用 AI 生成数据

OpenRouter 集成允许您使用 OpenRouter 上可用的 AI 模型生成数据。您可以在自动化、脚本中，或直接在 Home Assistant 用户界面中使用此功能。

### 使用 AI 生成图像

如果您在添加 AI 任务时选择了能够创建图像的模型，还可以使用它来生成图像。在您的自动化和脚本中使用 [`ai_task.generate_image`](/home-assistant/actions/ai_task.generate_image/) 动作。无法创建图像的模型仅支持生成数据。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
