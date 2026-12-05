---
description: 关于如何设置 IDrive e2 存储桶以用作备份位置的说明。
ha_release: 2026.3
ha_domain: idrive_e2
---

**IDrive e2** {% term integration %} 允许你将 [IDrive e2](https://www.idrive.com/s3-storage-e2/) 存储桶与 Home Assistant 备份功能配合使用。

## 前提条件

在配置此集成之前，你需要准备你的 IDrive e2 账户。这包括创建一个用于存储备份的存储桶，以及一个对该存储桶具有权限的访问密钥。

{% details "创建一个新的 IDrive e2 存储桶" %}

1. 登录 [IDrive e2 管理控制台](https://app.idrivee2.com/dashboard/)。
2. 按照 iDrive 文档中[创建存储桶](https://www.idrive.com/s3-storage-e2/videos)的步骤操作。
3. 当提示定义存储桶名称时，请确保其唯一：**名称**（例如 `home-assistant-backups-123456`）。
4. 调整设置时：
   - **存储桶中的文件为私有**：默认启用。建议保持启用。
   - **版本控制**（可选）：允许你在 Home Assistant 删除备份后恢复它们，但*可能会增加存储成本*。禁用此项可根据保留设置允许永久删除。
5. 记下存储桶名称和区域。你稍后会用到它们。

{% enddetails %}

{% details "创建一个访问密钥" %}

要创建一个可访问该存储桶的访问密钥：

1. 登录 [IDrive e2 管理控制台](https://app.idrivee2.com/dashboard/)。
2. 按照 iDrive 文档中[创建访问密钥](https://www.idrive.com/s3-storage-e2/videos)的步骤操作。
3. 当提示定义名称时，请使其具有描述性（例如 `home-assistant-backup`）。
4. 调整设置时：
   - **访问密钥过期**：默认禁用。建议保持禁用。
   - **访问权限**：读取和写入（默认）。
     - **允许删除对象**：默认启用。建议保持启用。
     - **允许删除存储桶**：*禁用此选项*（不勾选）。
5. 将访问密钥分配给你之前创建的存储桶。
6. 记下 **Access key id** 和 **Secret access key**。在 Home Assistant 中配置此集成时你会用到它们。

{% enddetails %}

{% note %}

- 避免使用权限超出必要范围的凭据。
- 通过将凭据限制到特定的存储桶，你可以降低风险并帮助保持你的 IDrive e2 账户安全。

{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Access key id:
  description: "你的 IDrive e2 账户的访问密钥 ID。"
Secret access key:
  description: "你的 IDrive e2 账户的秘密访问密钥。"
Bucket name:
  description: "用于存储备份的 IDrive e2 存储桶名称。存储桶必须已存在，并且可由提供的凭据写入。"
{% endconfiguration_basic %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
