## 刷写 ODROID-M1S

通过开发板正面的 USB-OTG 接口将设备直接连接到电脑，即可将 Home Assistant 刷写到 ODROID-M1S 上。
与其他 ODROID 开发板不同，M1S 没有用于安装可选 <abbr title="embedded MultiMediaCard">eMMC</abbr> 模块的插槽。它也没有用于存放专用引导加载程序的独立闪存芯片。
相反，M1S 直接在板上焊接了一个内置的 64GB <abbr title="embedded MultiMediaCard">eMMC</abbr>，默认情况下其中存放着引导加载程序。本指南将向您介绍如何将 {% term "Home Assistant Operating System" %} 安装到内置的 <abbr title="embedded MultiMediaCard">eMMC</abbr> 上。

<ins>**警告：</ins> 安装 Home Assistant OS 会将 <abbr title="embedded MultiMediaCard">eMMC</abbr> 上的固件和 <abbr title="secondary program loader">SPL</abbr> 替换为 Home Assistant OS 提供的主线版本。因此，将无法再使用带有 EMMC2UMS 镜像的 SD 卡，因为主线 <abbr title="secondary program loader">SPL</abbr> 目前（2024 年 2 月）与 EMMC2UMS 镜像中的 U-Boot 不兼容。这对正常使用没有任何影响，只是如果您想恢复到 Hardkernel 提供的操作系统，过程会更加复杂（参见 [HK Recovery](#hk-recovery)）。**

### 您需要准备什么

要使用 <abbr title="USB-On-The-Go">USB-OTG</abbr> 刷写您的 <abbr title="embedded MultiMediaCard">eMMC</abbr>，您需要准备以下物品：

- 一张小容量 SD 卡
- 另一台电脑
- USB 2.0 转 micro-USB 数据线
- 特殊的 Hardkernel eMMC 转 USB 大容量存储镜像

### 启动进入大容量存储模式

（这些步骤与官方 [Hardkernel wiki](https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide?redirect=1#install_over_usb_from_pc) 页面上的步骤完全相同。）

1. 下载 [ODROID-M1S_EMMC2UMS.img](https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img)。
2. 使用 [balena Etcher](https://www.balena.io/etcher/) 或其他工具将 UMS 工具刷写到 SD 卡上。
   - 使用**从文件刷写**。**从 URL 刷写**并非在所有系统上都能使用。
      （balena Etcher 会提示刷写过程中出了点问题。您可以忽略此消息）
3. 将该 SD 卡插入您的 ODROID-M1S 并启动。

### 刷写 Home Assistant M1S

1. 下载适用于 [ODROID-M1S](https://github.com/home-assistant/operating-system/releases/download/{{site.data.version_data.hassos['odroid-m1s']}}/haos_odroid-m1s-{{site.data.version_data.hassos['odroid-m1s']}}.img.xz) 的最新稳定版 Home Assistant OS。
2. 除了要刷写的 HAOS 镜像不同（M1S 版本而非 N2+ 版本）之外，您可以按照[此处](/home-assistant/installation/odroid/#flashing-home-assistant)的 N2+ 分步刷写指南进行操作。


#### _HK Recovery_

如果您想将 M1S 恢复到 Hardkernel 的初始状态，就必须恢复 HK 的引导加载程序。
要将 eMMC 重新刷写为您选择的操作系统，一种可靠的方法是使用 Home Assistant OS 刷写 EMMC2UMS 镜像，该镜像会将 ODROID-M1S 变成 USB 大容量存储设备。刷写 EMMC2UMS 镜像后，您就可以再次刷写任何操作系统。您需要一根 micro USB 数据线将 ODROID-M1S 连接到电脑。

注意：这些命令会导致您当前的 Home Assistant OS 安装无法启动！

使用本地终端（HDMI/键盘）访问系统控制台。在 Home Assistant CLI（命令行）中，输入 `login` 进入 root shell，然后使用 `curl` 下载镜像，并使用 `dd` 将其写入 eMMC 块设备：

```sh
curl -L -A "Mozilla/5.0" https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img | sudo dd of=/dev/mmcblk0 bs=4M status=progress conv=fsync
```

这样，在取出 SD 卡后，设备将在下次启动时进入 UMS 模式。按照[从电脑通过 USB 安装](https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide#install_over_usb_from_pc)的说明安装其他操作系统。
