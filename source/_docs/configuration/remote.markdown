---
title: "远程访问 Home Assistant"
description: "有多种方式可以从家庭网络之外访问你的 Home Assistant。推荐的方式是 Home Assistant Link，它无需向互联网暴露任何内容即可工作。"
related:
  - docs: /docs/configuration/securing/
    title: 保护你的实例
  - url: https://www.nabucasa.com/config/remote/
    title: Home Assistant Link - 远程访问
---

默认情况下，你只能在本地网络中访问你的 Home Assistant，这保证了私密性和安全性。如果你想从家外访问它，例如在上班或度假时控制你的设备，你有几种选择。

对大多数人来说，最简单、最安全的方式是 [Home Assistant Link](/home-assistant/link/)。其他方式在下方列出，供喜欢自己动手设置的用户参考。

{% tip %}
在将 Home Assistant 暴露到互联网之前，请先遵循[安全检查清单](/home-assistant/docs/configuration/securing/)。
{% endtip %}

## Home Assistant Link

[Home Assistant Link](https://www.nabucasa.com) 让你随时随地远程访问你的 Home Assistant，无需在路由器上打开任何端口，也无需将家庭网络暴露到互联网。登录后，只需在用户界面中切换一个开关即可完成设置。

系统会为你生成一个唯一的远程 URL，你的设备与家之间的所有流量都会自动加密。你的 Home Assistant Link 订阅还能为 Home Assistant 本身的开发提供资金支持。

## VPN

远程访问 Home Assistant 的一种安全方式是使用虚拟专用网络（VPN）服务，例如 [Tailscale](https://tailscale.com/) 或 [ZeroTier One](https://www.zerotier.com/)。

在从本地网络之外连接 Home Assistant 之前，需要先建立 VPN 连接。VPN 会保证此连接的安全。使用 Home Assistant Companion 应用（例如在移动设备上）时，如果没有此连接，你的传感器将不会在 Home Assistant 中更新。

## 反向代理

反向代理是位于 Home Assistant 前面的中间服务器。使用反向代理时，你必须将 Home Assistant 配置为信任它；否则，请求会被有意拦截。

要信任你的反向代理，请前往 {% my network title="**Settings** > **System** > **Network**" %}。在 **HTTP server** 下，打开 **Trust X-Forwarded-For**，并将代理添加到 **Trusted proxies** 中。

参见 [HTTP 集成文档中的反向代理](/home-assistant/integrations/http/#reverse-proxies)。

如果你的反向代理或 CDN 会缓存响应，请参见[反向代理或 CDN 后面的缓存](/home-assistant/integrations/http/#caching-behind-a-reverse-proxy-or-cdn)。

## 端口转发

设置从路由器到 Home Assistant 监听端口的端口转发。要找到此端口，请前往 {% my network title="**Settings** > **System** > **Network**" %}。在 **HTTP server** 下，查看 **Server port**。

默认端口取决于你的安装方式：

- 新安装的 {% term "Home Assistant Operating System" %} 使用端口 80。
- 在 2026.8 之前设置的 Home Assistant OS 安装会保留其已使用的端口，通常是 8123。
- 其他安装类型使用端口 8123。

端口转发需要在路由器的设置中进行，通常通过其网页界面或应用。每个路由器的步骤都不同。要了解具体步骤，请查看路由器的说明书，或在网络上搜索你的路由器型号和"端口转发"。在路由器上，你可以使用任何空闲端口并将其转发到 Home Assistant 的端口。

开放端口的一个问题是，某些互联网服务提供商只提供动态 IP。这可能导致你在外出时无法访问 Home Assistant。你可以通过使用免费的动态 DNS 服务（如 [DuckDNS](https://www.duckdns.org/)）来解决这个问题。

如果你无法远程访问你的 Home Assistant 安装，请记得检查你的 ISP 是否为你提供了专用 IP，而不是通过 [CG-NAT](https://en.wikipedia.org/wiki/Carrier-grade_NAT) 与其他用户共享的 IP。由于 IPv4 地址短缺，这种情况如今已相当普遍。一些（甚至大多数）ISP 会要求你支付额外费用才能分配到专用的 IPv4 地址。

{% caution %}
仅仅开放一个端口并不安全。如果你要远程访问 Home Assistant 安装，你绝对应该考虑对流量进行加密。详情请查看[使用 Let's Encrypt 设置加密](/home-assistant/blog/2017/09/27/effortless-encryption-with-lets-encrypt-and-duckdns/)的博客文章，或这篇关于在 Home Assistant 中使用 Let's Encrypt 的[详细指南](https://community.home-assistant.io/t/196970)。
{% endcaution %}

## 将远程 URL 添加到 Home Assistant

要设置从本地网络之外访问你的 Home Assistant 所使用的 URL，请按照以下步骤操作：

1. 前往 {% my network title="**Settings** > **System** > **Network**" %}。
2. 在 **Home Assistant URL** 下，在 **Internet** 字段中输入你之前为实例设置的外部 URL。
    - 如果你使用 Home Assistant Link，可以改为打开 **Use Home Assistant Link**，系统会自动使用你的 Nabu Casa URL。
3. 选择 **Save**。
