---
description: 支持my.home-assistant.io重定向服务。
ha_release: 2021.3
ha_domain: my
related:
  - docs: /docs/tools/quick-search/#my-links
    title: My links
---

**My Home Assistant** {% term integration %} 集成为 [My Home Assistant](https://my.home-assistant.io) 重定向服务提供支持。该服务允许来自 Home Assistant 外部的链接（例如本文档中的链接）打开您自己的 Home Assistant 实例中的特定页面，而无需知道其主机名或 IP 地址。

例如，当文档中说“前往 {% my integrations title="**Settings** > **Devices & services**" %}”时，选择该链接会在您选择或保存在浏览器中的 Home Assistant 实例中打开 **Devices & services** 页面。

## 使用场景

- **文档链接**：直接从本文档打开特定的 Home Assistant 页面，例如直接跳转到添加集成（integration）或打开日志。
- **博客文章和发布说明**：从博客文章或发布公告中的链接跳转到您自己的 Home Assistant 中的相应位置。
- **第三方工具和集成**：让外部应用程序深度链接到 Home Assistant，而无需知道或存储您的实例 URL。

## 工作原理

My Home Assistant 是一项托管在 [my.home-assistant.io](https://my.home-assistant.io) 的重定向服务。当您选择一个 My 链接时，该服务会询问您的浏览器要打开哪个 Home Assistant 实例。您的实例 URL 仅存储在您的浏览器本地，绝不会发送到任何外部服务，甚至不会发送到 My Home Assistant 服务本身。一旦您选择了实例，后续的 My 链接将直接打开，无需再次询问。

该集成在 Home Assistant 中注册了一个隐藏面板，用于处理来自 My Home Assistant 服务的传入重定向，并将您带到正确的页面。

{% tip %}
My Home Assistant 的设计充分考虑了隐私。您的 Home Assistant 实例 URL 保留在您的浏览器中，不会发送到 My Home Assistant 服务。
{% endtip %}

更多信息请参阅 [My Home Assistant FAQ](https://my.home-assistant.io/faq/)。

## 配置

该集成默认作为 [`default_config`](/home-assistant/integrations/default_config/) 的一部分启用，因此无需进行设置。如果您已从 {% term "`configuration.yaml`" %} 文件中删除了 `default_config:` 行，可以手动启用该集成：

```yaml
# Example configuration.yaml entry
my:
```

## 创建您自己的 My 链接

您可以创建自己的 My 链接与他人分享。访问 [my.home-assistant.io/create-link](https://my.home-assistant.io/create-link/) 浏览可用的重定向并生成可复制和分享的链接。
