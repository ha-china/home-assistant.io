---
description: 在 Home Assistant 中集成 Synology DSM 传感器的说明。
ha_release: 0.32
ha_domain: synology_dsm
---

**Synology DSM** {% term integration %} 集成提供来自 [Synology NAS](https://www.synology.com)（_DSM 5.x 及更高版本_）的各种统计数据访问，以及来自 [Surveillance Station](https://www.synology.com/surveillance) 的摄像头，并允许您将 [File Station](https://www.synology.com/en-us/dsm/feature/file_sharing) 用作 {% term backup %} 备份位置。

{% include integrations/config_flow.md %}

{% warning %}
此传感器会在您的 Synology NAS 处于休眠模式时将其唤醒。

默认轮询间隔为 15 分钟。如有需要，您也可以[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

来自 [Surveillance Station](https://www.synology.com/en-us/surveillance) 的摄像头或家庭模式开关将每 30 秒获取一次。如果您不希望 NAS 被如此频繁地获取，请禁用这些实体。
{% endwarning %}

{% important %}
当 SSDP 在同一子网上拥有两个或更多不同 IP 地址网卡的 NAS 上启用时，会发生采用循环。NAS 将被多次检测到并带有不同的 IP 地址，集成会采用“新”检测到的 IP，从而导致重新加载。要解决此问题，可以<a href="https://kb.synology.com/en-id/DSM/help/DSM/AdminCenter/file_service_advanced_introduction?version=7" target="_blank">在 NAS 上停用 SSDP</a>，或使用网卡绑定，使只有一个 IP 地址存在。
{% endimportant %}

## 单独的用户配置

{% note %}
您必须授予该用户管理员权限，因为由于 Synology DSM API 的结构，此集成的基本功能需要这些权限。
{% endnote %}

在创建用户时，可以拒绝其访问所有位置和应用程序。这样，该用户将无法登录 Web 界面或查看 Synology NAS 上的任何文件。它仍然可以通过 API 读取利用率和存储信息。

如果您想添加来自 [Surveillance Station](https://www.synology.com/surveillance) 的摄像头，该用户需要 [Surveillance Station](https://www.synology.com/surveillance) 的应用程序权限。

如果您想使用来自 [File Station](https://www.synology.com/en-us/dsm/feature/file_sharing) 的共享文件夹作为 {% term backup %} 备份位置，该用户需要 [File Station](https://www.synology.com/en-us/dsm/feature/file_sharing) 的应用程序权限，以及对特定[共享文件夹](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_share_desc)的读/写权限。

### 两步验证或双因素认证

如果您在 **Control Panel > Security > Account > 2-Factor Authentication** 下勾选了“Enforce 2-step verification for the following users”选项，则需要先为刚创建的用户配置两步验证/一次性密码（OTP），然后该用户的凭据才能在 Home Assistant 中使用。

请确保先退出您的“普通”用户账户，然后使用专门为 Home Assistant 创建的单独用户登录。DSM 将引导您完成为该用户设置一次性密码的过程，之后您就可以在 Home Assistant 的前端配置界面中使用它。

{% note %}
如果您拒绝了该用户访问所有位置和应用程序，那么在使用此单独用户登录时收到一条提示您无权访问 DSM 的消息是正常的。如上所述，您不需要访问 DSM，Home Assistant 仍然能够从您的 NAS 读取统计数据。
{% endnote %}

## 备份位置

NAS 也可以用作 {% term backup %} 备份位置，而无需将 NAS 作为网络驱动器添加到 Home Assistant（_这需要 DSM 6.0 及更高版本_）。为此，您需要为该用户设置正确的权限（_参见上文[单独的用户配置](#separate-user-configuration)_），之后，您就可以在集成选项中选择共享文件夹并定义一个相对路径作为备份位置（{% my integrations title="**Settings** > **Devices & services**" %} > **Synology DSM** > _选择实例_ > **Configure**）

配置备份位置后，如果您希望自动备份存储在 NAS 上，请[将其启用为自动备份的位置](/home-assistant/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups)。

{% important %}

不要手动删除或重命名 NAS 上备份路径中的文件。这可能导致备份无法再被读取或恢复。

{% endimportant %}

### 示例

假设有一个名为 `HA Backup` 的共享文件夹，其中包含两个目录：`production_instance` 和 `test_instance`。

#### 使用已存在的路径

1. 选择 `HA Backup` 作为共享文件夹。
2. 将 `production_instance` 定义为备份路径（_不带末尾斜杠_）。
    - **结果**：现有的 `production_instance` 将被用作备份位置。

#### 使用不存在的路径

1. 选择 `HA Backup` 作为共享文件夹。
2. 将 `cottage_instance` 定义为备份路径（_不带末尾斜杠_）。
    - **结果**：在第一次备份期间，将在共享文件夹 `HA Backup` 中创建一个新目录 `cottage_instance`。

{% important %}

备份路径中的子目录需要用常规斜杠 `/` 分隔。例如：`home-assistant/prod_instance`。

{% endimportant %}

## 传感器

### CPU 利用率传感器

报告 NAS 当前和综合 CPU 利用率的实体。有一些传感器报告按用户、系统和其他分类的当前 CPU 负载。默认情况下仅启用用户传感器。

还有综合 CPU 负载传感器。这些传感器报告整个 NAS 的总 CPU 负载。可用作当前、1 分钟、5 分钟和 15 分钟负载传感器。默认情况下，1 分钟负载传感器被禁用。

### 内存利用率传感器

报告 NAS 当前和综合内存及交换分区利用率的实体。这些传感器包括已安装的总量、当前空闲量以及内存使用百分比。

### 网络传感器

报告 NAS 当前网络传输速率的实体。上传和下载传感器均可用。

### 常规传感器

报告 NAS 内部温度和运行时间的实体。运行时间传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 磁盘传感器

报告 NAS 内每个驱动器的内部温度、状态（如 Synology DSM 中所示）和 SMART 状态的实体。SMART 状态传感器默认禁用。

### 存储空间传感器

报告 NAS 内每个存储空间的状态、总大小（TB）、已用大小（TB）、存储空间使用百分比、平均磁盘温度和最高磁盘温度的实体。默认情况下，总大小和最高磁盘温度传感器被禁用。

## 二进制传感器

### 常规传感器

报告 NAS 安全状态的实体。

{% note %}
安全状态对应于 DSM Security Advisor 的分析结果。例如，`Update` 属性的 `outOfDate` 状态不仅反映已安装 DSM 版本的更新状态，还反映已安装 DSM 套件的状态。
{% endnote %}

### 磁盘传感器

与[普通磁盘传感器](#disk-sensors)类似，有一些二进制传感器报告每个驱动器的状态。这些传感器报告驱动器是否超过了检测到的坏扇区的最大阈值，以及驱动器的剩余寿命是否低于阈值。

## 开关

有一个开关可用于启用/禁用 [Surveillance Station](https://www.synology.com/surveillance) 的家庭模式。

## 摄像头

对于在 [Surveillance Station](https://www.synology.com/surveillance) 中添加的每个摄像头，都会在 Home Assistant 中创建一个摄像头。

## 按钮

### 重启

重启 NAS。

### 关机

关闭 NAS。

要通过自动化或脚本重启或关闭 NAS，请使用[**按下按钮**](/home-assistant/actions/button.press/)动作来定位按钮实体。

## 选择器

### 风扇速度模式

- **风扇速度模式**
  - **描述**：系统风扇速度的模式（如果您的 NAS 支持此功能）。
  - **选项**：低功耗模式（_仅部分设备支持_）、静音模式、凉爽模式、全速模式。

## 更新

### DSM 更新

显示已安装的 DSM 版本以及适用于您的 NAS 的最新可用版本的实体，并带有指向发行说明的链接。

### 套件更新

为 NAS 上安装的每个套件创建一个实体，并以该套件命名，例如 **Audio Station update**。它显示已安装的版本以及套件中心中可用的最新版本。在可用的情况下，它包括发行说明以及指向 Synology 网站上完整发行说明的链接。套件中心未列出的套件不包含在内。对于您稍后安装的套件，会自动添加实体，而您卸载的套件的实体会变为不可用。

如果 NAS 无法加载套件中心目录（例如没有互联网访问），或者该套件不在其中（例如来自其他来源的套件），则最新版本为未知。

{% note %}
更新实体是只读的。不支持从 Home Assistant 安装更新，因此它们不会出现在 **Settings** > **Updates** 下。您仍然可以在设备页面上看到它们，并在自动化中使用它们。
{% endnote %}

## 媒体来源

为您的 [Synology Photos](https://www.synology.com/en-global/dsm/feature/photos) 提供了一个媒体来源。

媒体来源 URI 的形式为 `media-source://synology_dsm/<unique_id>/<album_id>/<image>`。

此媒体浏览器支持多个 Synology Photos 实例。`<unique_id>` 是 NAS 的 Home Assistant ID（_通常是 NAS 的序列号_）。使用媒体浏览器时，将鼠标悬停在 NAS 名称上即可找到此 ID。它会显示简单名称后跟唯一 ID，例如：`192.168.0.100:5001 - 18C0PEN253705`。

要找到 `<album_id>`，您需要进入照片实例中的相册，该 ID 将显示在 URL 中，例如：`https://192.168.0.100:5001/#/album/19`，其中 19 就是相册 ID。`<album_id>` 为 0 时将包含所有图片。

出于性能原因，媒体浏览器中最多显示 1000 张图片。

## UPS 支持

此集成不直接支持连接到 NAS 的 UPS 系统，但可以通过 [Network UPS Tools (NUT)](/home-assistant/integrations/nut) 集成来实现。您需要在 NAS 设置中启用 UPS 支持，如 Synology 官方 [UPS](https://kb.synology.com/en-me/DSM/help/DSM/AdminCenter/system_hardware_ups) 文档中所述，然后通过 NUT 集成将 NAS 作为 UPS 服务器进行集成。以下是一个大致的分步指南：

1. 在 NAS 设置中的 **Control Panel** > **Hardware & Power** > **UPS** 下激活 **Enable UPS support**。
2. 激活 **Enable network UPS server**。
3. 选择 **Permitted Synology NAS Devices** 并添加您的 Home Assistant 实例的 IP 地址。
4. 设置 [Network UPS Tools (NUT)](/home-assistant/integrations/nut) 集成。
   - **Host**：您的 NAS 的 IP 地址或主机名。
   - **Port**：保持默认值（_3493_）。
   - **Username** 和 **Password**：保持为空，因为 NAS 不支持 NUT 服务器的凭据。

## 故障排除

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，一旦问题再次出现，就停止调试日志（_调试日志文件将自动开始下载_）。此外，_如果仍然可能_，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。

### “Transmission failed”错误

NAS 上可能会出现意外情况，导致“Transmission failed”错误。在大多数情况下，可以通过重启 NAS 来解决此错误。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您不再使用单独创建的用户（_参见上文[单独的用户配置](#separate-user-configuration)_），请在 NAS 上的 **Control Panel** > **User & Group** > **User** 下将其删除。如果您想保留该用户主目录中的任何数据（_例如 Home Assistant 备份_），请不要忘记先进行备份。
