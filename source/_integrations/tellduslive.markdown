---
description: 将 Telldus Live 集成到 Home Assistant 的说明。
ha_release: 0.11
ha_domain: tellduslive
---

**Telldus Live** {% term integration %} 集成（integration）可让你连接到 [Telldus Live](https://live.telldus.com) API。它是一个云平台，用于连接你家中与 Tellstick Net 或 Tellstick ZNet 相连的设备。

{% important %}
你需要订阅 [Telldus Premium](https://telldus.com/en/telldus-premium/) 才能访问云 API（https://telldus.com/en/important-announcement-english/）。
{% endimportant %}

本地 API 目前仅支持一台设备。本地 API 仅在 Znet Lite 产品上受支持，较旧的硬件（例如 Tellstick Net）不支持本地 API。

{% include integrations/config_flow.md %}

该集成将通过 Home Assistant 用户界面提供配置，让你将其与你的 Telldus Live 账户关联。

{% note %}

如果你收到错误消息："The path '/tellduslive/authorize' was not found"，你必须切换到允许 HTTP 连接的网页浏览器。已知 Firefox 可以正常工作，而 Chrome 已知会导致问题。

{% endnote %}
