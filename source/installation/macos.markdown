---
title: "macOS"
description: "在 Mac 上的虚拟机中运行 Home Assistant。"
installation_type: macos
---
{% comment %}
The VirtualBox tab comes from source/_includes/installation/vm/virtualbox.md.
{% endcomment %}

在 Mac 上，Home Assistant 运行在虚拟机中。您的 Mac 继续运行 macOS，而 {% term "Home Assistant Operating System" %} 在其旁边的虚拟机中运行。

## 安装 Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

前提条件：

- Mac 上的 VirtualBox。
  - 如果 VirtualBox 不支持您的 Mac，并且您有使用虚拟机的经验，可以尝试使用 [UTM](https://mac.getutm.app/) 代替。

### 下载合适的镜像

下载与您 Mac 芯片匹配的镜像：

- [VirtualBox（Intel 芯片）][vdi] (.vdi)
- [VirtualBox（Apple silicon 芯片）][vdi_aarch64] (.vdi)

下载镜像后，请先解压镜像再继续。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照以下步骤操作：

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}

{% endtabbed_block %}

### 启动您的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟时间。
2. 在 Mac 的浏览器中，访问 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

{% note %}
如果您的网络配置较为严格，可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为您虚拟机的 IP 地址）访问 Home Assistant。
{% endnote %}

在 Home Assistant Operating System 安装完成并可访问后，您可以继续进行入门引导（onboarding）。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
[vdi_aarch64]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_generic-aarch64-{{site.data.version_data.hassos['ova']}}.vdi.zip
