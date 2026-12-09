---
description: 有关如何设置 Backblaze B2 存储桶以用作备份位置的说明。
ha_release: 2025.12
ha_domain: backblaze_b2
---

**Backblaze** {% term integration %} 集成（integration）使您可以在 Home Assistant 中使用 [Backblaze B2](https://www.backblaze.com/cloud-storage) 存储桶作为备份位置。

## 前提条件

此集成需要一个已存在的 B2 存储桶以及一个有权访问该存储桶的应用程序密钥（application key）。建议创建一个仅能访问所需存储桶和前缀（如需要）的密钥。

{% details "创建一个新的 B2 存储桶" %}

1. 登录 [Backblaze 控制台](https://secure.backblaze.com/b2_buckets.htm)。
2. [创建一个存储桶](https://www.backblaze.com/docs/cloud-storage-create-and-manage-buckets)。
   - 选择一个唯一的**存储桶名称**（例如 `home-assistant-backups-123456`）。
   - 记下存储桶名称——稍后需要用到。
3. 调整设置：
   - **将存储桶设为私有**：默认启用，建议保持。
   - **加密**：这会启用 Backblaze 的服务器端加密。它与 Home Assistant 的备份加密是相互独立的。此项为可选。如果 Home Assistant 备份已配置为使用加密，则可以禁用此选项。

{% enddetails %}

{% details "创建应用程序密钥" %}

要创建一个可以访问该存储桶的应用程序密钥：

1. 在侧边栏中转到 [**Application Keys**](https://secure.backblaze.com/app_keys.htm)。
2. [创建一个新的应用程序密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)。
   - 使用类似 `home-assistant-backup` 的名称。
   - 通过在 **Choose a bucket** 下拉菜单中选择存储桶来限制访问范围。
   - 访问类型应为 **Read and Write**。
   - **Allow List All Bucket Names** 可以不勾选。
   - 或者，如果您想将备份保存到存储桶内的特定文件夹中，可以将密钥限制为特定前缀（例如 `home-assistant-backups`）。
3. 保存 **Key ID** 和 **Application Key**。在 Home Assistant 中设置 Backblaze 集成时需要用到它们。

{% enddetails %}

{% note %}

通过将凭据限制为特定存储桶，您可以降低风险，并有助于保障 Backblaze 账户的安全。

{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Key ID:
   description: "您的 Backblaze 账户的访问密钥 ID。"
Application Key:
   description: "您的 Backblaze 账户的应用程序密钥。"
Bucket Name:
   description: "用于存储备份的存储桶名称。该存储桶必须已存在，并且所提供的凭据对其具有写入权限。"
Prefix:
   description: "备份的可选前缀。如果您想将备份存储在存储桶内的特定文件夹中，这会很有用。"
{% endconfiguration_basic %}

## 备份计划

此集成不会按照自己的计划进行备份。Home Assistant 每次在创建备份并将该存储桶作为位置时，都会将备份上传到您的存储桶。该位置会列在您的存储桶名称下方。

要按计划进行备份，请[设置自动备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)并[启用该存储桶作为自动备份的位置](/home-assistant/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups)。您也可以在[创建手动备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)时选择它。

## 故障排除

### 密钥过期

如果应用程序密钥过期，您需要创建一个新密钥并更新 Home Assistant 中的集成。

### 由于存储桶前缀不唯一导致文件被覆盖

如果您设置了前缀，所有备份都将存储在存储桶中该前缀之下。请确保该前缀是唯一的，以避免覆盖其他文件。更改前缀不会移动已有的备份。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
