---
description: 如何配置 OPNsense 集成的说明
ha_release: 0.105
ha_domain: opnsense
---

[OPNsense](https://opnsense.org/) 是一个基于 FreeBSD 的开源防火墙和路由平台。Home Assistant 目前支持以下设备类型：

- [设备存在检测](#presence-detection)

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "路由器 API 的完整 URL。例如，`https://router.local:443/api`"
API key:
  description: "API 密钥。"
API secret:
  description: "与您的 API 密钥配对并用于身份验证的密钥。"
Verify SSL:
  description: "是否验证路由器的 SSL 证书。除非您的路由器在可信环境中使用自签名证书，否则请保持启用。禁用证书验证会降低安全性，因为 Home Assistant 将无法再确认其连接的是正确的路由器。"
Tracker interfaces:
  description: "可选择限制用于设备扫描的接口。"
{% endconfiguration_basic %}

API 密钥和 API 密钥值需要通过 Web 界面从您的 OPNsense 路由器获取。有关此过程的更多信息，请参阅 OPNsense [文档](https://docs.opnsense.org/development/how-tos/api.html#creating-keys)。

API 用户需要以下权限：

- GUI Name: Diagnostics: ARP Table
- GUI Name: Status: Interfaces
- GUI Name: System: Firmware

## 设备存在检测

此平台通过查看连接到 OPNsense 路由器的设备来检测设备存在。
