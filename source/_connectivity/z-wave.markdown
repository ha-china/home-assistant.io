---
title: "Z-Wave"
connectivity: zwave
description: "Z-Wave 是一种面向智能门锁、开关和传感器等智能家居设备的无线技术。它支持网状网络和直接的 Long Range 连接。"
related:
  - docs: /integrations/zwave_js/
    title: Z-Wave 集成
  - docs: /docs/z-wave/controllers/
    title: Z-Wave 适配器
  - docs: /connect/zwa-2/
    title: Home Assistant Connect ZWA-2
---

Z-Wave 是一种无线技术，许多智能家居设备都在使用，例如门锁、灯开关和传感器。Z-Wave 设备通过 [Z-Wave 适配器](#z-wave-adapters) 连接到 Home Assistant。Z-Wave 有两种类型：

- **Z-Wave Classic**：设备组成一个网状网络。持续供电的设备会为其他设备转发消息，从而扩展网络的覆盖范围。
- **Z-Wave Long Range**：每个设备在更长的距离上直接连接到 Z-Wave 适配器。Z-Wave Long Range 不是网状网络。

当您添加同时支持两种类型的设备时，可以选择使用哪种类型。具体步骤请参阅[将新设备添加到 Z-Wave 网络](/home-assistant/integrations/zwave_js/#adding-a-new-device-to-the-z-wave-network)。

Home Assistant 通过内置的 [Z-Wave](/home-assistant/integrations/zwave_js/) {% term integration %}（集成）来控制您的 Z-Wave 网络。要进行设置并添加设备，请参阅其文档。

## Z-Wave 适配器

[Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2/) 是推荐的 Z-Wave 适配器。有关其他所有受支持的适配器，请参阅 [Z-Wave 适配器](/home-assistant/docs/z-wave/controllers/)。

### 将适配器放置在家中的其他位置

您的 Z-Wave 适配器不必插在 Home Assistant 服务器上。您可以将其放置在家中的任何位置，并通过网络将其连接到 Home Assistant。

推荐的方式是将 [Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2) 插入 [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/)，并使用以太网供电（PoE）为 Connect AUX-2 供电。这样，一根以太网线即可同时提供电源和网络连接。

您也可以在 Connect ZWA-2 本身上安装 [Portable Z-Wave](/home-assistant/blog/2025/10/13/portable-z-wave-with-wifi-and-poe/) 固件。此时适配器将通过其内置的 Wi-Fi 连接到 Home Assistant。要安装该固件，请使用 [Open Home Foundation toolbox](https://toolbox.openhomefoundation.org/home-assistant-connect-zwa-2/)。

通过网络连接时，Z-Wave 设备的响应会比通过 USB 连接时稍慢一些。在大多数家庭网络中，您不会注意到这种差异。但在繁忙的网络或 Wi-Fi 信号较弱的情况下，延迟可能会变得明显。

要设置通过网络连接的适配器，请参阅 [Z-Wave 集成中的设置步骤](/home-assistant/integrations/zwave_js/#using-a-z-wave-adapter-connected-to-an-esphome-device)。

## Z-Wave 安全性

Z-Wave 有两种安全类型：Security S2 和 Security S0。两者都会加密 Home Assistant 与您的设备之间的消息，并检测在传输过程中损坏的消息。

现代 Z-Wave 设备支持 Security S2。要添加此类设备，您需要扫描设备上的二维码，或输入印在其旁边的 PIN 码。这可以确认您添加的设备就是您手中的那台，而不是附近伪装成它的其他设备。添加设备后，设备与 Home Assistant 之间的所有消息都会被加密。Z-Wave Long Range 设备始终使用 Security S2。

当您添加支持 Security S2 的设备时，Home Assistant 会自动使用它，因为它是更好的选择。Security S2 不会给您的网络增加额外的流量，并且还提供额外的好处。例如，使用 Security S2 的设备会要求 Home Assistant 确认其已接收并理解设备发送的报告。

只有当设备需要加密才能工作但不支持 Security S2 时，Home Assistant 才会使用 Security S0。某些较旧的设备（例如门锁）就是这种情况。Security S0 会给您的网络增加大量额外流量。

## Z-Wave 术语

本节介绍您可能会在 Z-Wave 产品文档中遇到的一些 Z-Wave 术语和概念。

### 关联组（Association group）

在 Z-Wave 术语中，_关联（association）_ 是指两个或多个 Z-Wave 产品直接通信。这使设备之间无需通过集线器即可相互通信，或者向中央集线器发送未经请求的报告。

在 Z-Wave 术语中，_关联组（association group）_ 是指另一台设备在某些情况下会向其发送命令的一组设备。关联组及其功能因发送命令的设备而异。详情请参阅设备手册。

### 经典包含（Classic inclusion）与 SmartStart

Home Assistant 同时支持_经典包含（classic inclusion）_和 _SmartStart_。_经典包含_ 是指您将集线器和设备都设置为进入相应的包含模式。另一种方式是 _SmartStart_，即集线器持续监听想要加入网络的设备发出的包含请求。

### SmartStart

支持 SmartStart 的产品可以通过使用支持 SmartStart 包含的适配器扫描产品上的 Z-Wave 二维码来添加到 Z-Wave 网络中。
无需进一步操作，SmartStart 产品会在网络附近通电后的 10 分钟内自动添加。并非所有设备都支持 SmartStart。某些设备需要*经典包含*。有关将设备添加到 Home Assistant 的文档，请参阅[将新设备添加到 Z-Wave 网络](/home-assistant/integrations/zwave_js/#adding-a-new-device-to-the-z-wave-network)。

### 术语对照表

本文档通篇使用 Home Assistant 术语。对于其中一些概念，其术语与 Z-Wave 文档中使用的术语并不对应。下表提供了其中一些术语的对应关系。

| Z-Wave 功能 | Home Assistant | 定义 |
| -------------------- | -------------- | ---------- |
| barrier operator | 遮挡物（cover） | |
| controller | 适配器（adapter），指提供 Z-Wave 功能的硬件设备时。在指网络角色（例如主控制器、从控制器）时仍使用 controller 一词 | |
| exclusion | 移除 | 将节点从 Z-Wave 网络中移除的过程 |
| [inclusion](#classic-inclusion-versus-smartstart) | 添加 | 将节点添加到 Z-Wave 网络的过程 |
| multilevel switch | 由不同的实体类型表示，例如灯或风扇。 | |
| replication | 复制（Home Assistant 不支持） | 将网络信息从一个适配器复制到另一个适配器的过程。Home Assistant 不支持此功能。 |
| window covering | 遮挡物（cover） | |

## 故障排除

### 如何解决干扰问题？

许多用户反映，当适配器直接连接到设备（距离过近）时会出现干扰问题。如果您遇到问题，请尝试使用一根短的 USB&nbsp;2.0&nbsp;A（公对母）延长线。
