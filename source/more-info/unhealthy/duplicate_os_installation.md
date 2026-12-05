---
title: "重复的 Home Assistant OS 安装"
description: "如何解决同一系统上存在多个 Home Assistant OS 安装所导致的问题。"
---

## 问题

检测到多个 Home Assistant OS 安装，这可能导致系统无法启动，尤其是在更新之后。此问题通常发生在您将 Home Assistant OS 多次安装到连接在同一设备上的不同存储设备（如 SD 卡、USB 驱动器或内部存储）时。这种不一致可能导致：

- 即使更新后，系统仍启动到旧版本的 Home Assistant OS。
- 完全无法启动，导致系统无法开机。
- 其他形式的不可预测行为。

## 解决方案

请确保您的系统上只有一个 Home Assistant OS 安装。为此，请按照以下步骤操作：

1. 创建系统的[完整备份][backup]。
2. 将备份安全地存储到另一台设备上。
3. 关闭您的 Home Assistant 系统并断开所有存储设备。
4. 在您想使用的存储设备上[安装 Home Assistant OS][installation]，并擦除其他设备。
5. 在[入门设置][onboarding]过程中上传备份，以恢复您之前的配置。

按照这些步骤操作可确保 Home Assistant OS 仅安装在单个存储设备上。如果您正在使用[外部数据磁盘][data-disk]功能，请在首次连接此存储设备启动设备之前，也擦除此磁盘。

### 关于不可拆卸存储设备的说明

如果您使用的是 Home Assistant Yellow 或其他带有不可拆卸存储的设备，您可能需要在继续安装之前也擦除此存储。具体方法可能因您使用的设备而异。

对于 Home Assistant Yellow，最简单的方法是按照[重新安装 Home Assistant OS 的步骤][yellow-rpiboot]操作，但在通常选择 Home Assistant OS 镜像的步骤中，改为选择 **Erase**（擦除）选项。或者，在使用 `rpiboot` 工具初始化设备后，使用任何磁盘管理工具擦除 eMMC 存储。

[backup]: /common-tasks/general/backups/
[installation]: /installation/
[onboarding]: /getting-started/onboarding/
[data-disk]: /common-tasks/os/#using-external-data-disk
[yellow-rpiboot]: https://support.nabucasa.com/hc/articles/25485061432093
