---
description: 有关如何设置 OneDrive for Business 以配合备份使用的说明。
ha_release: 2026.3
ha_domain: onedrive_for_business
related:
  - docs: /common-tasks/general/backups/
    title: 备份
---

**OneDrive for Business** {% term integration %} 集成允许您使用 [OneDrive for Business](https://www.microsoft.com/microsoft-365/onedrive/online-cloud-storage) 来存储 [Home Assistant 备份](/home-assistant/common-tasks/general/backups/)。

备份加密默认启用，可以按照[备份文档](/home-assistant/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups)中的说明将其禁用。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Tenant ID:
  description: "集成所用账户所在的 Entra ID 租户的租户 ID。"
Client ID:
  description: "集成所用的应用注册的应用程序 ID。"
Client secret:
  description: "应用注册的应用程序密钥。"
Folder path:
  description: "用于存储备份的文件夹路径。"

{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

## 集成所需的权限

该集成将在您的 OneDrive 上请求以下权限才能正常工作：

- `Files.ReadWrite.All`：授予应用程序在您 OneDrive 的任何文件夹中读取和写入的权限。遗憾的是，与个人版 OneDrive 不同，OneDrive for Business 不支持 `Files.ReadWrite.AppFolder` 权限，因此这是最小可能的权限。
- `offline_access`：授予应用程序刷新其身份验证令牌的权限，无需您手动干预。
- `openid`：授予应用程序读取基本信息的权限，例如您是否拥有 OneDrive。


## 获取应用程序凭据

您需要按照[微软关于注册应用程序的指南](https://learn.microsoft.com/entra/identity-platform/quickstart-register-app?tabs=certificate)来创建您自己的客户端 ID 和密钥。

请确保在应用注册中配置以下设置：

- **Supported account types（支持的账户类型）**：选择 `Accounts in this organizational directory only`（推荐）、`Accounts in any organizational directory` 或 `Accounts in any organizational directory (Any Microsoft Entra ID tenant - Multitenant) and personal Microsoft accounts` 之一
- **Redirect URI（重定向 URI）**：类型：`Web`，URL：`https://my.home-assistant.io/redirect/oauth`



## 传感器

该集成提供以下传感器，每 5 分钟更新一次：

- **总可用存储空间**：您的驱动器的总大小（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）。
- **已用存储空间**：您已使用的存储空间量。
- **剩余存储空间**：驱动器中剩余的存储空间量。
- **驱动器状态**：根据剩余存储空间计算得出的驱动器状态。可能的值：`Normal`、`Nearing limit`、`Critical`、`Exceeded`。

{% note %}
处于 **驱动器状态** `Exceeded` 的驱动器将被自动冻结（即您无法再上传任何备份和文件），直到您释放出足够的存储空间。
{% endnote %}

## 故障排除

目前我们没有任何已知的故障排除步骤，如果您发现问题，请创建文档 PR。谢谢！

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
