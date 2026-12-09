---
description: 有关如何在 Home Assistant 中集成 OpenRGB 的说明。
ha_release: 2025.11
ha_domain: openrgb
---

**OpenRGB** {% term integration "integration 集成" %} 用于集成运行 [OpenRGB](https://openrgb.org/) 的计算机上的 RGB 灯光设备。
OpenRGB 提供了一个统一的界面，用于控制来自不同制造商的各种 RGB 灯光硬件。

## 前提条件

要使用此集成，您需要在计算机上安装 **OpenRGB** 应用程序，并且 SDK 服务器正在运行。

要启用 OpenRGB SDK 服务器：

1. 在 OpenRGB 应用程序中，转到 **SDK Server** 标签页。
2. 选择 **Start Server**。
3. 或者，为了方便起见，可以转到 **Settings** 标签页，勾选 **Start at Login**、**Start Minimized** 和 **Start Server**。

**注意**：如果您在 OpenRGB **Windows 安装程序**中选择了 **Install System Service**，则 SDK 服务器可能已经在运行。您可以在 Windows 的 **Services** 应用程序中查找 **OpenRGB** 服务来确认这一点。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 运行 OpenRGB SDK 服务器的计算机的主机名或 IP 地址（例如 `192.168.1.100`）。
Port:
  description: OpenRGB SDK 服务器运行的端口号（默认为 `6742`）。
{% endconfiguration_basic %}

## 支持的设备

此集成支持任何与 OpenRGB 兼容的 RGB 设备。请参阅 [OpenRGB 支持的设备列表](https://openrgb.org/devices.html)。

## 支持的功能

OpenRGB 集成提供以下实体：

### 灯光

对于连接到 OpenRGB 的每个 RGB 设备，集成会创建一个灯光实体，将该设备上的所有 LED 作为一个整体进行控制。

### 选择

对于每个 OpenRGB 服务器设备，都会创建一个选择实体，用于选择在 OpenRGB 应用程序中配置的配置文件。

## 数据更新

**OpenRGB** 集成 {% term polling "polling 轮询" %} **每 15 秒**从 OpenRGB SDK 服务器获取一次数据。

## 重新配置

如果您需要更新 OpenRGB SDK 服务器的连接详细信息，可以重新配置该集成：

1. 转到 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择 **OpenRGB**。选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。
3. 根据需要更新主机名/IP 地址和端口号。
4. 选择 **提交**。

然后，集成将使用新设置重新连接到 OpenRGB SDK 服务器。

## 已知限制

- Home Assistant 中显示的灯光状态可能并不总是反映设备的实际状态。大多数 RGB 设备不会将其状态报告给 OpenRGB，因此它会根据最后发送的命令来假定状态。如果其他应用程序控制相同的设备，则 OpenRGB（以及 Home Assistant）报告的状态可能已过时。
- 直接在 OpenRGB 应用程序中所做的更改可能不会立即反映在 Home Assistant 中（该集成每 15 秒轮询一次更新）。
- 一些 OpenRGB 功能（如按区域和按 LED 控制）尚不支持通过 Home Assistant 使用。
- 配置文件选择实体无法用于确定当前处于活动状态的配置文件，因为 OpenRGB SDK 服务器[目前](https://gitlab.com/CalcProgrammer1/OpenRGB/-/issues/5178)不提供此信息。

## 故障排除

### 连接错误

如果您遇到连接错误：

- 确认 OpenRGB 应用程序中的 **OpenRGB SDK 服务器正在运行**。
- 确认 OpenRGB 应用程序中的 **SDK Server** > **Server Host** 已设置为 `0.0.0.0`。
- 确认运行 OpenRGB SDK 服务器的计算机的 IP 地址与 OpenRGB 集成中配置的 **Host** 一致。
- 确认 **SDK Server** > **Server Port** 与 OpenRGB 集成中配置的端口一致。
- 检查是否有防火墙规则可能阻止了 Home Assistant 到 OpenRGB SDK 服务器的连接。

### 设备未显示

如果您的 RGB 设备未出现在 Home Assistant 中：

- 首先确认设备已在 OpenRGB 应用程序中被检测到并正常工作。

### 灯光效果不工作

如果灯光效果不工作：

- 首先确认该效果/模式可以在 OpenRGB 应用程序中应用。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
