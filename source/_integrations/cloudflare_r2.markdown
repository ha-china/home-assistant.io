---
description: 有关如何设置 Cloudflare R2 存储桶以用作备份位置的说明。
ha_release: 2026.2
ha_domain: cloudflare_r2
---

**Cloudflare R2** {% term integration %} 集成允许您将 [Cloudflare R2](https://www.cloudflare.com/developer-platform/products/r2/) 存储桶与 Home Assistant Backups 一起使用。

## 前提条件

此集成需要一个现有的 R2 存储桶以及对该存储桶的管理员访问权限，以便您可以创建 Secret Access Key。

{% details "创建一个新的 Cloudflare R2 存储桶" %}

1. 登录您的 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 在侧边栏中，前往 **Storage & databases**，点击 **R2 object storage**，然后点击 **Overview**。
3. 选择 **+ Create bucket**。
4. 选择一个唯一的 **Bucket name**，例如 `home-assistant-backups-123456`。
5. 选择您偏好的[位置](https://developers.cloudflare.com/r2/reference/data-location/)。
6. 选择您偏好的[存储类](https://developers.cloudflare.com/r2/buckets/storage-classes/#set-default-storage-class-for-buckets)（Standard 即可，因为 Infrequent Access 仍处于测试阶段）
7. 选择 **Create bucket**。

记下存储桶名称——稍后您会需要它。

{% enddetails %}

{% details "创建 API Token/Secret Key" %}

要创建一个可以访问 R2 存储桶的新 Secret Key：

1. 返回 **R2 object storage > Overview** 页面。
2. 点击 **Manage API Tokens**。
3. 点击 **Create User API token**。
4. 为其命名，例如 `Home Assistant Backup`。
5. 勾选 **Object Read & Write**。
6. 选择 **Apply to specific buckets only**，并选择您之前创建的存储桶，例如 `home-assistant-backups-123456`。
7. 不要改动其他选项，点击 **Create User API Token**。
8. 保存 **Access Key ID**、**Secret Access Key** 以及 **S3 endpoint**——在 Home Assistant 中设置 Cloudflare R2 集成时您会需要这些信息。

{% enddetails %}

{% note %}

- 避免使用权限超出所需范围的凭据和 API Key。
- 将凭据限制在特定存储桶上，可以降低风险，并有助于保障您的 Cloudflare 账户安全。

{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Access key ID:
  description: "用于连接 Cloudflare R2 的访问密钥 ID。"
Secret access key:
  description: "用于连接 Cloudflare R2 的秘密访问密钥。请参阅 [Cloudflare 文档](https://developers.cloudflare.com/r2/api/tokens/)"
Bucket name:
  description: "用于存储备份的 R2 存储桶名称。存储桶必须已存在，并且所提供的凭据对其具有写入权限。"
Endpoint URL:
  description: "Cloudflare R2 兼容 S3 的端点。"
Folder prefix:
  description: "存储桶内的可选文件夹路径。例如，`backups/homeassistant`"
{% endconfiguration_basic %}


## 移除集成

{% include integrations/remove_device_service.md %}
