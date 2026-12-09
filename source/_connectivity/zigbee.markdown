---
title: "Zigbee"
connectivity: zigbee
description: "Zigbee 是一种面向灯具、插座和传感器等设备的无线技术。设备组成一个由协调器管理的网状网络。"
related:
  - docs: /integrations/zha/
    title: Zigbee Home Automation 集成
  - docs: /connect/zbt-2/
    title: Home Assistant Connect ZBT-2
---

Zigbee 是一种被许多智能家居设备使用的无线技术，例如灯具、插座、开关和传感器。Zigbee 设备与一个连接到运行 Home Assistant 的系统的 [Zigbee 适配器](#zigbee-adapters)（也称为协调器）组成一个网状网络。

使用 Zigbee 的推荐方式是 Home Assistant 内置的 [Zigbee Home Automation](/home-assistant/integrations/zha/)（ZHA）{% term integration %}。ZHA 是一个独立于硬件的 Zigbee 网关，可以替代大多数专有的 Zigbee 网关（或桥接器、集线器、控制器）。它会创建一个单一的 Zigbee 网络，你可以将大多数基于 Zigbee 的设备添加到其中。要设置它并添加设备，请参阅 [Zigbee Home Automation](/home-assistant/integrations/zha/) 集成。

[Zigbee2MQTT](https://www.zigbee2mqtt.io/) 是一个流行的替代方案。它作为一个独立的应用程序运行，并通过 MQTT 连接到 Home Assistant，因此它不像 ZHA 那样与 Home Assistant 紧密集成。

本页介绍应使用哪种 Zigbee 适配器、Zigbee 网络的工作原理，以及添加设备时如何避免问题。

## Zigbee 适配器

Zigbee 适配器，也称为 Zigbee 协调器，将你的 Zigbee 网络连接到 Home Assistant。ZHA 支持来自不同制造商的许多 Zigbee 协调器，只要该协调器与 [zigpy](https://github.com/zigpy/zigpy) 库兼容即可。

### 推荐：官方 Home Assistant 硬件

官方 Home Assistant 硬件是 ZHA 的推荐选择。它由 [Open Home Foundation](https://www.openhomefoundation.org) 的商业合作伙伴 Nabu Casa 与 Home Assistant 中负责 Zigbee 的团队共同设计和制造。Zigbee 固件由同一团队维护，针对 ZHA 进行了优化，并支持大型 Zigbee 网络。你可以在 Home Assistant 内部保持其更新。

- [Home Assistant Connect ZBT-2](/home-assistant/connect/zbt-2/)：USB 适配器。如果你正在搭建新的 Zigbee 网络，这就是应该购买的产品。
- Home Assistant Connect ZBT-1：USB 适配器。已停产并被 Connect ZBT-2 取代，但如果你已经拥有一个，仍然完全受支持。
- Home Assistant Yellow：带有内置 Zigbee 无线电的集线器。目前缺货，但如果你已经拥有一个，仍然完全受支持。

{% tip %}
Home Assistant Green 没有内置的 Zigbee 无线电。要在 Green 或任何其他运行 Home Assistant 的计算机上使用 ZHA，请添加一个 Zigbee 适配器，例如 [Home Assistant Connect ZBT-2](/home-assistant/connect/zbt-2/)。
{% endtip %}

要将你的 Connect ZBT-2 放置在家中远离运行 Home Assistant 的系统的其他位置，你可以将其插入 [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/)。Connect AUX-2 随后会通过网络将 Connect ZBT-2 连接到 Home Assistant。请为 Connect AUX-2 使用有线以太网连接。

### 其他经过测试且兼容的 Zigbee 适配器

以下适配器由其他制造商生产。它们不是官方 Home Assistant 硬件，但已知可以与 ZHA 良好配合使用。Home Assistant 不会更新这些适配器上的固件。要保持它们更新，请使用其制造商提供的工具。

- 使用 EZSP 协议的基于 Silicon Labs EmberZNet 的无线电（通过 zigpy 的 [bellows](https://github.com/zigpy/bellows) 库）
  - [ITead SONOFF Zigbee 3.0 USB Dongle Plus Model "ZBDongle-E"（EFR32MG21 变体）](https://itead.cc/product/zigbee-3-0-usb-dongle/)
  - [SMLIGHT SLZB-07](https://smlight.tech/product/slzb-07/)（基于 EFR32MG21 的 USB 加密狗）
- 基于 Texas Instruments 的无线电（通过 zigpy 的 [zigpy-znp](https://github.com/zigpy/zigpy-znp) 库）
  - [刷入 Z-Stack 协调器固件的基于 CC2652P/CC2652R/CC2652RB 的 USB 适配器](https://www.zigbee2mqtt.io/guide/adapters/)
  - [刷入 Z-Stack 协调器固件的基于 CC1352P/CC1352R 的 USB 适配器](https://www.zigbee2mqtt.io/guide/adapters/)
- 基于 dresden elektronik deCONZ 的 Zigbee 无线电（通过 zigpy 的 [zigpy-deconz](https://github.com/zigpy/zigpy-deconz) 库）
  - [dresden elektronik 的 ConBee III（又称 ConBee 3）USB 适配器](https://phoscon.de/conbee3)

### 受支持但不推荐的 Zigbee 适配器

以下硬件受支持，但_不推荐_使用。在可用的情况下，每个部分中都会注明具体型号和详细信息。

{% details "List of hardware that is not recommended" %}

{% caution %}

- _不推荐_通过 **Serial-Proxy-Server**（_也称为 Serial-to-IP 桥接器或 Ser2Net 远程适配器_）经由以下方式运行协调器：
  
  - **Wi-Fi**、
  - **WAN**，或
  - **VPN**

- 协调器需要与其串口接口保持稳定的本地连接，与主机上运行的 Zigbee 网关应用程序之间的通信不能中断。
- 协调器使用的串行协议不具备足够的健壮性、弹性或容错能力来应对不稳定连接上可能出现的数据包丢失和延迟。
{% endcaution %}

**使用 EZSP 协议的基于 Silicon Labs EmberZNet 的旧硬件无线电（通过 zigpy 的 [bellows](https://github.com/zigpy/bellows) 库）**

- [Elelabs Zigbee USB Adapter](https://elelabs.com/products/elelabs-usb-adapter.html)/POPP ZB-Stick
  - 建议升级 [EmberZNet NCP 应用程序固件](https://github.com/Elelabs/elelabs-zigbee-ezsp-utility)
- [Elelabs Zigbee Raspberry Pi Shield](https://elelabs.com/products/elelabs-zigbee-shield.html)
  - 建议升级 [EmberZNet NCP 应用程序固件](https://github.com/Elelabs/elelabs-zigbee-ezsp-utility)
- [ITead Sonoff ZBBridge](https://itead.cc/product/sonoff-zbbridge/)
  - 注意：[对于使用 EZSP 无线电的 ZHA，不推荐使用基于 Wi-Fi 的桥接器](https://github.com/home-assistant/home-assistant.io/issues/17170)。
  - 这些设备首先需要刷入 [Tasmota 固件和 Silabs EmberZNet NCP EZSP UART Host 固件才能用作 Serial-to-IP 适配器](https://www.digiblur.com/2020/07/how-to-use-sonoff-zigbee-bridge-with.html)
- [Nortek GoControl QuickStick Combo Model HUSBZB-1（Z-Wave 和 Zigbee Ember 3581 USB 适配器）](https://www.nortekcontrol.com/products/2gig/husbzb-1-gocontrol-quickstick-combo/)
  - 建议升级 [EmberZNet NCP 应用程序固件](https://github.com/walthowd/husbzb-firmware)
- [Bitron Video/Smabit BV AV2010/10 USB-Stick](https://manuals.smabit.eu/len/av2010_10.html)，搭载 Silicon Labs Ember 3587
- Telegesis ETRX357USB/ETRX357USB-LR/ETRX357USB-LRS+8M
  - 这些设备首先需要[刷入其他 EmberZNet 固件](https://github.com/walthowd/husbzb-firmware)

**基于 Texas Instruments 的旧硬件无线电（通过 zigpy 的 [zigpy-znp](https://github.com/zigpy/zigpy-znp) 库）**

- [刷入 Z-Stack 协调器固件的 CC2538 USB 加密狗、模块或开发板硬件](https://www.zigbee2mqtt.io/information/supported_adapters)
  - 不再推荐，因为它只能运行已弃用（旧版/生命周期终止）的固件。
- [刷入 Z-Stack 协调器固件的 CC2530/CC2531 USB 加密狗、模块或开发板硬件](https://www.zigbee2mqtt.io/information/supported_adapters)
  - 不再推荐，因为它使用已弃用的硬件和非常老旧、生命周期终止的固件。
  - 如果 Zigbee 网络中的设备超过 15-20 个，它将无法正常工作。

**基于 dresden elektronik deCONZ 的旧硬件 Zigbee 无线电（通过 zigpy 的 [zigpy-deconz](https://github.com/zigpy/zigpy-deconz) 库）**

- [dresden elektronik 的 ConBee II（又称 ConBee 2）USB 适配器](https://phoscon.de/conbee2)
- [dresden elektronik 的 RaspBee II（又称 RaspBee 2）Raspberry Pi 扩展板](https://phoscon.de/raspbee2)
- [dresden elektronik 的 ConBee USB 适配器](https://phoscon.de/conbee)
- [dresden elektronik 的 RaspBee Raspberry Pi 扩展板](https://phoscon.de/raspbee)

**基于 Digi XBee Zigbee 的无线电（通过 zigpy 的 [zigpy-xbee](https://github.com/zigpy/zigpy-xbee) 库）**

- [Digi XBee Series 3 (xbee3-24)](https://www.digi.com/products/embedded-systems/digi-xbee/rf-modules/2-4-ghz-rf-modules/xbee3-zigbee-3) 和 [Digi XBee Series S2C](https://www.digi.com/products/embedded-systems/digi-xbee/rf-modules/2-4-ghz-rf-modules/xbee-zigbee) 模块
  - 建议使用 XCTU 将 [XBee Series 3 和 S2C 升级到最新固件](https://www.digi.com/resources/documentation/Digidocs/90002002/Default.htm#Tasks/t_load_zb_firmware.htm)
- [Digi XBee Series 2 (S2)](https://www.digi.com/support/productdetail?pid=3430) 模块
  - 这些设备首先需要[刷入 Zigbee Coordinator API 固件](https://www.digi.com/support/productdetail?pid=3430)

**基于 ZiGate 的无线电（通过 zigpy 的 [zigpy-zigate](https://github.com/zigpy/zigpy-zigate) 库，且需要 3.1d 或更高版本的固件）**

- [ZiGate USB](https://zigate.fr/produit/zigate-usb/)
- [ZiGate USB-DIN](https://zigate.fr/produit/zigatev2-usb-din/)
- [PiZiGate（ZiGate Raspberry Pi 模块）](https://zigate.fr/produit/pizigatev2/)
- [ZiGate-Ethernet（用于 PiZiGate 的以太网网关板）](https://zigate.fr/produit/zigate-ethernet/)
- [ZiGate + WiFi Pack](https://zigate.fr/produit/zigatev2-pack-wifi/)

{% enddetails %}

## Zigbee 网络的工作原理

- 一个 Zigbee 网络只能有一个 Zigbee 协调器。
- Zigbee 协调器可以连接多个 **Zigbee 路由设备**或 **Zigbee 终端设备**。
- 每个 Zigbee 路由设备都可以连接多个 **Zigbee 终端设备**。
- 一个 Zigbee 设备只能连接到一个 Zigbee 网络。
- Zigbee 网络在很大程度上依赖于拥有多个 [Zigbee 路由设备](#using-router-devices-to-add-more-devices)来扩大覆盖范围并增加设备容量。
- 路由设备帮助将消息传递给 Zigbee 网络中附近的其他设备，因此可以改善范围并增加你可以添加的设备数量。

### 使用路由设备添加更多设备

大多数由市电供电的设备，例如 Zigbee 网络中许多持续供电的墙壁插座或灯泡，会自动充当 Zigbee 路由设备（有时也称为 Zigbee“信号中继器”或“范围扩展器”）。

由于 Zigbee 需要使用[无线网状网络](https://en.wikipedia.org/wiki/Wireless_mesh_network)才能有效工作，你需要添加 Zigbee 路由设备来增加 Zigbee 网络中可以使用的 Zigbee 设备数量，包括可添加设备的总数以及网络的总范围和覆盖范围。某些 Zigbee 路由设备在路由和中继 Zigbee 信号和消息方面比其他一些设备做得好得多。你不应该搭建一个 Zigbee 路由设备（例如灯泡）经常断电的环境。Zigbee 路由设备应始终保持可用。

所有 Zigbee 协调器固件都只允许你直接连接一定数量的设备。设置此限制有两个原因：首先，避免使 Zigbee 协调器过载；其次，促使你的 Zigbee 网络尽快开始使用“[网状网络](https://en.wikipedia.org/wiki/Mesh_networking)”拓扑，而不仅仅是“[星型网络](https://en.wikipedia.org/wiki/Star_network)”拓扑。

一个 Zigbee 网络上可以拥有的 Zigbee 设备总数取决于几个因素。Zigbee 协调器硬件及其固件只在拥有大量设备的 Zigbee 网络中起较大作用。更重要的是直接连接的设备（“直接子设备”）数量与连接到你的 Zigbee 协调器的路由器数量之比。ZHA {% term integration %} 所依赖的 Zigpy 库的上限是 32 个直接子设备，但你仍然可以通过 Zigbee 路由设备的路由间接连接数百个 Zigbee 设备。

在这个理论示例中，一个基于 CC2652 的 Zigbee 协调器拥有三个 CC2530 Zigbee 路由设备，总限制为 77 个设备：

- 协调器：32 个 Zigbee 终端设备 - 3 个路由器 = 29
- 路由器一：+ 16 个设备
- 路由器二：+ 16 个设备
- 路由器三：+ 16 个设备
- 设备总限制 = **77 个设备**

在实践中，你可能需要添加比此示例多得多的 Zigbee 路由设备，才能将网络的覆盖范围扩展到足以容纳这么多设备。

### 关于 Zigbee 信道

Zigbee 规范标准将 2.4&nbsp;GHz ISM 无线电频段划分为 16 个 Zigbee 信道（即 Zigbee 的不同无线电频率）。为了使所有 Zigbee 设备能够相互通信，它们必须支持与 Zigbee 协调器上为其 Zigbee 网络设置的相同 Zigbee 信道（即 Zigbee 无线电频率）。并非所有 Zigbee 设备都支持所有 Zigbee 信道。信道支持通常取决于硬件和固件的使用年限，以及设备的功率等级。

一般建议仅使用信道 15、20 或 25，以避免与 Zigbee 设备的互操作性问题。这不仅是因为在其他信道上 Wi-Fi 网络对 Zigbee 网络造成过多干扰的可能性更大，还因为并非所有 Zigbee 设备都支持所有信道。

要更改 Zigbee 网络的信道，请参阅[定义要使用的 Zigbee 信道](/home-assistant/integrations/zha/#defining-the-zigbee-channel-to-use)。

## Zigbee 术语

- **Zigbee 网络**：由使用低带宽通信协议的低功耗数字无线电设备组成的网状网络。
- **Zigbee 协调器**：一种硬件无线电适配器（通常是 USB 加密狗），直接插入运行 Home Assistant 安装的同一台计算机。
- **Zigbee 路由设备**：始终由市电（AC）供电的硬件设备，例如插座或风扇。
- **Zigbee 终端设备**：通常由电池（DC）供电的硬件设备，例如遥控器或运动传感器。
- **Zigbee Green Power 设备**：没有电池、依靠按钮按压或周围环境的能量自供电的硬件设备，例如某些灯开关。
- **Zigbee 组**：两个或更多相同类型 Zigbee 设备的集合，不同于 Home Assistant 的[分组](/home-assistant/integrations/group/)。

## 故障排除

有关如何避免干扰并改善 Zigbee 网络范围的信息，请参阅 [Zigbee 干扰避免和网络范围/覆盖优化](/home-assistant/integrations/zha/#zigbee-interference-avoidance-and-network-rangecoverage-optimization)。

### 避免配对/连接困难的最佳实践

如果你在配对设备时遇到问题，请确认你遵循了避免配对/连接问题的最佳实践：

1. 减少网络干扰：
    - 检查你的设置和环境是否已优化以避免干扰。
    - 干扰避免本身就是一个极其重要的主题。请查看 [Zigbee 干扰避免和网络范围/覆盖优化](/home-assistant/integrations/zha/#zigbee-interference-avoidance-and-network-rangecoverage-optimization)中的提示。
2. 加强你的网络：
    - 检查你是否有足够的 Zigbee 路由设备（Zigbee 信号中继器或范围扩展器）。
    - 如果你没有任何路由设备，你应该添加额外的市电供电设备来充当 Zigbee 路由器。
    - 力求先添加市电供电设备，再添加电池供电设备。
      - “薄弱”的 Zigbee 网状网络可能会阻止某些设备被配对（例如设备距离 Zigbee 路由器或协调器太远）。
    - 还需要 Zigbee 路由设备来增加可以连接到你的 Zigbee 网状网络的最大设备数量。
    - 某些 Zigbee 设备与所有品牌的 Zigbee 路由设备并非完全兼容。
      - 已知 Xiaomi/Aqara 设备无法与来自 Centralite、General Electrics、Iris、Ledvance/OSRAM、LIGHTIFY/Sylvania、Orvibo、PEQ、Securifi 和 SmartThings/Samsung 的 Zigbee 路由设备配合使用。
    - 使用市电供电的 IKEA 和 Nue/3A Home 设备，或基于 Texas Instruments CC253x/CC26x2 和 XBee Series 2/3 Zigbee 无线电的专用 DIY 路由设备，通常可以获得更好的效果。
3. 规划你的配对：
    - 尽量在你打算使用 Zigbee 设备的位置进行配对：
      - 如果你打算之后移动其位置，请避免在 Zigbee 协调器旁边配对。
      - 在协调器旁边配对设备之后再移动它，可能导致连接质量下降。
    - 如果你要添加的设备之前已配对到另一个网络，你可能需要手动将其恢复出厂设置才能添加/配对。
    - 已知某些电池供电的 Zigbee 设备在电池电压较低时会出现配对问题。
      - 有人报告称，更换新收到的 Xiaomi/Aqara 设备的电池解决了配对问题。
4. 保持耐心：
    - 某些 Zigbee 设备的配对可能需要多次或反复尝试。
    - 某些设备（例如来自 Xiaomi/Aqara 的设备）可能不完全符合 Zigbee 标准，因此可能需要在 10-20 分钟或更长时间内进行多次配对尝试。
