---
description: "如何配置 UniFi Network 集成以与 Ubiquiti 的 UniFi Network 应用程序配合使用的说明。"
ha_release: 0.81
ha_domain: unifi
---
[UniFi Network](https://www.ui.com/download-software/) 是由 [Ubiquiti Networks, inc.](https://www.ui.com/) 开发的软件，它通过一个图形化前端将网关、交换机和无线接入点整合在一起。

借助此 {% term integration %}，您可以将 UniFi Network 接入 Home Assistant，实现网络的自动化和监控。常见用例包括：

- 将已连接的客户端用作在线检测，在家庭成员到家或离开时触发自动化。
- 按时间表控制 Wi-Fi 的可用性，例如在夜间禁用访客网络，或在孩子写作业期间暂停其 Wi-Fi。
- 监控客户端和网络设备的带宽使用情况及在线时长。
- 控制单个交换机端口的 PoE 供电，以远程重启摄像头或接入点等已连接设备。
- 作为更广泛的家庭自动化的一部分，切换防火墙规则、端口转发或流量规则。
- 收到固件更新通知，并直接从 Home Assistant 安装更新。
- 查看网关的入侵防御系统（IPS）引擎是否有待安装的升级。

## 前提条件

### 硬件支持

此集成支持所有运行 UniFi Network 的 UniFi OS 主机。它也支持自托管版本的 UniFi Network。

### 软件支持

建议运行 UniFi Network 和 UniFi OS 的最新稳定版本。

{% important %}
**Home Assistant 不支持 Early Access 和 Release Candidate 版本。**

使用 UniFi Network 或 UniFi OS 的 Early Access 或 Release Candidate 版本可能会带来意外的变更。如果您选择加入 Early Access 或 Release Candidate 发布渠道，而 Home Assistant 中出现任何问题，则需要等待该版本进入官方 Stable Release 渠道后才能正常工作。
{% endimportant %}

### 本地用户

您需要在 UniFi OS 主机中创建一个本地用户。Ubiquiti SSO 云端用户将**无法**使用。建议使用管理员或拥有完全读写权限的用户，以充分发挥集成的功能，但这并非必需。自动创建的实体会根据您所用用户的权限自动调整。

1. 登录您的 UniFi OS 设备。
2. 从左侧菜单进入 **People**。
3. 选择 **Add New Person**（在较旧版本的 UniFi OS 上为 **Create New**）。
4. 填写用户详细信息：
    - 添加一个**名称**。
    - 选择 **Admin**。
    - 设置用户名和密码。
    - 选择 **Local Account Only**（在较旧版本的 UniFi OS 上为 **Restrict to local access only**）。
    - 选择 **Admin Custom**（或取消勾选 **Use a pre-defined role**）。
    - 将 **Network** 权限级别设置为 **Full Admin**（或 **Full Management**）。
    - 将 **Control Plane**（或 **OS Settings**）权限级别设置为 **None**。
5. 在右下角选择 **Save**（或 **Create**）。

Home Assistant 目前支持以下设备类型：

- [按钮](#button)
- [图像](#image)
- [灯](#light)
- [在线检测](#presence-detection)
- [动作](#actions)
- [开关](#switch)
- [传感器](#sensor)
- [防火墙策略计划](#firewall-policy-schedules)
- [固件更新](#firmware-updates)
- [IPS 引擎更新](#ips-engine-updates)

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "UniFi Network 应用程序的主机名或 IP 地址。"
Username:
  description: "本地 UniFi Network 用户的用户名。"
Password:
  description: "本地 UniFi Network 用户的密码。"
Port:
  description: "UniFi Network 应用程序运行的端口。默认为 `443`。"
Verify SSL:
  description: "是否验证 UniFi Network 应用程序的 SSL 证书。除非您在可信环境中使用自签名证书并了解禁用证书验证的安全风险，否则请保持启用。"
Site ID:
  description: "要管理的 UniFi Network 站点的站点 ID。仅当您的 UniFi Network 应用程序拥有多个站点时才会显示。"
{% endconfiguration_basic %}

{% note %}
**权限**：以下各节介绍的 Home Assistant 实例可用功能，均假设您对每台设备拥有完全的写权限。如果您使用的用户对某些设备的访问权限受限，您将获得更少的实体，并且在很多情况下，会得到只读传感器而非可编辑的开关 {% term entity %}。
{% endnote %}

## 配置选项

所有配置选项均可在前端进行设置。前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **UniFi Network** 集成，然后选择 **配置** {% icon "mdi:cog-outline" %}。

{% configuration_basic %}
Track network clients:
  description: "为网络客户端创建设备追踪器实体，用于在线检测。"
Include wired network clients:
  description: "同时追踪有线客户端，而不仅仅是无线客户端。"
Track network devices:
  description: "为接入点和交换机等 Ubiquiti 网络设备创建设备追踪器实体。"
Select SSIDs to track wireless clients on:
  description: "仅追踪连接到所选 SSID 的无线客户端。留空则追踪所有 SSID 上的客户端。"
Time in seconds from last seen until considered away:
  description: "客户端在多少秒未被检测到后视为离开。默认为 `300` 秒。"
Disable UniFi Network wired bug logic:
  description: "禁用针对 UniFi Network 有时会将有线客户端误报为无线客户端这一缺陷的变通方案。"
Ignore Wi-Fi clients with private (randomized) MAC addresses:
  description: "跳过使用本地管理 MAC 地址（如私有或随机化 Wi-Fi 地址）连接的 Wi-Fi 客户端，因此不会为其创建实体。有线客户端不受影响，您在 **Create entities from network clients** 下选择的客户端仍会被包含。默认禁用。"
Network access controlled clients:
  description: "通过添加 MAC 地址，选择您希望通过开关控制其网络访问的客户端。"
Allow control of DPI restriction groups:
  description: "启用用于控制 DPI（深度包检测）限制组的开关。"
Bandwidth usage sensors for network clients:
  description: "为网络客户端创建带宽使用传感器。默认禁用。"
Uptime sensors for network clients:
  description: "为网络客户端创建在线时长传感器。默认禁用。"
Create entities from network clients:
  description: "选择要为其创建实体的网络客户端。"
{% endconfiguration_basic %}

## Child devices for switch ports and power outlets

Each switch port with entities in Home Assistant has its own [child device](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices) under the UniFi switch it belongs to.
Depending on the port, its child device can include port and PoE controls, a PoE power cycle button, and sensors for bandwidth, link speed, and PoE power.

Each outlet with entities in Home Assistant has its own child device under the UniFi device it belongs to, such as a power distribution unit or smart plug.
The child device groups the outlet's switch and power sensor when those features are available.

You can give each child device its own name and {% term area %}.
By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.

## Button

只有当集成使用拥有管理员权限的 UniFi Network 账户时，按钮实体才可用。

### PoE 断电重启

使用 **Power cycle PoE** 按钮实体对特定的 PoE 端口执行断电重启，使已连接的设备重新启动。

### 重启 UniFi 设备

使用 **Restart UniFi device** 按钮实体重启整个 UniFi 设备。如果该设备是 PoE 交换机，PoE 供电不受影响。

### WLAN 重新生成密码
使用 **WLAN regenerate password** 按钮实体为指定的 WLAN（无线局域网）生成并应用新密码。**新密码将随机生成，包含 20 个字符，由小写字母、大写字母和数字组成。**

## 图像

提供可扫描的二维码图像，方便加入特定的 WLAN。实体默认禁用。此功能需要管理员权限。

## 在线检测

此平台通过查看连接到 [Ubiquiti](https://ui.com/) [UniFi Network](https://ui.com/cloud-gateways) 应用程序的设备来检测在线状态。默认情况下，设备在最后一次被检测到 300 秒后会被标记为离开。

### 故障排除与时间同步

如果被追踪的设备在未连接/不在线时仍显示"在家"，但在 UniFi 控制器中显示已连接，请禁用 802.11r 快速漫游。据观察，启用该功能后，多个 UniFi 控制器版本都无法正确声明客户端已断开连接。

在线检测与客户端 MAC 地址随机化不兼容，而大多数现代智能手机默认启用此功能。需要在客户端设备的设置中禁用此功能，通常位于特定网络的设置中。如果您完全不想追踪这些设备，可以在集成选项中开启 **Ignore Wi-Fi clients with private (randomized) MAC addresses**。这样 Home Assistant 会跳过这些客户端，而不是创建永远不会恢复的设备追踪器。

在线检测依赖于 Home Assistant 与 UniFi Network 应用程序之间准确的时间配置。

如果 Home Assistant 和 UniFi Network 应用程序运行在不同的机器或虚拟机上，请确保所有时钟已同步。时钟不同步将导致 Home Assistant 无法将设备标记为在家。

[相关问题](https://github.com/home-assistant/home-assistant/issues/10507)

{% include integrations/actions.md %}

## 开关

### 阻止客户端的网络访问

通过添加 MAC 地址，可以控制 {% term integration %} 选项中所配置客户端的网络访问。此列表中的项目将使用 UniFi 设备名称在 Home Assistant 中创建一个开关，用于阻止和解除阻止。

### PoE 端口控制

提供按端口的 PoE 控制。实体默认禁用。此功能需要管理员权限。

### 端口控制

Provides individual control to enable or disable switch ports.
Entities are disabled by default.
This feature requires admin privileges.
These controls appear on the [port's child device](#child-devices-for-switch-ports-and-power-outlets).

### 控制 DPI 流量限制

每个限制组都会自动出现实体。如果某个组中没有任何限制，则不会显示 {% term entity %}。在 Home Assistant 中切换该开关将启用或禁用组内的所有限制。

### 控制 WLAN 可用性

每个 WLAN 都会出现实体。更改 WLAN 的状态将触发受影响接入点的重新配置，从而限制对该接入点所暴露的所有 WLAN 的访问。

### 控制端口转发规则

每个端口转发规则都会出现实体。这些开关可通过图标 {% icon "mdi:upload-network" %} 识别。

### 控制流量规则

每个流量规则都会出现实体。这些开关可通过图标 {% icon "mdi:security-network" %} 识别。

### 控制 Policy Engine 规则

对于阻止互联网访问的 Policy Engine 规则，会自动出现实体。打开开关将在 UniFi Network 应用程序中启用相应规则，关闭开关则禁用该规则。仅定义路由或服务质量（QoS）的 Policy Engine 配置不会显示为开关。

### 控制基于策略的路由规则

每个基于策略的路由规则都会出现实体。这些开关可通过图标 {% icon "mdi:routes" %} 识别。

### 控制基于区域的防火墙策略

每个基于区域的防火墙策略都会出现实体。这些开关可通过图标 {% icon "mdi:security-network" %} 识别。每个策略都会在 **UniFi Network** 设备下拥有以其命名的独立[子设备](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices)。

## 传感器

### 带宽传感器

获取报告每个网络客户端接收和发送带宽的实体。这些传感器默认禁用。要启用它们，请参考[配置选项](#configuration-options)中的步骤，展开 **更多选项**，并启用 **Bandwidth usage sensors for network clients**。

### 有线客户端链路速度传感器

获取报告有线网络客户端链路速度的实体。此传感器显示有线客户端与网络交换机或网关之间以兆比特每秒（Mbit/s）为单位的连接速度。这些传感器默认禁用，且仅适用于有活动连接的有线客户端。

### WLAN 客户端传感器

报告连接到某个 WLAN 的客户端数量的实体。

### 在线时长传感器

获取报告每个网络客户端或 UniFi Network 设备在线时长的实体。

### 电源插座传感器

Get entities reporting the power utilization for outlets that support metrics (such as the AC outlets on the USP-PDU-Pro).
The sensor appears on the [outlet's child device](#child-devices-for-switch-ports-and-power-outlets).

### UPS 传感器

兼容的 UniFi UPS 设备提供电池电量、剩余电池续航时间、输出功率、输出电流、输出电压和输出功率因数等传感器。

Home Assistant 还会根据您的 UPS 型号提供额外的电压传感器：

- **UniFi UPS 2U**：旁路电压传感器。
- **UniFi UPS 2U Pro**：输入电压传感器。

### 设备温度传感器

获取报告 UniFi Network 设备整体温度的实体。

### 设备状态

获取报告 UniFi Network 设备当前状态的实体。

### 设备 CPU

获取报告 UniFi Network 设备当前 CPU 使用率的实体。

### 设备内存

获取报告 UniFi Network 设备当前内存使用率的实体。

### 端口带宽传感器

获取报告每个端口接收和发送带宽的实体。这些传感器默认禁用。要启用它们，请参考[配置选项](#configuration-options)中的步骤，展开 **更多选项**，并启用 **Bandwidth usage sensors for network clients**。

### 端口链路速度传感器

获取报告网络设备端口链路协商速度的实体。这些传感器显示每个端口以兆比特每秒（Mbit/s）为单位协商的连接速度。实体默认禁用。

### 防火墙策略计划状态传感器

获取报告基于区域的防火墙策略当前是否生效的实体。您创建的每个策略都会出现一个传感器；预定义的策略会被跳过。该传感器具有以下状态之一：

- **Disabled**：策略已关闭。
- **Inactive**：策略已开启，但当前时间不在其计划时间内。
- **Active**：策略已开启且当前正在生效。

计划在 UniFi Network 应用程序的时区中进行评估。如果应用程序未报告 Home Assistant 可用的时区，则改用 Home Assistant 的时区。已开启但没有计划，或计划无法被 Home Assistant 识别的策略，将报告未知状态。这些传感器默认禁用。

## 防火墙策略计划

您可以更改所创建的每个基于区域的防火墙策略的计划，例如让某个策略仅在今天生效。每个策略的实体都属于 **UniFi Network** 设备下以其命名的独立[子设备](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices)。这些实体默认禁用且需要管理员权限，因此请先[启用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)您需要的实体。更改会立即发送到 UniFi Network 应用程序。

- **Schedule**（选择）：计划模式：**Always**、**Every day**、**Every week**、**One time** 或 **Custom**。**Every week** 和 **Custom** 只能在 UniFi Network 应用程序中选择。

更改模式时，策略会保留其时间窗口。如果原本没有时间窗口，则会设置为 09:00 至 12:00，与 UniFi Network 应用程序中的行为一致。选择 **One time** 会将计划日期设为今天，即使该选项已被选中。今天的日期取自 UniFi Network 应用程序的时区。

## 灯

灯实体仅适用于支持 LED 灯环自定义的 UniFi 接入点。并非所有接入点都具备此功能。

### LED 控制

提供对兼容 UniFi 接入点上 LED 灯环的控制。支持 LED 自定义的设备会自动出现实体。可以控制 LED 的状态、亮度和颜色。此功能需要管理员权限。

{% note %}
由于设备必须采用新配置，更改可能需要超过 5 秒才能生效。界面会以乐观方式更新。
{% endnote %}

## 固件更新

此功能将显示连接到控制器的 UniFi 网络设备是否有可用的固件更新。如果所配置的用户拥有管理员权限，还可以直接从 Home Assistant 安装固件升级。

## IPS 引擎更新

报告其 Suricata 入侵防御系统（IPS）引擎版本的 UniFi 网关会获得一个诊断性的 **IPS engine** 更新实体。此实体默认禁用。它显示正在运行的引擎版本，以及当网关有引擎升级排队时将要升级到的版本。当排队的引擎升级尚未应用时，它会显示有可用更新。

此实体仅用于信息展示：无法从 Home Assistant 安装引擎升级。但该实体在自动化中仍然有用，例如在引擎升级等待安装时收到通知。

## 示例

### 社区蓝图

Home Assistant 社区创建了使用 UniFi Network 集成的蓝图，用于基于在线状态的自动化或 Wi-Fi 定时等常见用例。您可以在[社区论坛的蓝图交流区](https://community.home-assistant.io/c/blueprints-exchange/53?tags=unifi)中浏览它们。

## 数据更新

UniFi Network {% term integration %} 使用与 UniFi Network 应用程序的本地推送连接（WebSocket）。这意味着客户端、设备和网络配置的状态更改会在控制器上发生时以近乎实时的方式接收，无需 {% term polling %}。UniFi Network 应用程序不会推送的数据（如基于区域的防火墙策略）则每 10 秒轮询一次。当某类数据没有任何项目时（例如不存在防火墙策略），则会改为每 10 分钟轮询一次，因此第一个新项目可能需要长达 10 分钟才会出现。

如果 WebSocket 连接丢失，集成会自动尝试重新连接。断开连接期间，实体会被标记为不可用，直到连接恢复。

## 已知限制

- **不支持 Ubiquiti SSO 云端用户。** 您必须在 UniFi OS 主机中创建本地用户。请参阅[本地用户](#local-user)部分了解操作说明。
- **不支持 UniFi Network 和 UniFi OS 的 Early Access 和 Release Candidate 版本。** 只有官方 Stable Release 渠道才能与此集成正常配合使用。
- **在线检测与 MAC 地址随机化不兼容**，而大多数现代智能手机默认启用此功能。必须在客户端设备上按网络禁用此功能。
- **IPS 引擎实体需要网关报告其引擎版本。** 例如，运行 UniFi Network 11 的 UniFi Cloud Gateway Fiber 会报告该版本。
- 接入点上 **LED 控制的更改**可能需要超过 5 秒才能生效，因为设备必须先采用新配置。
- **防火墙策略计划状态可能滞后**于计划的开始或结束最多 10 秒，因为防火墙策略是通过轮询获取的。
- **UniFi Network 应用程序的时区仅在集成启动时读取。** 如果您更改了时区，请重新加载集成，以便正确评估防火墙策略计划。
- **残留实体**：在某些边缘情况下，已从 UniFi Network 中移除的客户端或设备可能仍保留在 Home Assistant 设备注册表中，需要[手动移除](#removing-a-device-in-home-assistant)。

## 在 Home Assistant 中移除设备

集成会将 UniFi 设备和网络客户端都填充到 Home Assistant 中。在某些边缘情况下，即使实体已不再存在于 UniFi 网络中，它们仍会残留。这可能导致设备注册表中的条目不断累积。

要手动移除设备条目，请前往设备信息页面，并从设备信息菜单中选择"删除"。

只有自 UniFi 集成启动或重新加载以来不再被 UniFi 识别的客户端/设备才能被移除。

![4d4ca937-17bb-4902-9949-2ea83e3c2c0c](https://github.com/home-assistant/home-assistant.io/assets/21991867/c926f5c7-18af-47b5-b888-30cc8511d76a)


## 调试集成

如果您在使用 UniFi Network 应用程序或 {% term integration %} 时遇到问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    aiounifi: debug
    homeassistant.components.unifi: debug
```
