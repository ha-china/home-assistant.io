---
description: 将您的 Redgtech 智能开关与 Home Assistant 集成。
ha_release: 2026.3
ha_domain: redgtech
---

**Redgtech** {% term integration "integration 集成" %} 将您的 [Redgtech](https://redgtech.com.br/) 智能开关连接到 Home Assistant。Redgtech 是一个巴西智能家居品牌，生产连接云端的开关和继电器。通过此集成，您可以直接从 Home Assistant 控制和监控您的 Redgtech 开关。

## 前提条件

1. 如果您还没有 **Redgtech** 账户，请先创建一个。
2. 使用 Redgtech 应用将您的设备添加到账户中。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: 与您的 Redgtech 账户关联的电子邮件地址。
Password:
  description: 您的 Redgtech 账户密码。
{% endconfiguration_basic %}

## 支持的功能

### 开关

**Redgtech** 集成为您 Redgtech 账户中的每个智能开关提供一个开关实体（entity）。每个开关实体都支持开启和关闭。

## 数据更新

**Redgtech** 集成每 15 秒{% term polling "polling 轮询" %}一次 Redgtech 云端 API 以获取设备状态。该集成会在需要时自动处理令牌续期，因此您无需手动重新进行身份验证。

## 故障排除

### 集成无法连接

请确保您的互联网连接正常，并且您的 Redgtech 设备在 Redgtech 应用中可见且可控制。如果不可见或不可控制，请检查设备的电源和网络连接。

### 设置后设备未出现

请确保您的设备已在 Redgtech 应用中正确配置，并且您的 Redgtech 账户有权访问这些设备。如果设备仍然缺失，请尝试移除并重新添加该集成。

### 身份验证错误

请验证您的电子邮件地址和密码是否正确，以及您的 Redgtech 账户是否处于活动状态。您可以通过登录 Redgtech 应用来确认您的凭据。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
