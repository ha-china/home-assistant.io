---
description: SMLIGHT SLZB 集成允许用户直接在 Home Assistant 中监控和管理其 SMLIGHT SLZB 设备。
ha_release: 2024.9
ha_domain: smlight
---

**SMLIGHT SLZB** {% term integration %} 允许您直接从 Home Assistant 监控和管理您的 [SLZB](https://smlight.tech/) 设备。该集成提供了对 SLZB 设备 Web UI 中许多功能的直接访问，例如管理固件更新、通过诊断传感器监控设备健康状况，以及控制 LED 模式或重启设备等设置。

## 使用场景

以下是一些在智能家居中使用 SMLIGHT 集成的示例：

- 自动非高峰时段升级：设置一个自动化，在非高峰时段（例如周二凌晨 3:00）自动安装 SMLIGHT 核心或 Zigbee 固件更新，确保您的协调器始终保持最新，无需人工干预，也不会中断网络。
- 状态 LED 睡眠计划：使用自动化，在夜间房间有人或您的房屋进入“睡眠”模式时，通过切换 **Disable LEDs** 开关来关闭状态 LED。
- 硬件健康警报：创建一个自动化，当 **Core temperature** 或 **Zigbee temperature** 超过阈值（例如 65°C）时发送警报，这在设备安装在炎热的阁楼、服务器机柜或电气间时尤其有用。
- 红外（IR）控制：通过红外集成将 SLZB-Ultima 设备的红外发射器实体连接到媒体播放器或气候平台，在检测到房间有人时自动控制旧款电视或空调。

## 前提条件

您需要一个受支持的 SLZB 适配器。

该集成已在以下设备上测试通过。这些型号较新的“U”变体也受支持。

- [SLZB-06](https://smlight.tech/product/slzb-06)
- [SLZB-06M](https://smlight.tech/product/slzb-06m)
- [SLZB-06Mg24](https://smlight.tech/product/slzb-06mg24)
- [SLZB-06p7](https://smlight.tech/product/slzb-06p7)
- [SLZB-06p10](https://smlight.tech/product/slzb-06p10/)
- [SLZB-06Mg26](https://smlight.tech/global/slzb06mg26)

多射频设备 - 将为第二个 Zigbee 射频创建额外的实体，包括 Zigbee 固件更新、温度传感器、路由器重新连接按钮和固件类型。（注意：Zigbee 重启和刷机模式按钮在两个射频之间共享。）需要核心固件 `v2.8.x` 或更高版本。

- [SLZB-MR1](https://smlight.tech/product/slzb-mr1/)
- [SLZB-MR2](https://smlight.tech/product/slzb-mr2/)
- [SLZB-MR3](https://smlight.tech/product/slzb-mr3/)
- [SLZB-MR4](https://smlight.tech/product/slzb-mr4/)
- [SLZB-MR5](https://smlight.tech/product/slzb-mr5/)
- [SLZB-Ultima3](https://smlight.tech/global/slzb-ultima)

您的 SLZB 设备上的核心固件必须为 `v2.3.6` 或更新版本。如果您使用的是较旧的 `v2.x.x` 版本，可以在 Home Assistant 中进行更新。如果您使用的是 `v0.9.9`，请在安装此集成之前使用 [SMLIGHT 网页刷机工具](https://smlight.tech/flasher/#SLZB-06) 进行更新。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 SLZB 设备的主机名或 IP 地址"
Username:
  description: "登录您的 SLZB 设备 Web 界面的用户名"
Password:
  description: "登录您的 SLZB 设备 Web 界面的密码"
{% endconfiguration_basic %}

## 数据更新

**SMLIGHT** {% term integration %} 将每 5 分钟轮询一次传感器更新，但互联网连接传感器除外，该传感器每 15 分钟检查一次。核心和 Zigbee 固件更新每天检查一次。

## 支持的功能

### 传感器

将创建以下传感器：

- **Core temperature** - 核心 ESP32 的温度
- **Zigbee temperature** - Zigbee CC2652 或 EFR32 芯片的温度
- **Core uptime** - 核心设备的运行时间
- **Zigbee uptime** - 与 ZHA/Z2M 的 Zigbee 连接运行时间
- **RAM usage** - 监控 RAM 使用情况
- **PSRAM usage** - 监控 PSRAM 使用情况（仅限 U 系列设备）
- **FS usage** - 监控文件系统使用情况
- **Connection mode** - 连接模式 - 以太网、Wi-Fi 或 USB
- **Ethernet** - 以太网连接状态
- **Internet** - 互联网连接状态
- **VPN** - WireGuard VPN 客户端连接状态
- **Wi-Fi** - Wi-Fi 连接状态
- **Firmware channel** - 更新通道：稳定版或开发版固件，或当前安装的固件。
- **Zigbee type** - Zigbee 芯片的当前模式：协调器、路由器或 Thread。仅适用于通过 SMLIGHT Web UI 通过 OTA 安装的官方固件。

### 按钮

将创建以下按钮：

- **Core restart** - 重启核心 ESP32
- **Zigbee restart** - 重启 Zigbee CC2652 或 EFR32 芯片
- **Zigbee flash mode** - 将 Zigbee 芯片触发进入引导加载程序刷机模式，以便进行刷机。激活后，可以通过网络套接字刷写 Zigbee 固件。
- **Reconnect Zigbee router** - 将路由器置于配对模式以加入新的 Zigbee 网络。仅当 SLZB 设备处于 Zigbee 路由器模式时才会创建此按钮。

### 开关

将创建以下开关：

- **Auto Zigbee update** - 允许 SLZB 上的核心固件管理 Zigbee 固件更新，并在更新发布时自动安装。
- **Disable LEDs** - 禁用 SLZB 设备上的所有 LED。
- **LED night mode** - 启用夜间模式，根据 SLZB Web UI 中设置的时间在夜间关闭 LED。
- **Enable VPN** - 启用 WireGuard VPN 客户端（需要通过 SMLIGHT Web UI 进行配置）。

如果从 SLZB 设备 Web 界面更改设置，开关将实时更新。

### 更新

将创建以下更新实体：

- **Core firmware** - SLZB 固件的核心固件更新
- **Zigbee firmware** - Zigbee 芯片的固件更新
- **Z-Wave firmware** - Z-Wave 芯片的固件更新（适用于带有 Z-Wave 射频的设备）

Home Assistant 中提供的更新将与您当前安装的固件相匹配。这基于固件通道（dev、release），对于 Zigbee 还基于固件类型（协调器、路由器、Thread）。如果您希望切换通道，请在 SMLIGHT Web UI 中安装不同的固件类型。当有新的固件更新可供安装时，您将收到通知。

#### 安装特定固件版本

默认情况下，更新实体会安装最新固件。您也可以安装特定版本，例如在更新后回退到之前的版本。

1. 转到 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}。
2. 搜索并选择 **Update: Install update**。
3. 作为目标，选择您的 SLZB 设备的 **Core firmware**、**Zigbee firmware** 或 **Z-Wave firmware** 更新实体。
4. 启用 **Version** 并输入您要安装的版本。
5. 选择 **Perform action**。

您还可以在自动化或脚本中使用带版本的 **Install update** 动作。

对于核心固件，版本类似于 `v3.4.3.dev1`。对于 Zigbee 固件，则是固件发布日期，例如 `20250212`。您只能安装 SMLIGHT 在您设备当前固件通道上提供的版本，对于 Zigbee，还须匹配其当前固件类型。如果版本不可用或已安装，Home Assistant 会显示错误。安装核心固件会重启 SLZB 设备。

{% details "YAML example for installing a specific core firmware version" %}

{% example %}
action: |
  action: update.install
  target:
    entity_id: update.slzb_ultima3_core_firmware
  data:
    version: "v3.4.3.dev1"
{% endexample %}

{% enddetails %}

更多详情，请参阅 [**Install update**](/home-assistant/actions/update.install/) 动作。

### 外设

SLZB-Ultima 设备支持其他 SLZB 适配器所没有的额外外设，包括 Ambilight LED 灯带、红外遥控器和蜂鸣器。对这些外设的支持正在逐步添加。目前提供以下实体。

#### 灯

- **Ambilight** - 控制 Ultima 设备正面的 LED 灯带，包括选择内置效果。某些效果使用的 `color2`、`speed` 和 `direction` 属性尚不支持。

#### 红外

- **Infrared emitter** - 允许其他集成发送红外命令。
- **Infrared receiver** - 允许其他集成接收红外信号。

更多详情，请参阅[红外集成](/home-assistant/integrations/infrared/)。

## 蓝牙远程适配器（代理）

运行 SLZB-OS 的 SMLIGHT SLZB U 系列设备可以充当蓝牙远程适配器（代理）。它们扫描蓝牙广播数据并将其转发给 Home Assistant。

要使用蓝牙远程适配器，您需要：

- 一台运行 SLZB-OS `v3.3.3.dev7` 或更高版本的 SLZB U 系列设备。
- Home Assistant `2026.8` 或更高版本。
- 在 Home Assistant 中设置好的 SMLIGHT SLZB 集成。
- 蓝牙集成。SMLIGHT 集成会将其作为依赖项加载。

您还必须在 SMLIGHT 集成选项中选择一种[扫描模式](/home-assistant/connectivity/bluetooth/#scanning-modes)：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **SMLIGHT SLZB** 集成卡片上，选择选项（齿轮）图标。
3. 选择一种 **Bluetooth scanning mode**。

扫描模式默认为 **Disabled**。选择 **Disabled** 以外的模式即可启用蓝牙扫描和远程适配器。

更多信息，请参阅 [SMLIGHT 蓝牙低功耗文档](https://smlight.tech/support/manuals/books/slzb-os/page/bluetooth-low-energy)。

{% important %}
将模式从 **Disabled** 更改为其他模式，或更改回 **Disabled**，会重启 SLZB 设备以应用更改。在重启期间，其 Zigbee 或 Thread 射频不可用。连接到它们的应用程序（例如 ZHA、Zigbee2MQTT 或 OpenThread 边界路由器）会失去连接，并且可能无法自动重新连接。请在方便的时候进行此更改，并在之后检查这些应用程序。在其他模式之间切换不会重启设备。
{% endimportant %}

{% tip %}
SMLIGHT 设备_不_支持代理活动（GATT）连接。
{% endtip %}

更多详情，请参阅[蓝牙集成](/home-assistant/integrations/bluetooth)中的[远程适配器（蓝牙代理）](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)。

## 动作

{% include integrations/actions.md %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

## 已知限制

某些高级功能无法直接在此集成中支持，必须通过 SLZB 设备的 Web UI 进行配置：

- 切换固件更新通道（例如稳定版或开发版）。
- 更改固件模式（例如 Zigbee 协调器、Zigbee 路由器或 OpenThread）。
- 配置安全设置。
- 调整网络设置。
- 设置 WireGuard VPN 客户端。

## 故障排除

- 在极少数情况下，如果您在固件更新后遇到问题，可以按照[安装特定固件版本](#installing-a-specific-firmware-version)中所述从 Home Assistant 回退到之前的固件版本，或从设备的 Web UI 进行回退。

- 如果您需要通过 IPv6 访问 SLZB 设备，可以在设备的 Web UI 中启用此功能。

如果集成出现任何问题，请[在 GitHub 上提交 issue][1]，并附上 SMLIGHT 集成页面中的设备诊断信息。包含诊断信息将有助于更高效地识别和解决问题。

[1]: https://github.com/home-assistant/core/issues/new?template=bug_report.yml
