---
description: 让您的公网 IP 地址与您的 Duck DNS 子域名保持同步。
ha_release: 0.55
ha_domain: duckdns
---

**Duck DNS** {% term integration %} 可让您的 Duck DNS 子域名与您当前的公网 IP 地址保持同步。

## 关于 Duck DNS

[Duck DNS](https://www.duckdns.org) 是一项免费的动态 DNS 服务，可让您在 `duckdns.org` 下为路由器使用的公网 IP 地址分配一个自定义子域名。当您的互联网服务提供商动态分配 IP 地址、导致其随时间变化时，这尤其有用。Duck DNS 可确保您选择的子域名始终指向正确的 IP。

{% note %}

如果您正在运行适用于 Home Assistant 的 Duck DNS 应用（以前称为 Duck DNS 附加组件），则无需此集成。该应用会将您的 IP 更新到 Duck DNS。

{% endnote %}

## 此集成的用途

- 让您的 Duck DNS 子域名自动与您的公网 IP 保持同步。
- 更新 ACME DNS-01 挑战，以实现自动 SSL 证书验证。

## 前提条件

要设置此集成，您需要您的 Duck DNS 子域名和令牌。您可以在登录后的 [Duck DNS 主页](https://www.duckdns.org) 上找到这些信息。如果您还没有账户，请使用您偏好的方式（例如 GitHub 或 Google）注册，然后创建一个新的子域名。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
  domain:
    description: 您的 Duck DNS 子域名（不含 `.duckdns.org` 后缀）。
    required: true
  access_token:
    description: 您的 Duck DNS 访问令牌。登录网站即可获取。
    required: true
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 数据更新

此集成每 5 分钟将您的公网 IP 与您的 Duck DNS 子域名同步一次。

## 已知限制

- Duck DNS 的错误信息无法明确指示身份验证失败。如果您重新创建了令牌，请确保使用新令牌更新您的 Duck DNS 配置条目。
- 此集成会定期更新您的 Duck DNS 子域名，而不是持续监控您的公网 IP。长时间断网后，更新间隔会增加以减少不必要的请求。一旦您的互联网连接恢复，您的子域名可能需要长达 30 分钟才能反映您当前的 IP。

## 故障排除

**Duck DNS** 集成依赖有效的互联网连接来更新您子域名的 DNS 记录。如果遇到问题，请确认您的网络连接稳定且 Duck DNS 服务可访问。此外，Duck DNS 服务本身也可能出现停机，无论是意外停机还是计划维护。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，一旦问题再次出现，立即停止调试日志（*调试日志文件将自动开始下载*）。

## 移除集成

此集成可以通过以下步骤移除：

{% include integrations/remove_device_service.md %}
