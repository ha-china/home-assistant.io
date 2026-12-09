---
description: 关于如何设置用于备份和文件上传的 WebDAV 位置的说明。
ha_release: 2025.3
ha_domain: webdav
related:
  - docs: /common-tasks/general/backups/
    title: 备份
---

此{% term integration %}允许您使用兼容 [WebDAV](https://en.wikipedia.org/wiki/WebDAV) 的服务器作为 [Home Assistant 备份](/home-assistant/common-tasks/general/backups/)的存储位置。您还可以使用[上传文件](/home-assistant/actions/webdav.upload/)动作将 Home Assistant 中的文件（例如摄像头快照）上传到您的 WebDAV 服务器。

## 安装

{% include integrations/config_flow.md %}
{% configuration_basic %}
URL:
  description: "WebDAV 服务器的 URL。下面提供了常见的示例。"
Username:
  description: "WebDAV 服务器的用户名。"
Password:
  description: "WebDAV 服务器的密码。"
Backup path:
  description: "备份存储文件夹的路径。该路径相对于 WebDAV 服务器的根目录。此路径仅用于备份。通过**上传文件**动作上传的文件会保存到您在动作中选择的目标文件夹。"
Verify SSL:
  description: "验证 WebDAV 服务器的 SSL 证书。"
{% endconfiguration_basic %}

### 常见的 WebDAV URL

- [Nextcloud](https://nextcloud.com/)：`https://<your-nextcloud-domain>/remote.php/webdav/`，或者您也可以在 Nextcloud 实例的界面中找到它。
  为此，请打开文件概览，并点击左侧栏中的“设置”。
- [Owncloud](https://owncloud.com/)：`https://<your-owncloud-domain>/remote.php/webdav/`
- [Hetzner Storage Box](https://www.hetzner.com/storage/storage-box)：`https://<username>.your-storagebox.de`
- [Strato HiDrive](https://www.strato.de/)：`https://webdav.hidrive.strato.com`
- [Seafile](https://manual.seafile.com/13.0/extension/webdav/)：`https://<your-seafile-domain>/seafdav`，如果您的 Seafile 运行在反向代理之后，请确保添加相应的端口，默认情况下 WebDAV 在端口 8080 上提供服务。
- [Beeline Cloud](https://cloudbeeline.ru/)：`https://webdav.cloudbeeline.ru` – 免费 10GB（永久），要启用 WebDAV – 前往“个人资料” → “安全”并切换该设置（截图和[详细说明请见此处](https://t.me/another_mvp/49)）。
- [Mail.ru Cloud](https://cloud.mail.ru/)：`https://webdav.cloud.mail.ru/` – 免费 8GB（永久）。

{% include integrations/actions.md %}

## WebDAV 自动化示例

除了存储备份之外，您还可以使用 WebDAV 将 Home Assistant 中的文件（例如摄像头快照）副本保存到自己的服务器上。以下是一些帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：检测到移动时上传快照

当前门检测到移动时，拍摄快照并将其上传到您的 WebDAV 服务器，这样即使 Home Assistant 离线，您也有一份副本。快照每次都使用相同的文件名，因此每次上传都会替换服务器上的上一个快照。

- **触发器**：状态改变
  - **实体**：前门移动传感器
  - **到**：已检测
- **动作**：拍摄摄像头快照
  - **目标**：前门摄像头
  - **文件名**：`/config/www/snapshots/front_door.jpg`
- **动作**：上传文件
  - **配置条目**：您的 WebDAV 服务器
  - **文件名**：`/config/www/snapshots/front_door.jpg`
  - **目标文件夹**：`Snapshots`

{% details "YAML example for uploading a snapshot on motion" %}

{% example %}
automation: |
  alias: "Upload a snapshot when motion is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  actions:
    - action: camera.snapshot
      target:
        entity_id: camera.front_door
      data:
        filename: /config/www/snapshots/front_door.jpg
    - action: webdav.upload
      data:
        config_entry_id: a1bee602deade2b09bc522749bbce48e
        filename: /config/www/snapshots/front_door.jpg
        destination_folder: Snapshots
{% endexample %}

{% enddetails %}

### 自动化：每晚上传所有快照

每晚将 `snapshots` 文件夹中的所有快照上传到您的 WebDAV 服务器。通配符会匹配文件夹中的每个 JPG 文件，因此您无需逐个列出文件。

- **触发器**：时间
  - **在时间**：`23:00`
- **动作**：上传文件
  - **配置条目**：您的 WebDAV 服务器
  - **文件名**：`/config/www/snapshots/*.jpg`
  - **目标文件夹**：`Snapshots/Archive`

{% details "YAML example for uploading all snapshots every night" %}

{% example %}
automation: |
  alias: "Upload all snapshots every night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: webdav.upload
      data:
        config_entry_id: a1bee602deade2b09bc522749bbce48e
        filename: /config/www/snapshots/*.jpg
        destination_folder: Snapshots/Archive
{% endexample %}

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外的步骤。

{% include integrations/remove_device_service.md %}

- 如果您移除该集成，备份文件夹不会被自动删除。您必须手动删除它。

## 已知问题 / 限制

由于 WebDAV 的特性，服务器需要具有相当高的文件上传限制。
如果您在备份时遇到问题，请检查服务器配置或咨询您的 WebDAV 服务提供商。

以下 WebDAV 服务已知在与 Home Assistant 备份配合使用时存在问题：

- 不支持 Yandex Disk，因为使用 WebDAV 时速度会被人为限制。
- pCloud 的 WebDAV 实现被证明不稳定，不推荐用于备份。
