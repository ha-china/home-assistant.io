---
title: "更新 Home Assistant、应用和设备"
description: "如何查找并安装 Home Assistant、应用、集成和设备的更新，如何一次更新多个、跳过某个更新，以及如何让应用自动更新。"
related:
  - docs: /common-tasks/os/#updating-home-assistant
    title: 更新 Home Assistant Operating System
  - docs: /common-tasks/container/#update
    title: 更新 Home Assistant Container
  - docs: /common-tasks/general/backups/#app-update-backups
    title: 应用更新备份
  - docs: /integrations/update/
    title: Update 集成
---

Home Assistant 将你的集成和设备的可用更新集中显示在一处。在 {% term "Home Assistant Operating System" %} 上，这包括 Home Assistant 本身以及你的应用的更新。由你决定何时安装。你可以一次安装一个更新，也可以一次安装某个集成或你的应用的所有更新。

你需要管理员账户才能安装或跳过更新。

## 查找可用更新

Home Assistant 会定期检查更新，并将其显示在 **设置** 页面和 **更新** 页面上。

1. 前往 {% my updates title="**设置** > **系统** > **更新**" %}。
   - 更新按卡片分组：
     - **Home Assistant**：Home Assistant 本身的更新。仅在 {% term "Home Assistant Operating System" %} 上可用。
     - 每个有可用更新的集成各有一张卡片，例如，**ESPHome** 对应你的 ESPHome 设备的固件。
     - **应用**：你的应用的更新。仅在 {% term "Home Assistant Operating System" %} 上可用。
2. 要立即检查更新，请在右上角选择 **检查更新** {% icon "mdi:refresh" %}。

## 更新 Home Assistant 本身

在更新 Home Assistant 本身之前，请先准备一个备份，并查看发行说明中影响你配置的变更。具体步骤取决于你的安装类型：

- {% term "Home Assistant Operating System" %}：请参阅[更新 Home Assistant Core](/home-assistant/common-tasks/os/#updating-home-assistant-core) 和[更新 Home Assistant Operating System](/home-assistant/common-tasks/os/#updating-the-home-assistant-operating-system)。
- {% term "Home Assistant Container" %}：你需要更新容器。Home Assistant 本身不会显示在 **更新** 页面上。请参阅[更新 Home Assistant Container](/home-assistant/common-tasks/container/#update)。

## 更新应用、集成或设备

你可以在 **更新** 页面上安装应用、集成和设备的更新。要更新 Home Assistant 本身，请参阅[更新 Home Assistant 本身](#updating-home-assistant-itself)。

1. 前往 {% my updates title="**设置** > **系统** > **更新**" %} 并选择该更新。
   - 对话框会显示已安装的版本、新版本以及发行说明（如果该更新有提供）。
   - 某些更新会在发行说明上方显示一条消息，可能是信息、警告或错误。更新前请先阅读。例如，电池供电的设备可能需要数小时才能完成更新，或者可能需要先唤醒设备，或者在设备更新期间不应中断它。
2. 对于应用，选择是否保留当前版本的备份。打开或关闭 **保留上一版本的备份**。
   - 详情请参阅[应用更新备份](/home-assistant/common-tasks/general/backups/#app-update-backups)。
3. 选择 **更新**。

## 安装一张卡片上的所有更新

如果某个集成或你的应用有多个更新，你可以一次安装全部更新。

1. 前往 {% my updates title="**设置** > **系统** > **更新**" %}。
2. 在卡片上选择 **全部更新**。
   - Home Assistant 会安装该卡片上的所有更新。它不会先创建备份，即使是应用也不会。
   - **Home Assistant** 卡片没有此按钮。这些更新需要逐个安装。

## 跳过某个更新

如果你不想安装某个更新，可以跳过它。此后 Home Assistant 会隐藏该更新，直到出现更新的版本。

### 从 UI 跳过更新

1. 前往 {% my updates title="**设置** > **系统** > **更新**" %} 并选择该更新。
2. 选择 **跳过**。
   - 如果该应用会自动更新，则无法跳过该更新。要跳过它，请先关闭该应用的 **自动更新**。

### 查看已跳过的更新

1. 前往 {% my updates title="**设置** > **系统** > **更新**" %}。
2. 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **显示已跳过的更新**。
   - 结果：已跳过的更新会显示在单独的卡片上。
3. 要安装已跳过的更新，请选择它，然后选择 **清除跳过**。
   - 该更新会重新显示在其卡片上。要安装它，请参阅[更新应用、集成或设备](#updating-an-app-integration-or-device)。

### 通过自动化或脚本跳过更新

使用 [**跳过更新**](/home-assistant/actions/update.skip/) 和 [**清除跳过的更新**](/home-assistant/actions/update.clear_skipped/) 动作。

## 自动更新应用

在 {% term "Home Assistant Operating System" %} 上，应用可以自动更新。Home Assistant 本身和操作系统只会在你安装更新时才更新。

1. 前往 {% my supervisor title="**设置** > **应用**" %} 并选择该应用。
2. 在 **信息** 标签页上，打开 **自动更新**。
   - Home Assistant 会在新版本发布后至少等待一天才更新该应用。
   - 它会在每次更新前创建一个[应用更新备份](/home-assistant/common-tasks/general/backups/#app-update-backups)。
   - 如果应用的开发者将某个版本标记为破坏性变更（breaking change），该应用不会自动更新到该版本。你需要自行安装该更新。

## 无法从 Home Assistant 安装的更新

某些集成会通知你有可用更新，但你无法从 Home Assistant 中安装它。这些更新会显示在 **更新** 页面的单独卡片上。要安装此类更新，请使用该设备制造商的应用或网站。
