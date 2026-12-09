---
title: "Windows"
description: "在 Windows 计算机上通过虚拟机运行 Home Assistant。"
installation_type: windows
---
{% comment %}
The VirtualBox tab comes from source/_includes/installation/vm/virtualbox.md.
{% endcomment %}

在 Windows 计算机上，Home Assistant 运行在虚拟机中。您的计算机继续运行 Windows，而 {% term "Home Assistant Operating System" %} 在其旁边的虚拟机中运行。

如果您想将计算机专用于 Home Assistant，请改为直接在其上安装 Home Assistant Operating System。具体步骤请参阅 [Generic x86-64](/home-assistant/installation/generic-x86-64/)。

## 安装 Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

前提条件：

- Windows 计算机上受支持的虚拟机管理程序（hypervisor）：VirtualBox、VMware Workstation 或 Hyper-V。

### 下载合适的镜像

- [VirtualBox][vdi] (.vdi)
- [VMware Workstation][vmdk] (.vmdk)
- [Hyper-V][vhdx] (.vhdx)

下载镜像后，请先解压镜像再继续。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照您所使用的虚拟机管理程序的说明操作：

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}

- title: VMware Workstation
  content: |
    1. 启动 VMware Workstation，选择 **Create a New Virtual Machine**（创建新虚拟机）。
       - 注意：以下设置的确切名称和位置取决于 VMware 版本。此步骤基于版本 17。
    2. 选择 **I will install the operating system later**（稍后安装操作系统），然后选择 **Linux** > **Other Linux 5.x kernel 64-bit**。
    3. 为虚拟机命名，例如 `home-assistant`，并指定一个易于访问的存储位置，例如 `C:\home-assistant`。
    4. 指定磁盘大小，并选择 **Store virtual disk as a single file**（将虚拟磁盘存储为单个文件）。
    5. 选择 **Customize Hardware**（自定义硬件）。
    6. 定义虚拟机允许使用的内存量和核心数。
    7. 删除 **New CD/DVD** 条目。它不会被使用。
    8. 连接以太网电缆，并确保其已连接到您的网络。
    9. 在 **Network adapter**（网络适配器）下，选择 **Bridged: Connected directly to the physical network**（桥接：直接连接到物理网络）。
       - 确保未选中 **Replicate physical network connection state**（复制物理网络连接状态）。
       - 选择 **Configure Adapters**（配置适配器）。
       - 确保取消选中所有虚拟适配器和蓝牙设备。
       - 选择您的主机网络适配器。很可能是列表中前 2 个复选框之一：
         - 选择以太网对应的那个。
         - 这些适配器的确切名称取决于您的硬件。
    10. 在向导结束时，选择 **Finish**（完成）。

      ## 编辑虚拟机设置

      11. 在 Windows 资源管理器中，转到您新建虚拟机的存储位置，例如 `C:\home-assistant` 下。
      12. 删除 `home-assistant.vmdk` 文件。
      13. 在 `Downloads` 文件夹中，找到 `haos_ova-xx.x.vmdk` 文件。
         - 如果您尚未解压压缩包，请先解压。
         - 在文件夹中找到 `.vmdk` 文件，并将其重命名为 `home-assistant.vmdk`。
         - 将该文件（而不是解压后的文件夹）粘贴到 `C:\home-assistant` 文件夹中。
      14. 在 **Options**（选项）选项卡下找到 **Advanced**（高级）设置，并将 **Firmware type**（固件类型）更改为 **UEFI**。
      15. 现在继续下一步以启动您的虚拟机。
         - 如果看到关于侧信道缓解（side channel mitigations）的消息，请选择 **OK**（确定）。
         - 如果看到提示找不到 `.vmdk` 文件的消息，说明您在第 13 步中很可能粘贴的是文件夹而不是文件。请重复第 13 步。

- title: Hyper-V
  content: |
    ⚠️ Hyper-V 不支持 USB。

    1. 创建一个新的虚拟机。
    2. 选择 **Generation 2**（第 2 代）。
    3. 在 **Connection**（连接）下，选择一个 **External**（外部）虚拟交换机。
       - 如果没有，请在 Hyper-V 管理器的 **Virtual Switch Manager**（虚拟交换机管理器）中创建一个。
    4. 选择 **Use an existing virtual hard disk**（使用现有虚拟硬盘），并选择上面的 VHDX 文件。

    创建完成后，转到 **Settings**（设置）> **Security**（安全），取消选中 **Enable Secure Boot**（启用安全启动）。

{% endtabbed_block %}

### 启动您的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟时间。
2. 在您计算机的浏览器中，转到 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

{% note %}
如果您运行的是较旧版本的 Windows，或者网络配置较为严格，您可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为您虚拟机的 IP 地址）访问 Home Assistant。
{% endnote %}

Home Assistant Operating System 已安装并可访问后，您可以继续进行入门引导（onboarding）。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vmdk]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vmdk.zip
[vhdx]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vhdx.zip
[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
