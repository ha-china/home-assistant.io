---
title: "其他系统"
description: "在 Proxmox 或 VMware ESXi 等虚拟机管理程序上运行 Home Assistant，或在 Synology 或 QNAP NAS 的容器中运行。"
installation_type: alternative
---
{% comment %}
The shared VM tab comes from source/_includes/installation/vm/.
The Container section comes from source/_includes/installation/container.md.
{% endcomment %}

本页介绍运行 Home Assistant 的其他方式：

- [在虚拟机中运行 Home Assistant Operating System](#install-home-assistant-operating-system)：在你已使用的虚拟机管理程序（hypervisor）上的虚拟机中运行 {% term "Home Assistant Operating System" %}。例如 Proxmox 或 VMware ESXi。
- [在 NAS 上运行 Home Assistant Container](#install-home-assistant-container)：使用 {% term "Home Assistant Container" %}，Home Assistant 在你的 Synology 或 QNAP NAS 上的容器中运行。Container 安装类型不支持 {% term apps %}。

如果你不熟悉虚拟机，请改用 [Home Assistant Green](/home-assistant/green/)。它已预装 Home Assistant。
你也可以将 Home Assistant Operating System 直接安装到 [Raspberry Pi](/home-assistant/installation/raspberrypi) 或 [ODROID](/home-assistant/installation/odroid) 上。

## 安装 Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

前提条件：

- 一个虚拟机管理程序。例如 Proxmox 或 VMware ESXi。
  - 如果你在自己的电脑上使用 VirtualBox 或 KVM，请按照 [Windows](/home-assistant/installation/windows/)、[macOS](/home-assistant/installation/macos/) 或 [Linux](/home-assistant/installation/linux/) 的步骤操作。

### 下载合适的镜像

- [Proxmox 及其他基于 KVM 的虚拟机管理程序][qcow2] (.qcow2)
- [VMware ESXi/vSphere][Virtual Appliance] (.ova)

下载镜像后，如有必要请先解压。例如，如果它是 ZIP 文件，请先解压。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，你可以稍后再提高这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照你所使用的虚拟机管理程序的说明操作：

{% tabbed_block %}

{% include installation/vm/unraid.md %}

- title: VMware ESXi/vSphere
  content: |
    Use the `E1000` or `E1000E` virtual network adapter. There are confirmed mDNS/Multicast discovery issues when using VMware’s `VMXnet3` virtual network adapter.

    If networking stops working and the virtual machine console repeatedly shows `e1000: Detected Tx Unit Hang`, the emulated `E1000` adapter has stalled. Restart the virtual machine to restore connectivity.

    If you change the network adapter type after installation, reset the network configuration afterwards. The hypervisor assigns the new adapter a different PCI slot, which changes the network interface name inside the virtual machine. The stored network profile no longer matches, and the machine starts up without network access.

    Resetting removes the saved settings of all network interfaces, not only the one that changed, such as static IP addresses. After the restart, set them up again. For the steps, refer to [Setting a static IP address](/home-assistant/docs/configuration/network/#setting-a-static-ip-address).

    To reset the network configuration, open the virtual machine console, enter `login` at the `ha >` prompt, and run:

    ```bash
    rm -r /mnt/overlay/etc/NetworkManager/system-connections
    reboot
    ```

    Home Assistant OS creates a new default DHCP profile for the new interface during boot. The MAC address stays the same, so an existing DHCP reservation keeps working.

{% endtabbed_block %}

### 启动你的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟。
2. 在你电脑的浏览器中，访问 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

{% note %}
如果你的网络配置较为严格，你可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为你虚拟机的 IP 地址）来访问 Home Assistant。
{% endnote %}

Home Assistant Operating System 已安装并可访问后，你可以继续进行入门引导（onboarding）。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz
[Virtual Appliance]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.ova

{% include installation/container.md %}

## 社区提供的指南

你可以在[社区论坛](https://community.home-assistant.io/tags/c/51/installation)上找到更多安装指南。

社区按原样提供这些指南。其中一些安装方法比本页介绍的方法功能更受限。由于平台限制，某些集成（integration）可能无法工作。
