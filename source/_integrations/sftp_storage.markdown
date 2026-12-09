---
description: 允许将通过备份系统创建的备份存储到远程 SFTP 主机上。
ha_release: '2025.10'
ha_domain: sftp_storage
related:
  - docs: /common-tasks/general/backups/
    title: 备份
  - docs: /more-info/backup-emergency-kit/
    title: 备份应急工具包
---

**SFTP Storage** {% term integration %} 集成与核心的[备份（Backup）](/home-assistant/integrations/backup)集成协同工作。当您在[备份（Backup）](/home-assistant/integrations/backup)集成设置的**位置**部分启用 **SFTP Storage** 后，Home Assistant 会自动将手动和自动备份存储到您的远程 SSH/SFTP 服务器上。

要了解如何创建和恢复备份，请参阅[常见任务](/home-assistant/common-tasks/general/backups/)下的备份部分。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 要连接的 SSH/SFTP 服务器的主机名或 IP 地址。
  required: true
  type: string
Port:
  description: SSH/SFTP 服务器的端口。通常为 22。
  required: true
  type: integer
  default: 22
Username:
  description: 用于身份验证的用户名。
  required: true
  type: string
Password:
  description: 用于身份验证的密码。请提供此项或 `Private Key File`。
  required: true
  type: string
Private Key File:
  description: 上传用于身份验证的私钥文件。该密钥不能使用密码短语保护。请提供此项或 `Password`。
  required: true
  type: selector
Remote path:
  description: 上传备份的远程路径。该目录必须已存在，且 `Username` 中提供的用户必须对其具有写入权限。
  required: true
  type: string
{% endconfiguration_basic %}

如果同时提供了 `Password` 和 `Private Key File`，服务将首先尝试使用私钥登录，如果私钥身份验证失败，则回退到基于密码的身份验证。

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

{% include integrations/remove_device_service.md %}

- 移除集成后，存储在远程服务器上的所有 Home Assistant 备份不会被自动删除。您需要手动从远程文件系统中删除它们。
