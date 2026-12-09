---
title: "Linux"
description: "在您的 Linux 计算机上、虚拟机中或以容器方式运行 Home Assistant。"
installation_type: linux
---
{% comment %}
The tabs for each hypervisor come from source/_includes/installation/vm/, and the Container section from source/_includes/installation/container.md.
{% endcomment %}

本页面介绍了在运行 Linux 的计算机上运行 Home Assistant 的两种方式：

- [虚拟机中的 Home Assistant Operating System](#install-home-assistant-operating-system)：您的计算机继续运行 Linux，而 {% term "Home Assistant Operating System" %} 在其旁边的虚拟机中运行。
- [Home Assistant Container](#install-home-assistant-container)：使用 {% term "Home Assistant Container" %}，Home Assistant 在您 Linux 系统上的容器中运行。例如，您可以使用 Docker。Container 安装类型不支持 {% term apps %}（应用）。

如果您想将这台计算机专用于 Home Assistant，请改为直接在其上安装 Home Assistant Operating System。具体步骤请参阅 [Generic x86-64](/home-assistant/installation/generic-x86-64/)。

## 安装 Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

前提条件：

- 在您的 Linux 计算机上安装一个虚拟机管理程序（hypervisor）。例如 VirtualBox 或 KVM。

### 下载合适的镜像

- [VirtualBox][vdi] (.vdi)
- [KVM][qcow2] (.qcow2)

下载镜像后，如有必要请将其解压。例如，如果它是 ZIP 文件，请将其解压。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照您所使用的虚拟机管理程序的说明操作：

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}
{% include installation/vm/kvm_virt_manager.md %}
{% include installation/vm/kvm_virt_install.md %}

{% endtabbed_block %}

### 启动您的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟时间。
2. 在您计算机的浏览器中，访问 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

{% note %}
如果您的网络配置较为严格，您可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为您虚拟机的 IP 地址）来访问 Home Assistant。
{% endnote %}

在 Home Assistant Operating System 安装完成并可访问后，您可以继续进行入门引导（onboarding）。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz

{% include installation/container.md %}

## 故障排除

{% details "Home Assistant doesn't open on other devices" %}

### 症状：Home Assistant 无法在其他设备上打开

您使用的是 {% term "Home Assistant Container" %}。Home Assistant 可以在 Linux 计算机本身上打开，但无法在网络中其他设备的浏览器中打开。

#### 描述

许多 Linux 发行版会通过防火墙阻止传入连接。这样其他设备就无法通过 8123 端口访问 Home Assistant。

#### 解决方法

在您 Linux 计算机的防火墙中，允许 8123 端口上的传入 TCP 连接。具体操作方法取决于您的 Linux 发行版和防火墙。例如，在 Ubuntu 或 Debian 上使用 UFW 时，请输入以下命令：

```bash
sudo ufw allow 8123/tcp
```

{% enddetails %}
