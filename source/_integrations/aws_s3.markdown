---
description: 关于如何设置 AWS S3 存储桶作为备份位置的说明。
ha_release: 2025.5
ha_domain: aws_s3
---

**AWS S3** {% term integration %} 集成允许您将 [AWS S3](https://aws.amazon.com/s3/) 存储桶与 Home Assistant Backups 一起使用。

## 前提条件

{% important %}
此集成专为**仅与 Amazon AWS S3** 配合使用而设计，不适用于声称兼容 S3 API 的第三方存储提供商。不支持 Wasabi、DigitalOcean Spaces、Backblaze B2、Infomaniak 等第三方提供商。
{% endimportant %}

此集成需要一个现有的 S3 存储桶以及一个有权访问该存储桶的 IAM 用户。出于安全原因，强烈建议将 IAM 策略的范围尽可能缩小到仅包含所需的操作和资源。

{% details "创建新的 S3 存储桶" %}

1. 登录 [AWS Management Console](https://console.aws.amazon.com/)。
1. 从服务菜单中导航到 **S3**。
1. 点击 **Create bucket**（创建存储桶）。
1. 选择一个唯一的**存储桶名称**（例如，`home-assistant-backups-123456`）。
1. 选择您偏好的 AWS **区域**（例如，`eu-central-1`）。
1. 调整设置：
   - ✅ **Block all public access**（阻止所有公开访问）（默认启用，推荐）
   - ⚠️ **Enable Bucket Versioning**（启用存储桶版本控制）（可选）。这使您可以在 Home Assistant 删除备份后恢复它们，但**可能会增加存储成本**。禁用此项以允许根据保留设置进行永久删除。
1. 点击 **Create bucket**（创建存储桶）。

记下存储桶名称——稍后您会需要它。

{% enddetails %}

{% details "创建 IAM 用户" %}

要创建一个可以访问 S3 存储桶的新 IAM 用户：

1. 在 AWS Management Console 中转到 **IAM > Users**。
1. 点击 **Add users**（添加用户）。
1. 使用类似 `home-assistant-backup` 的名称。
1. 仅勾选 **Access key - Programmatic access**（访问密钥 - 编程访问）。
1. 点击 **Next: Permissions**（下一步：权限）。

现在，让我们创建并附加一个自定义 IAM 策略，为用户授予对该存储桶的必要权限：

1. 点击 **Create policy**（创建策略），转到 **JSON** 选项卡，并粘贴以下内容（替换 `YOUR_BUCKET_NAME`）：

    ```json
    {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Sid": "AllowS3BackupOperations",
          "Effect": "Allow",
          "Action": [
            "s3:ListBucket",
            "s3:GetObject",
            "s3:PutObject",
            "s3:DeleteObject",
            "s3:AbortMultipartUpload"
          ],
          "Resource": [
            "arn:aws:s3:::YOUR_BUCKET_NAME",
            "arn:aws:s3:::YOUR_BUCKET_NAME/*"
          ]
        }
      ]
    }
    ```

1. 为策略命名（例如，`HomeAssistantS3Policy`）并创建它。
1. 返回用户创建向导并附加新策略。
1. 完成用户设置。
1. 保存 **Access Key ID**（访问密钥 ID）和 **Secret Access Key**（秘密访问密钥）——在 Home Assistant 中设置 AWS S3 集成时您会需要这些信息。

{% enddetails %}

{% note %}

- 避免使用您的 AWS 根账户或拥有超出必要权限的 IAM 用户的凭据。
- 通过将凭据限制到特定存储桶，您可以降低风险并帮助确保您的 AWS 账户安全。

{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Access Key ID:
  description: "您的 AWS S3 账户的访问密钥 ID。"
Secret Access Key:
  description: "您的 AWS S3 账户的秘密访问密钥。"
Bucket Name:
  description: "用于存储备份的 S3 存储桶名称。存储桶必须已存在，并且所提供的凭据对其具有写入权限。"
Endpoint URL:
  description: "提供给 [Boto3 Session](https://boto3.amazonaws.com/v1/documentation/api/latest/reference/core/session.html) 的端点 URL。特定区域的 [AWS S3 端点](https://docs.aws.amazon.com/general/latest/gr/s3.html)可在其文档中找到。默认为 `https://s3.eu-central-1.amazonaws.com/`。"
Prefix:
  description: "S3 存储桶内用于存储备份的可选路径前缀。例如，`home-assistant` 会将备份存储在 `s3://bucket-name/home-assistant/` 中。当将同一存储桶用于多种用途时，这对于整理备份非常有用。前导和尾随斜杠将被自动移除。"
{% endconfiguration_basic %}

## 在 Home Assistant 中设置 AWS S3 集成

1. 在 Home Assistant 中，转到 **{% my integrations title="Settings > Devices & services" %}**。
1. 选择 **Add Integration**（添加集成）并搜索 **AWS S3**。
1. 输入以下详细信息：
   - 来自 IAM 用户的 Access Key ID 和 Secret Access Key
   - 您的存储桶名称
   - 区域端点（例如，`https://s3.eu-central-1.amazonaws.com/`）
   - 可选的前缀（存储桶内用于整理备份的路径；您可以将其留空）

该集成将测试连接并确认对您的 S3 存储桶的访问权限。

## 使用前缀选项整理备份

可选的前缀选项允许您在 S3 存储桶内的特定路径中整理备份。当您想要：

- 将备份存储在专用路径中（例如，`home-assistant/backups/`）
- 将同一 S3 存储桶用于多种用途
- 使用单独的备份路径管理多个 Home Assistant 实例

时，这会非常有用。

### 示例

#### 不带前缀

备份存储在存储桶的根目录下：

```txt
s3://my-bucket/
├── backup-2025-02-01.tar
├── backup-2025-02-01.metadata.json
├── backup-2025-02-02.tar
└── backup-2025-02-02.metadata.json
```

#### 带前缀 `home-assistant`

备份存储在路径前缀中：

```txt
s3://my-bucket/home-assistant/
├── backup-2025-02-01.tar
├── backup-2025-02-01.metadata.json
├── backup-2025-02-02.tar
└── backup-2025-02-02.metadata.json
```

#### 带嵌套前缀 `backups/home-assistant`

备份存储在嵌套前缀中：

```txt
s3://my-bucket/backups/home-assistant/
├── backup-2025-02-01.tar
├── backup-2025-02-01.metadata.json
├── backup-2025-02-02.tar
└── backup-2025-02-02.metadata.json
```

前缀会自动规范化，因此您可以带或不带前导/尾随斜杠输入它。例如，`home-assistant`、`/home-assistant` 和 `home-assistant/` 的工作方式完全相同。

## 传感器

该集成提供以下传感器，每 6 小时更新一次：

- **备份总大小**：为此 Home Assistant 安装在所配置的 S3 存储桶中存储的所有 Home Assistant 备份的总大小。

## 已知限制

AWS S3 集成有以下限制：

### 不支持第三方 S3 API 兼容的提供商

此集成设计为仅与官方的 Amazon AWS S3 服务配合使用。尽管声称兼容 S3 API，但 Wasabi、DigitalOcean Spaces、Backblaze B2、Infomaniak、OVH Cloud 等第三方存储提供商经常被证明不兼容。即使它们最初看起来可以正常工作，也无法保证未来与此 AWS S3 集成保持持续兼容。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
