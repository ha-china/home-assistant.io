---
description: 关于如何设置 Azure 存储账户以配合备份使用的说明。
ha_release: 2025.3
ha_domain: azure_storage
---

此{% term integration %}允许您使用 [Azure 存储账户](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview)来配合 Home Assistant 备份使用。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Storage account name:
  description: "存储账户的名称。仅名称，无需其他内容。"
Container name:
  description: "用于存储备份的 Blob 容器名称。如果该容器不存在，将会被创建。默认为 `hass-backups`。"
Storage account key:
  description: "两个存储账户密钥之一。用于对存储账户进行身份验证"
{% endconfiguration_basic %}


## 已知限制

- 目前仅支持默认 URL 为 `storageaccountname.blob.core.windows.net` 的存储账户
- 由于仅支持基于密钥的身份验证，因此必须在您的存储账户中启用该功能。

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

{% include integrations/remove_device_service.md %}

## 故障排除

{% details "Authentication failure" %}

请检查您的存储账户是否允许 [`Shared Key` 访问](https://learn.microsoft.com/en-us/azure/storage/common/shared-key-authorization-prevent?tabs=portal#remediate-authorization-via-shared-key)。

{% enddetails %}

{% details "DNS Error" %}

您可能会遇到 `aiodns.error.DNSError: (4, 'Domain name not found')` 错误。

要解决此问题：

1. 在 Home Assistant 中导航至 **设置 → 系统 → 网络 → DNS 服务器**
2. 手动将备用 DNS 服务器设置为 `1.1.1.1`（Cloudflare）和 `8.8.8.8`（Google）（或您偏好的其他服务器）。这样 Home Assistant 就能成功解析 Azure 的域名。
3. 重启 Home Assistant 以使新设置生效。

{% enddetails %}
