---
title: "安装和管理应用"
description: "如何从应用商店安装应用、选择应用是否开机自启、崩溃后自动重启、自动更新或以保护模式运行、更改其网络端口、查看其资源占用，以及卸载应用。"
---

应用（Apps，以前称为加载项（add-on））是与 Home Assistant 在同一系统上一起运行的应用程序，例如文件编辑器。您可以从应用商店安装应用。对于您安装的每个应用，您可以选择它的启动方式、崩溃后是否重启，以及使用哪些网络端口。您还可以查看应用占用的系统资源，并卸载不再需要的应用。

应用仅在 {% term "Home Assistant Operating System" %} 上可用。

## 应用商店

应用商店列出了您可以安装的应用。要打开它，请前往 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %}。

应用商店按存储库对应用进行分组。存储库是某人发布的应用集合。应用商店默认包含以下存储库：

- **Official apps** 包含 Home Assistant 发布的应用。要浏览它们，请参阅[官方应用存储库](https://github.com/home-assistant/apps)。
- **Home Assistant Community Apps** 包含社区维护的应用。要浏览它们，请参阅 [Home Assistant Community Apps 存储库](https://github.com/hassio-addons/repository)。
- **ESPHome** 包含 ESPHome 项目的应用，例如 ESPHome Device Builder。要浏览它们，请参阅 [ESPHome 应用存储库](https://github.com/esphome/home-assistant-addon)。
- **Music Assistant** 包含 Music Assistant 项目的应用。要浏览它们，请参阅 [Music Assistant 应用存储库](https://github.com/music-assistant/home-assistant-addon)。
- **Local apps** 包含存储在您自己系统上的应用，例如您自己开发的应用。

您还可以添加来自社区的应用存储库。具体步骤请参阅[添加应用存储库](#adding-an-app-repository)。

要检查应用的新版本，请在应用商店中选择 **Menu** {% icon "mdi:dots-vertical" %} > **Check for updates**。

## 添加应用存储库

任何人都可以在自己的应用存储库中发布应用。要从此类存储库安装应用，请先将其添加到应用商店。

Home Assistant 无法保证来自其他存储库的应用的质量或安全性。应用可以访问您的系统和数据。请只添加您信任的作者提供的存储库。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 存储库的网址，例如 `https://github.com/home-assistant/apps-example`。
  - 存储库的作者通常会在其文档中列出该网址。在 GitHub 上，它就是存储库页面的网址。

### 添加应用存储库的步骤

1. 前往 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %}。
2. 选择 **Menu** {% icon "mdi:dots-vertical" %} > **Repositories**。
   - 结果：**Repositories** 页面会列出您的应用存储库。
3. 选择 **Add**。
4. 在 **Add repository** 对话框中，在 **URL** 下输入存储库的网址，然后选择 **Add**。
   - 结果：该存储库被添加到列表中。其应用会显示在应用商店中。
   - 如果存储库没有显示，请参阅[已添加的存储库没有显示](#an-added-repository-doesnt-show-up)。

## 移除应用存储库

如果您不再需要已添加存储库中的应用，可以移除该存储库。只有当该存储库中的应用均未安装时，才能移除它。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 该存储库中的应用均未安装。要卸载应用，请参阅[卸载应用](#uninstalling-an-app)。

### 移除应用存储库的步骤

1. 前往 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %}。
2. 选择 **Menu** {% icon "mdi:dots-vertical" %} > **Repositories**。
3. 在存储库旁边，选择 **Remove** {% icon "mdi:delete" %}。
   - 如果按钮呈灰色，说明该存储库中的应用仍在安装中。按钮会显示 **In use by installed apps**。
4. 选择 **Remove** 进行确认。

## 安装应用

您可以从应用商店安装应用。关于应用商店包含的存储库，请参阅[应用商店](#the-app-store)。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。

### 安装应用的步骤

1. 前往 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %}。
   - 结果：**App store** 打开。
2. 选择您要安装的应用。
   - 要查找应用，请使用搜索框。
   - 应用页面在 **Documentation** 选项卡中显示该应用的文档。
3. 在 **Info** 选项卡上，选择 **Install**。
4. 如果应用在启动前需要设置，请先进行设置。**Documentation** 选项卡会告诉您需要哪些设置。在 **Configuration** 选项卡中输入这些设置，然后选择 **Save**。
5. 在 **Info** 选项卡上，选择 **Start**。
   - 要选择应用是否随系统启动、崩溃后是否重启或是否自动更新，请参阅[应用选项](#app-options)。

## 应用选项

每个应用在其 **Info** 选项卡上都有以下选项。某些选项仅对部分应用显示。

- **Start on boot**：在系统启动时启动应用，例如重启后。重启 Home Assistant 不会启动该应用。
- **Watchdog**：在应用停止或崩溃后重启它。如果您自己停止了应用，看门狗不会重启它。仅运行一次的应用不显示此选项。
  - 某些应用还会报告它们是否仍在正常工作。看门狗每 2 分钟检查一次。如果应用连续两次没有响应，看门狗会重启它。
  - 如果重启失败，看门狗会重试，最多 5 次。
- **Auto update**：当有新版本可用时自动更新应用。详情请参阅[自动更新应用](/home-assistant/common-tasks/general/updating/#updating-apps-automatically)。
- **Show in sidebar**：在侧边栏中显示该应用的快捷方式。仅对拥有自己网页界面的应用显示。
- **Protection mode**：防止应用获得对系统的完全访问权限。仅对可以请求更多权限（例如对硬件的完全访问权限）的应用显示。保护模式默认开启。

某些应用由系统管理。在它们的 **Info** 选项卡上，一个 **System managed** 框会说明其设置是自动配置的，您的更改可能会被覆盖。它们的选项是锁定的。如果仍要更改这些选项，请在该框中选择 **Take control**。Home Assistant 不会保存此选择。重新加载页面后，这些选项将再次锁定。

## 更改应用的选项

您可以随时打开或关闭应用的选项。关于每个选项的作用，请参阅[应用选项](#app-options)。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 如果应用显示 **System managed**，请先选择 **Take control**。详情请参阅[应用选项](#app-options)。

### 更改应用选项的步骤

1. 前往 {% my supervisor title="**Settings** > **Apps**" %}，然后选择该应用。
2. 在 **Info** 选项卡的 **Controls** 下，打开或关闭相应选项。
   - 更改会立即保存。

## 关闭保护模式

保护模式可防止应用获得对系统的完全访问权限。某些应用需要完全访问权限才能工作。

没有保护模式的应用对整个系统拥有完全访问权限。如果该应用被入侵，您的整个系统都将面临风险。请只对您信任的应用关闭保护模式，并且仅在应用需要时才这样做。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 应用显示 **Protection mode** 选项。
- 如果应用显示 **System managed**，请先选择 **Take control**。详情请参阅[应用选项](#app-options)。

### 关闭保护模式的步骤

1. 前往 {% my supervisor title="**Settings** > **Apps**" %}，然后选择该应用。
2. 在 **Info** 选项卡的 **Controls** 下，关闭 **Protection mode**。
   - 结果：应用页面显示 **Protection mode disabled!**。
   - 要重新开启保护模式，请选择 **Enable**，然后重启该应用。
3. 如果应用正在运行，请在 **Controls** 下选择 **Restart**。
   - 此更改仅在应用重新启动后才会生效。

## 更改应用的网络端口

某些应用会使用网络端口，以便网络上的其他设备可以访问它们。您可以更改系统为该应用使用的端口，例如当其他程序已占用该端口时。您也可以关闭不需要的端口。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 应用在其 **Configuration** 选项卡上有 **Network** 部分。

### 更改应用网络端口的步骤

1. 前往 {% my supervisor title="**Settings** > **Apps**" %}，然后选择该应用。
2. 选择 **Configuration** 选项卡。
3. 在 **Network** 下，更改端口号。
   - 每个字段显示应用内部的端口，例如 `1883/tcp`，以及其用途的说明。
   - 要关闭某个端口，请清空其字段。要显示已关闭的端口，请选择 **Show disabled ports**。
   - 要恢复为应用默认使用的端口，请选择 **Reset to defaults**。
4. 选择 **Save**。
   - 如果应用正在运行，Home Assistant 会询问是否重启它。新端口将在重启后使用。

## 查看应用占用的资源

每个应用都会占用系统资源：磁盘空间、内存和处理器时间。在应用运行时，您可以查看它占用了多少内存和处理器时间。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 应用正在运行。

### 查看应用资源占用的步骤

1. 前往 {% my supervisor title="**Settings** > **Apps**" %}，然后选择该应用。
2. 在 **Info** 选项卡上，查看 **CPU usage** 和 **RAM usage**。

## 卸载应用

卸载应用时，该应用及其私有数据文件夹中的所有内容都会被删除。这包括数据库、凭据以及应用存储在该处的其他数据。某些应用还有一个配置文件夹。您可以在 `app_configs` 文件夹中找到它，可以使用具有文件访问功能的应用打开它。详情请参阅[配置文件访问权限](/home-assistant/common-tasks/os/#configuring-access-to-files)。您可以选择保留或删除此文件夹。

要保留应用的数据，请在卸载之前创建一个包含该应用的备份。具体步骤请参阅[创建手动备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 如果应用显示 **System managed**，请先选择 **Take control**。详情请参阅[应用选项](#app-options)。

### 卸载应用的步骤

1. 前往 {% my supervisor title="**Settings** > **Apps**" %}，然后选择该应用。
2. 在 **Info** 选项卡上，在 **Controls** 旁边，选择 **Menu** {% icon "mdi:dots-vertical" %} > **Uninstall**。
3. 在 **Uninstall app** 对话框中，选择是否删除该应用的配置文件夹。
   - 要同时删除它，请打开 **Also delete the app's configuration folder (if used)**。
   - 要保留它，请保持该选项关闭。这是默认设置。
4. 选择 **Uninstall**。

## 故障排除

### 已添加的存储库没有显示

您添加了一个应用存储库，但它的应用没有显示在应用商店中。

1. 刷新浏览器。
2. 确保该存储库中包含应用。
   - 如果它包含的是集成、仪表盘卡片或主题，请改为将其添加到 Marketplace。具体步骤请参阅[自定义存储库](/home-assistant/integrations/marketplace/#custom-repositories)。
3. 如果应用仍未显示，该存储库可能包含无效的配置数据。要查明原因，请查看 **Supervisor** 日志。
   - 前往 {% my logs title="**Settings** > **System** > **Logs**" %}。在右上角，选择显示 **Home Assistant Core** 的按钮，然后选择 **Supervisor**。
4. 向存储库的作者报告该问题。
