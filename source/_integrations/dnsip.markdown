---
description: 有关如何将 DNS IP 传感器集成到 Home Assistant 的说明。
ha_release: '0.40'
ha_domain: dnsip
---

**DNS IP** {% term integration %} 会将以 DNS 解析方式（每 2 分钟）获取的 IP 地址作为其值公开。它会根据解析器的可访问性，以单独的传感器分别提供 IPv4 和 IPv6 查询。

1. 使用默认值启用 {% term integration %} 时，它会使用主机名 `myip.opendns.com` 查询 [OpenDNS](https://www.opendns.com/) 名称服务器，该主机名将解析为你的外部/公共 IP 地址。
2. 如果指定 `hostname`，则会执行常规 DNS 查询，为你提供该主机名解析到的 IP。如果你的主机名解析到多个 IP 地址，则最低的 IP 将作为状态返回。前 10 个 IP 将按升序在 `ip_addresses` 属性中返回。

{% include integrations/config_flow.md %}

{% configuration_basic %}
主机:
  description: 要解析为其 IP 地址的目标主机名。
解析器:
  description: "通过指定 IPv4（例如 `1.1.1.1`）或 IPv6 地址（例如 `2606:4700:4700::1111`）来覆盖默认 DNS 解析器"
端口:
  description: "覆盖默认 DNS 端口（`53`）。可用于绕过本地 DNS 过滤或重定向。"
{% endconfiguration_basic %}

集成设置完成后，可通过调整其选项来修改解析器和端口：

{% include integrations/option_flow.md %}

## 数据获取与限制

解析 IP 地址每两分钟执行一次。

如果由于连接问题或其他错误而无法解析 IP 地址，则会重试 3 次，然后变为不可用。

## 故障排除

此服务依赖互联网连接，并且所选的**解析器**可用。

- 开启调试日志并检查日志。
- 使用任何可用的命令行工具或网站手动测试解析主机名。
- 手动重新加载集成。

## 移除集成

{% include integrations/remove_device_service.md %}
