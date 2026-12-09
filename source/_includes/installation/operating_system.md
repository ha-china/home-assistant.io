## 安装 Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

{% if site.installation.types[page.installation_type].board %}

如果您想轻松上手 Home Assistant，或者几乎没有 Linux 使用经验，请按照本指南操作。

{% if page.installation_type == 'odroid' %}

## 建议的硬件

开始安装 Home Assistant 之前，您需要准备一些东西。以下链接指向 Ameridroid。如果您不在美国，应该可以在您所在国家的网上商店找到这些物品。

首先，我们建议使用 ODROID-N2+（即驱动我们的 [Home Assistant Blue](/home-assistant/blue/) 的主板）或 ODROID-M1。

如果无法买到，我们也推荐 [ODROID-C4](https://ameridroid.com/products/odroid-c4)。

主板：

- ODROID-N2+，[2 GB 内存](https://ameridroid.com/products/odroid-n2-plus?variant=40371828719650) 或 [4 GB 内存](https://ameridroid.com/products/odroid-n2-plus?variant=40371828752418)
- [ODROID-C4](https://ameridroid.com/products/odroid-c4)
- [ODROID-M1](https://ameridroid.com/products/odroid-M1)
- ODROID-M1S，[4 GB 内存](https://ameridroid.com/products/odroid-m1s?variant=47425396474135) 或 [8 GB 内存](https://ameridroid.com/products/odroid-m1s?variant=47425396506903)

相关组件：

- [电源](https://ameridroid.com/products/12v-2a-power-supply-plug)
- [CR2032 纽扣电池](https://ameridroid.com/products/rtc-bios-battery)
- [eMMC 模块](https://ameridroid.com/products/emmc-module-n2-linux-red-dot)
- [外壳](https://ameridroid.com/products/odroid-n2-case)

*这些是联盟推广链接。通过本文中的链接进行的购买，我们会获得佣金。*

{% endif %}

{% if page.installation_type == 'generic-x86-64' %}

{% important %}

<b>前提条件</b>

本指南假设您有一台专用的 {{ site.installation.types[page.installation_type].board }} PC，专门用于运行 {% term "Home Assistant Operating System" %}。

- 这通常是基于 Intel 或 AMD 的系统。
- 系统必须支持 64 位，并且能够使用 UEFI 启动。
  - 最近 10 年内生产的大多数系统都支持 UEFI 启动模式。
- 启动介质必须支持 512 字节逻辑扇区（512n 或 512e）。
  - 大多数硬盘都支持这一点。然而，一些 NVMe SSD 和硬盘仅使用原生 4K 扇区（4Kn）。Home Assistant OS 无法从这些设备启动，因此请避免将它们用作启动介质。

<b>概述</b>

1. 首先，您需要将 {{ site.installation.types[page.installation_type].board }} PC 配置为使用 UEFI 启动模式。
2. 然后，将 {% term "Home Assistant Operating System" %} 磁盘镜像写入您的启动介质。

如果您只需要镜像，请[下载镜像][generic-x86-64]。

{% endimportant %}

## 在 x86-64 硬件上配置 BIOS

要启动 Home Assistant OS，BIOS 需要启用 UEFI 启动模式并禁用安全启动（Secure Boot）。以下截图来自第七代 Intel NUC 系统。您的系统上的 BIOS 菜单可能看起来不同，但这些选项应该仍然存在，并且名称类似。

1. 要进入 BIOS，请启动您的 x86-64 硬件，并反复按下 `F2` 键（在某些系统上可能是 `Del`、`F1` 或 `F10`）。
![使用 F2、Del、F1 或 F10 键进入 BIOS](/home-assistant/images/installation/intel-nuc-enter-bios.jpg)

2. 确保已启用 UEFI 启动模式。
![启用 UEFI 启动模式](/home-assistant/images/installation/intel-nuc-uefi-boot.jpg)

3. 禁用安全启动。
![禁用安全启动模式](/home-assistant/images/installation/intel-nuc-disable-secure-boot.jpg)

4. 保存更改并退出。

BIOS 配置现已完成。

## 将 HAOS 写入您的 x86-64 硬件

接下来，您需要将 Home Assistant Operating System 镜像写入*启动介质*，即您的 x86-64 硬件在运行 Home Assistant 时从中启动的介质。

{% note %}
HAOS 没有自动写入镜像的集成安装程序。您需要使用 Ubuntu 的 <b>Disks</b> 工具或 Balena Etcher 手动写入。
{% endnote %}

通常，x86-64 启动介质使用内部介质，例如 S-ATA 硬盘、S-ATA SSD、M.2 SSD 或不可移动的 eMMC。也可以使用外部介质，例如 USB SSD，但不推荐这样做。

要将 HAOS 镜像写入 x86-64 硬件上的启动介质，有两种不同的方法：

  **方法 1（推荐）**：从 USB 闪存盘启动 Ubuntu，并从那里安装 {% term "Home Assistant Operating System" %}。它也适用于带有内置硬盘的笔记本电脑和 PC。

  **方法 2**：使用此方法，您可以直接从常用计算机将 Home Assistant Operating 磁盘镜像写入启动介质。步骤稍微复杂一些。如果您有不可移动的内部介质（例如您使用的是笔记本电脑），或者没有所需的适配器（例如 USB 转 S-ATA 适配器），请改用方法 1。

### 方法 1：通过从 USB 闪存盘启动的 Ubuntu 安装 HAOS

#### 所需材料

- 计算机
- 您要安装 {% term "Home Assistant Operating System" %}（HAOS）的目标 x86-64 硬件
- USB 闪存盘（USB 优盘即可，容量应至少为 8&nbsp;GB）
- 互联网连接

#### 通过 USB 闪存盘上的 Ubuntu 安装 HAOS

1. **注意**：此过程会将 {% term "Home Assistant Operating System" %} 写入您的设备。
   - 这意味着您将丢失所有数据以及之前安装的操作系统。
   - 在执行此过程之前，请备份您的数据。
2. 在 USB 闪存盘上创建一个*实时操作系统*：
   - 按照 [Ubuntu Desktop 说明](https://documentation.ubuntu.com/desktop/en/latest/tutorial/try-ubuntu-desktop/)将 Ubuntu Desktop iso 文件写入 USB 设备。
3. 将 USB 闪存盘插入您要运行 Home Assistant 的系统。
   - 启动实时操作系统。
   - 您可能需要调整启动顺序，或使用 F10（取决于 BIOS，可能是不同的 F 键）选择 USB 闪存盘作为启动设备。
4. 出现提示时，请确保选择 **Try Ubuntu**。这将在 USB 闪存设备上运行 Ubuntu。
   - 然后系统会启动 Ubuntu。
   - 将您的系统连接到网络，并确保它可以访问互联网。
5. 在 Ubuntu 中，打开浏览器并打开当前的文档页面，以便您可以按照步骤操作。
   - 从那里，[下载镜像][generic-x86-64]。
6. 在 Ubuntu 中，在左下角选择 **Show Applications**。
7. 在应用程序中，搜索并打开 **Disks**，然后开始恢复 HAOS 镜像：
   1. 在 **Disks** 中，在左侧选择您要安装 HAOS 的内部磁盘设备。
   2. 在屏幕顶部，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Restore Disk Image...**。
      ![恢复磁盘镜像：选择三个点菜单](/home-assistant/images/installation/ubuntu_restore_disk_image.png)
   3. 选择您刚下载的镜像。
      ![恢复磁盘镜像：选择镜像](/home-assistant/images/installation/select_haos.png)
   4. 选择 **Start Restoring...**。
      ![恢复磁盘镜像：开始恢复](/home-assistant/images/installation/start_restoring.png)
   5. 选择 **Restore** 进行确认。
      ![恢复磁盘镜像：选择 Restore](/home-assistant/images/installation/restore.png)
      - 如果您收到 **Error unmounting filesystem** 错误消息，指出 **target is busy**：
      - 很可能您是在内部磁盘上运行 Ubuntu。相反，您需要在优盘上运行它。
        - 返回步骤 3，并在启动时确保选择 **Try Ubuntu**（而不是 **Install Ubuntu**）。
      - 另一个问题可能是实时 Ubuntu 正在使用现有 Linux 安装的 Swap 分区。
        - 如果您在要安装 HAOS 的驱动器上看到"Swap"列为一个分区，只需选择该 Swap 分区，然后按下停止按钮将其卸载，并再次尝试恢复操作。
   6. 在分区概览中，您现在应该看到恢复操作正在进行中。
      - Home Assistant Operating System 正在被安装到您的系统上。
        ![恢复磁盘镜像：正在恢复...](/home-assistant/images/installation/haos_restoring.png)
8. Home Assistant Operating System 安装完成后，关闭系统。
   - Ubuntu 关闭后，拔下 USB 闪存盘（Ubuntu 会在此情况发生时通知您）。
   - 您的 Home Assistant 服务器现已设置完毕，可以开始使用了。
   - 要使用它，请按照[启动您的通用 x86-64](/home-assistant/installation/generic-x86-64#start-up-your-generic-x86-64) 中的说明进行操作。

### 方法 2：直接从启动介质安装 HAOS

{% note %}
仅当方法 1 对您不起作用时才使用此方法。
{% endnote %}

#### 所需材料

- 计算机
- 您要安装 {% term "Home Assistant Operating System" %}（HAOS）的目标 x86-64 硬件
- 启动介质
- 互联网连接

#### 将镜像写入您的启动介质

{% else %}

### 将镜像写入您的启动介质

{% endif %}

1. **注意**：此过程会将 {% term "Home Assistant Operating System" %} 写入您的设备。
   - 这意味着您将丢失所有数据以及之前安装的操作系统。
   - 在继续下一步之前，请备份您的数据。
2. 将 Home Assistant 启动介质({{site.installation.types[page.installation_type].installation_media}})连接到您的计算机。
    {% if page.installation_type == 'odroid' %}
      如果您使用的是 ODROID-M1，请注意不支持从 NVMe 启动。如果您想从 eMMC 启动，请在安装镜像之前[更新固件](https://github.com/home-assistant/operating-system/blob/dev/Documentation/boards/hardkernel/odroid-m1.md)。

      如果您使用的是 [Home Assistant Blue](/home-assistant/blue) 或 ODROID-N2+，您可以[直接连接您的设备](/home-assistant/installation/odroid#flashing-an-odroid-n2)。

      如果您使用的是 ODROID-M1S，您需要按照此指南[将设备启动到 UMS 模式](/home-assistant/installation/odroid#flashing-an-odroid-m1s)。
    {% endif %}
3. 下载并启动 <a href="https://www.balena.io/etcher" target="_blank">Balena Etcher</a>。在 Windows 上，您可能需要以管理员权限运行它。
4. 将镜像下载到您的计算机。
   - 复制镜像的 URL。
   - 如果下方有多个链接，请确保为您的 {{site.installation.types[page.installation_type].board}} 版本选择正确的链接。
    {% if site.installation.types[page.installation_type].variants.size > 1 %}
    {% tabbed_block %}
    {% for variant in site.installation.types[page.installation_type].variants %}

    - title: {{ variant.name }}
      content: |

        ```text
        {{release_url}}/{{site.data.version_data.hassos[variant.key]}}/haos_{{ variant.key }}-{{site.data.version_data.hassos[variant.key]}}.img.xz
        ```

        {% if variant.key == "odroid-n2" %}
        [指南：使用 OTG-USB 刷写 ODROID-N2](/home-assistant/installation/odroid#flashing-an-odroid-n2)
        {% elsif variant.key == "odroid-m1s" %}
        [指南：使用 OTG-USB 刷写 ODROID-M1S](/home-assistant/installation/odroid#flashing-an-odroid-m1s)
        {% elsif variant.key == "rpi4" or variant.key == "rpi3" %}
          *（推荐 64 位）*
        {% endif %}

    {% endfor %}
    {% endtabbed_block %}
    {% else %}

    ```text
    {% assign board_key = site.installation.types[page.installation_type].variants[0].key %}
    {{release_url}}/{{site.data.version_data.hassos[board_key]}}/haos_{{ board_key }}-{{site.data.version_data.hassos[board_key]}}.img.xz
    ```

    {% endif %}

    *选择并复制 URL，或使用悬停时出现的"复制"按钮。*
5. 将 URL 粘贴到浏览器中以开始下载。
6. 解压您刚下载的文件。
7. 选择 **Flash from file**，然后选择您刚解压的镜像。
   - 不要使用 **Flash from URL**。它在某些系统上无法工作。
    ![Etcher 软件的截图，显示选择了从 URL 刷写。](/home-assistant/images/installation/etcher1_file.png)
8. **选择目标**。
    ![Etcher 软件的截图，显示选择目标按钮被高亮。](/home-assistant/images/installation/etcher3.png)
9. 选择您要用于安装的启动介质({{site.installation.types[page.installation_type].installation_media}})。
    ![Etcher 软件的截图，显示可用的目标。](/home-assistant/images/installation/etcher4.png)
10. 选择 **Flash!** 开始写入镜像。
    - 如果操作失败，请解压 .xz 文件并重试。
    ![Etcher 软件的截图，显示 Flash 按钮被高亮。](/home-assistant/images/installation/etcher5.png)
    - 当 Balena Etcher 完成镜像写入后，您会看到一条确认信息。
    ![Etcher 软件的截图，显示安装已完成。](/home-assistant/images/installation/etcher6.png)

### 启动您的 {{site.installation.types[page.installation_type].board}}

{% if page.installation_type == 'generic-x86-64' %}

- 如果您使用方法 1 进行安装，请确保已从系统中移除 USB 闪存盘。

- 如果您使用方法 2 进行安装，请将启动介质安装到您的 x86-64 硬件中。

1. 插入连接到网络和互联网的以太网电缆。
   - 注意：需要互联网，因为新安装的 Home Assistant OS 尚未包含所有 Home Assistant 组件。它会在首次启动时下载最新版本的 Home Assistant Core。
2. 给系统通电。如果您有屏幕连接到 {{site.installation.types[page.installation_type].board}} 系统，大约一分钟后，Home Assistant 欢迎横幅将出现在控制台中。

{% note %}

如果机器提示无法找到可启动介质，您可能需要在 BIOS 中指定 EFI 条目。
这可以通过使用实时操作系统（例如 Ubuntu）并运行以下命令来完成（将 `<drivename>` 替换为 Linux 分配的相应驱动器名称，在 NVMe SSD 上通常为 `sda` 或 `nvme0n1`）：

  ```text
  efibootmgr --create --disk /dev/<drivename> --part 1 --label "HAOS" \
     --loader '\EFI\BOOT\bootx64.efi'
  ```

efibootmgr 命令仅在您以 UEFI 模式启动实时操作系统时才能工作，因此请确保以这种模式从 USB 闪存盘启动。
根据您在提示符下的权限，您可能需要使用 sudo 运行 efibootmgr。

或者，BIOS 可能会为您提供添加启动选项的工具，在那里您可以指定 EFI 文件的路径：

  ```text
  \EFI\BOOT\bootx64.efi
  ```

{% endnote %}

{% else %}

1. 插入您刚创建的启动介质({{ site.installation.types[page.installation_type].installation_media }})。
2. 插入连接到网络和互联网的以太网电缆，并给系统通电。
   - 注意：需要互联网，因为新安装的 Home Assistant OS 尚未包含所有 Home Assistant 组件。它会在首次启动时下载最新版本的 Home Assistant Core。

{% endif %}

3. 在您的桌面系统的浏览器中，几分钟后您将能够通过 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a> 访问您的新 Home Assistant。

{% note %}
如果您运行的是较旧版本的 Windows，或者网络配置较为严格，您可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X` 访问 Home Assistant（将 X.X.X.X 替换为您的 {{site.installation.types[page.installation_type].board}} 的 IP 地址）。

如果 Home Assistant 无法在不带端口号的情况下打开，请尝试 <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>、<a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a> 或 `http://X.X.X.X:8123`.
如果端口 `80` 已被占用，例如您使用了反向代理，Home Assistant 会使用端口 `8123`。
{% endnote %}

{% endif %}

Home Assistant Operating System 已安装并可访问后，您可以继续进行入门设置。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

{% if page.installation_type == 'odroid' %}

{% include common-tasks/flashing_n2_otg.md %}
{% include common-tasks/flashing_m1s_otg.md %}

{% endif %}

[generic-x86-64]: {{release_url}}/{{site.data.version_data.hassos['generic-x86-64']}}/haos_generic-x86-64-{{site.data.version_data.hassos['generic-x86-64']}}.img.xz
