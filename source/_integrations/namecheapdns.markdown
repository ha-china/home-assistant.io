---
description: 让您的 Namecheap 动态 DNS 保持最新
ha_release: 0.56
ha_domain: namecheapdns
related:
  - docs: /docs/configuration/
    title: 配置文件
---

通过 **Namecheap DynamicDNS** {% term integration %}，您可以自动更新托管在 Namecheap 的 [FreeDNS](https://www.namecheap.com/store/domains/freedns/) 或 [PremiumDNS](https://www.namecheap.com/security/premiumdns/) 服务上的动态 DNS 记录。

## 前提条件

在设置该集成之前，您需要准备以下要素：

 - 拥有一个 [Namecheap 账户](https://ap.www.namecheap.com/)。
 - 您要更新的 **主机**（`@` 表示更新根域名）和 **域名**，以及该域名的 **动态 DNS 密码**。您可以在 [Namecheap 账户](https://ap.www.namecheap.com/) 中的 **Domain List** > **Manage** > **Advanced DNS** > **Dynamic DNS** 下找到动态 DNS 密码。

## 关于 Namecheap

[Namecheap](https://www.namecheap.com/) 是一家域名注册商和网站托管服务提供商，为在 Namecheap 及其他注册商注册的域名提供免费和付费的 DNS 服务，包括动态 DNS 更新服务。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
  host:
    description: 要更新的主机（'home' 对应 home.example.com）。使用 '@' 更新根域名
  domain:
    description: 要更新的域名（'example.com'）
  password:
    description: 该域名的动态 DNS 密码
{% endconfiguration_basic %}

更多操作说明，请参阅 Namecheap 的 [How do I set up a Host for Dynamic DNS?](https://www.namecheap.com/support/knowledgebase/article.aspx/43/11/how-do-i-set-up-a-host-for-dynamic-dns) 指南。

## 数据更新

该集成每 5 分钟将您的公网 IP 同步到您的（子）域名的 DNS 记录中。

## 已知限制

- Namecheap 仅支持更新 IPv4 地址。
- 该集成会定期更新您的（子）域名的 DNS 记录，而不是持续监控您的公网 IP。

## 故障排除

**Namecheap DynamicDNS** 集成依赖有效的互联网连接来更新您的（子）域名的 DNS 记录。如果遇到问题，请确认您的网络连接稳定，并且 Namecheap DynamicDNS 服务可以访问。此外，Namecheap DynamicDNS 服务本身也可能出现停机，无论是意外故障还是计划内维护。

无论如何，在报告问题之前，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，一旦问题再次出现，立即停止调试日志（*调试日志文件将自动开始下载*）。

## 移除集成

按照以下步骤可以移除该集成：

{% include integrations/remove_device_service.md %}
