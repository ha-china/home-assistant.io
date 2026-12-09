---
title: "清理存储空间"
description: "有关如何在 Home Assistant 中清理存储空间的更多信息。"
related:
  - docs: /integrations/recorder/#action-purge
    title: purge the contents of the database
  - docs: /common-tasks/os/#network-storage
    title: Add network storage
  - docs: /common-tasks/os/#using-external-data-disk
    title: Using an external data disk
  - URL: https://support.nabucasa.com/hc/articles/25549332241949
    title: Adding an SSD to Home Assistant Yellow
---

当您的存储空间达到上限时，本页面将为您提供帮助。

您可以采取以下几种措施来释放一些空间：

- [清理数据库](#cleaning-the-database)
- [减少备份占用的空间](#reducing-space-used-for-backups)
- [卸载未使用的应用](#uninstalling-unused-apps)
- [扩展存储空间](#expanding-storage)

## 查看可用磁盘空间

按照以下步骤检查可用的空闲磁盘空间。

1. 前往 {% my storage title="**Settings** > **System** > **Storage**" %}。
2. 在 **Disk metrics** 下，将鼠标悬停在状态栏上以查看详细信息。
   - {% icon "mdi:information-outline" %} 您添加的[网络存储](/home-assistant/common-tasks/os/#network-storage)和[本地磁盘](/home-assistant/common-tasks/os/#local-disk-storage)会列在 **Additional storage** 下。

   ![Screenshot of the "Move datadisk" feature](/home-assistant/images/screenshots/storage_view_free-diskspace.png)

**Disk metrics** 和 **Additional storage** 卡片仅在带有 Supervisor 的安装类型上显示，例如 {% term "Home Assistant Operating System" %}。在其他安装类型上，例如 {% term "Home Assistant Container" %}，**Storage** 页面仅显示 **Database** 卡片。要在那里检查空闲磁盘空间，请使用您操作系统的工具。

## 清理数据库

Home Assistant 数据库可能会变得非常大。按照以下步骤减小数据库的大小。

1. 要查看数据库中哪些内容占用了最多空间，请前往 {% my storage title="**Settings** > **System** > **Storage**" %}。
   - **Database** 卡片在所有安装类型上都可用。
   - 在 **Database** 卡片上，选择 **Calculate**。在大型数据库上这可能需要一些时间。
   - 该卡片会显示数据库及其表的大小，以及哪些实体（entity）和统计数据占用了最多空间。大小为估算值，在 MariaDB 和 MySQL 上尤其如此。
   - 要查找特定实体，请使用 **Search entities**。要更改某个实体的设置，请在列表中选择它。
   - 该卡片会显示这些数字的计算时间。要更新它们，请选择 **Recalculate**。
2. [清除数据库内容](/home-assistant/integrations/recorder/#service-purge)。
3. 要减缓数据库的增长速度，请对发送到数据库的内容进行[筛选](/home-assistant/integrations/recorder/#configure-filter)。
4. 使用 [`purge_keep_days` setting](/home-assistant/integrations/recorder/#purge_keep_days) 更改数据保留的时长。

## 减少备份占用的空间

### 删除过时的备份

创建新备份时不会包含之前的备份。但它们确实会占用空间。

1. 要删除旧备份，请按照[删除过时的备份](/home-assistant/common-tasks/general/backups/#deleting-obsolete-backups)中的步骤操作。
2. 理想情况下，备份一开始就不应该在系统上不断堆积。
   - 要定义自动备份在系统上保留的时长，请按照[设置自动备份流程](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)中的步骤操作。

### 将备份存储在 Home Assistant 之外

将备份存储在 Home Assistant 之外可以确保它们从一开始就不会占用 Home Assistant 的空间。这还能确保在您当前的安装出现问题时，可以[从备份恢复 Home Assistant](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。请按照[定义备份位置](/home-assistant/common-tasks/general/backups/#defining-backup-locations)中的步骤操作。

## 卸载未使用的应用

应用可能会占用大量空间，不仅是应用本身，还包括它们的数据。

1. 前往 {% my supervisor title="**Settings** > **Apps**" %}。
2. 查看您已安装的应用，找出不再使用的应用。
3. 要移除应用，请选择该应用并选择 **Uninstall**。

## 扩展存储空间

如果上述释放空间的步骤没有帮助，您需要扩展存储空间。

### 扩展存储空间：Home Assistant Operating System

当您运行 {% term "Home Assistant Operating System" %} 时，可以使用以下选项来扩展存储空间：

- 将当前的存储介质（例如 SD 卡）更换为更大的。使用备份在新 SD 卡上[从备份恢复 Home Assistant](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。
- [使用外部数据磁盘](/home-assistant/common-tasks/os/#using-external-data-disk)

### 在虚拟机（VM）上扩展存储空间

如果您以虚拟机（VM）方式运行 Home Assistant，请查阅您的虚拟机管理程序（hypervisor）关于如何为虚拟机扩展磁盘的文档。
Home Assistant 会自动扩展以使用新添加的空间。
