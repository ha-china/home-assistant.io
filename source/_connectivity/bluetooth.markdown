---
title: "蓝牙"
connectivity: bluetooth
description: "蓝牙是一种短距离无线技术。传感器、门锁和植物监测仪通常使用其低功耗版本——低功耗蓝牙（Bluetooth Low Energy）。"
related:
  - docs: /integrations/bluetooth/
    title: 蓝牙集成
  - url: https://esphome.io/projects/?type=bluetooth
    title: ESPHome 蓝牙代理项目
  - url: https://esphome.io/components/bluetooth_proxy/
    title: ESPHome 蓝牙代理组件
---

蓝牙是一种短距离无线技术。许多智能家居设备，例如传感器、门锁和植物监测仪，都使用低功耗蓝牙（Bluetooth Low Energy，BLE）。这种版本的蓝牙功耗极低，因此电池供电的设备可以长时间运行。

Home Assistant 支持低功耗蓝牙设备。不支持蓝牙经典（Bluetooth Classic）和蓝牙 LE 音频（Bluetooth LE Audio）设备，例如扬声器和耳机。

Home Assistant 通过连接到运行 Home Assistant 的系统的[蓝牙适配器](#bluetooth-adapters)，或通过网络中的[蓝牙代理](#bluetooth-proxies)接收蓝牙信号。[蓝牙](/home-assistant/integrations/bluetooth/){% term integration %}会对它们进行管理。在附近发现的兼容设备会显示在 {% my integrations title="**Settings** > **Devices & services**" %} 中。

本页面介绍了连接蓝牙设备的各种方式，以及如何检查和改善您的蓝牙连接。

## 连接蓝牙设备的方式

### 蓝牙代理

蓝牙代理是放置在家中其他位置的小型设备。它接收附近设备的蓝牙信号，并通过 Wi-Fi 或以太网将信号转发给 Home Assistant。由于蓝牙本身的覆盖范围较短，您可以添加多个代理来扩展蓝牙在各个房间和楼层的覆盖范围。当 Home Assistant 连接到某个设备时，它会自动选择信号最好的代理。

与直接连接到系统的适配器相比，推荐使用蓝牙代理，因为您可以将代理放置在靠近想要控制的设备的位置。

- [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/) 无需刷机或配置即可作为蓝牙代理使用。将其添加到 Home Assistant 后，它就会开始发现您家周围的蓝牙设备。
- 运行 ESPHome 的 ESP32 设备可以作为蓝牙代理。对于某些设备，有现成的蓝牙代理项目，可以直接从浏览器安装。要查看可用项目，请参阅 [ESPHome 蓝牙代理项目](https://esphome.io/projects/?type=bluetooth)。
- 一些 Shelly 和 SMLIGHT 设备也可以作为蓝牙代理。它们只能监听[广播](#advertisement)，无法与设备建立[连接](#connection)。因此不推荐使用它们。

有关每种代理类型支持的功能，请参阅[远程适配器（蓝牙代理）](#remote-adapters-bluetooth-proxies)。

### 蓝牙适配器

蓝牙适配器是直接连接到运行 Home Assistant 的系统的蓝牙硬件，例如内置无线电、USB 加密狗或蓝牙卡。

如果您使用本地适配器，建议使用 Home Assistant Operating System，因为它包含针对其他操作系统中未解决问题的蓝牙补丁。有关要求，请参阅 [Linux 系统要求](/home-assistant/integrations/bluetooth/#requirements-for-linux-systems)。有关已知可用的适配器以及不受支持的适配器，请参阅[安装 USB 蓝牙适配器](#installing-a-usb-bluetooth-adapter)。

## 查看您的蓝牙适配器和代理

您可以在 **Bluetooth** 配置面板中集中查看所有蓝牙适配器和代理。本地适配器和代理统称为扫描器（scanner），因为它们都为 Home Assistant 接收蓝牙信号。

1. 前往 {% my config_bluetooth title="**Settings** > **Connectivity** > **Bluetooth**" %}。
   - 顶部的状态摘要会显示当前有多少个蓝牙连接处于活动状态。
2. 在 **My network** 下，您可以查看蓝牙设置的概览，分为适配器、连接和广播。
   - 要打开网络图，请选择 **Show map**。该图显示您的蓝牙设备如何通过扫描器连接到 Home Assistant。图例可区分 Home Assistant、扫描器、已知设备和未知设备。选择一个设备可以高亮显示其连接，或使用搜索框查找特定设备。
3. 要查看扫描器，请选择 **Adapters**。对于每个扫描器，您可以看到其名称、区域、状态和功能。
   - 要更改特定扫描器的设置，请选择其旁边的 {% icon "mdi:cog-outline" %} 齿轮图标。对于蓝牙代理，这会打开提供它的集成（integration）的选项，例如 ESPHome。详情请参阅[配置选项](/home-assistant/integrations/bluetooth/#configuration-options)。
   - 要查看更多详情，请选择一个扫描器以打开其设备页面。

## 安装 USB 蓝牙适配器

某些系统可能不带蓝牙，需要 USB 适配器。首次安装适配器时，可能需要多次重启才能完全识别设备。

如果遇到蓝牙连接不稳定的情况，在蓝牙适配器和 Home Assistant 服务器之间安装一根短的 USB 延长线可能会提高可靠性。

在开发和测试中，此蓝牙集成的开发者主要使用 [Feasycom FSC-BP119](https://www.feasycom.com/datasheet/fsc-bp119.pdf)（CSR8510A10）📶。

### 已知可用的高性能适配器

#### 基于 Cambridge Silicon Radio（CSR）的适配器

- ANNE PRO CSR 4.0（CSR8510A10）
- Avantree BTDG-40S（CSR8510A10）
- DIGITUS DN-30210-1（CSR8510A10）
- Enbiawit BT403（CSR8510A10）
- Feasycom FSC-BP119（CSR8510A10）📶
- Gold Touch E-USB-BT4（CSR8510A10）
- HIDEEZ BT0015-01（CSR8510A10）
- Maxesla CSR 4.0（CSR8510A10）
- Nuu You BT40（CSR8510A10）
- ORICO BTA-403（CSR8510A10）
- ORICO BTA-409（CSR8510A10）
- Panda Wireless PBU40（CSR8510A10）
- PlanexCOMM BT-Micro4（CSR8510A10）
- QGOO BT-06A（CSR8510A10）
- ROCKETEK BT4Y（CSR8510A10）
- SABRENT BT-UB40（CSR8510A10）
- Sena UD100-G03（CSR8510A10）📶
- StarTech USBBT1EDR4（CSR8510A10）
- Techkey PBT06H（CSR8510A10）
- TRENDnet TBW-106UB（CSR8510A10）
- TRENDnet TBW-107UB（CSR8510A10）
- UGREEN CM109（CSR8510A10）
- Warmstor WBT-AD01（CSR8510A10）
- WAVLINK WL-BT4001（CSR8510A10）

📶 表示带外置天线

这些适配器中的大多数可以同时保持五（5）个连接。

这些适配器通常提供最快的连接速度，并且不需要额外的驱动程序或补丁文件。

#### 基于 Broadcom（BCM）的适配器

{% warning %}
这些适配器可能需要 <a href="https://github.com/winterheart/broadcom-bt-firmware">https://github.com/winterheart/broadcom-bt-firmware</a> 提供的额外补丁文件才能稳定运行。

目前在使用 Home Assistant Operating System 时，没有受支持的方法来安装这些补丁文件。
{% endwarning %}

{% details "Broadcom (BCM) based adapters" %}

- ASUS USB-BT400（BCM20702A0）
- Cable Matters 604002-BLK（BCM20702A0）
- GMYLE 3340（BCM20702A0）
- IOGEAR GBU521W6（BCM20702A0）
- INSIGNIA NS-PCY5BMA（BCM20702A0）
- Kinivo BTD-400（BCM20702A0）
- LM Technologies LM506（BCM20702A1）
- LM Technologies LM1010（BCM20702A0）📶
- Plugable USB-BT4LE（BCM20702A0）
- SoundBot SB342（BCM20702A0）
- StarTech USBBT2EDR4（BCM20702A0）
- Targus ACB10US1（BCM20702A0）

{% enddetails %}

📶 表示带外置天线

这些适配器中的大多数可以同时保持七（7）个连接。

#### 基于 Cypress 的适配器

- Raspberry Pi 3B+（CYW43455）
- Raspberry Pi 4B（CYW43455）

这些适配器通过 UART 总线连接，这可能会限制其性能。

#### 高性能的判定方法

性能主要由芯片和适配器的 Linux 驱动程序共同决定。一些使用相同芯片的厂商性能不佳，被列为不受支持。

适配器要被标记为高性能，必须满足以下要求：

- 在大约 1 秒或更短时间内建立连接
- 每秒至少处理来自一个设备的广播且不丢失数据
- 95% 的连接尝试在两次内成功
- 在 Home Assistant 2022.11.1 或更高版本以及 Home Assistant Operating System 9.3 或更高版本下满足上述要求
- 必须能够同时保持五（5）个连接

性能测试使用了以下硬件：

- 在 BlueZ 缓存 GATT 服务后，与 Nanoleaf A19 灯泡 NL45-0800 的活动连接
- 来自 Oral-B iO Series 8 的广播
- 仅限外置适配器：运行 Home Assistant Operating System 9.3 的 Home Assistant Blue，并使用 USB 延长线。

### 已知可用的适配器

{% note %}
已知可用的适配器列表列出了不满足高性能要求但通常可以工作的适配器。这些适配器的性能差异很大，建立连接可能需要长达三十秒或更长时间。这些适配器也可能会漏掉一些广播，例如按键或温度更新。
{% endnote %}

#### Realtek RTL8761BU 适配器

{% warning %}
这些适配器没有复位引脚。当它们停止响应时，目前内核无法自动将其复位，可能需要物理拔出并重新插入才能恢复工作。
{% endwarning %}

{% details "Realtek RTL8761BU adapters" %}

- ASUS USB-BT500（RTL8761BU）
- Avantree DG45（RTL8761BU）
- COMCAST CF-B03（RTL8761BU）
- COMCAST CF-B05（RTL8761BU）📶
- EDUP LOVE EP-B3536（RTL8761BU）📶
- ISEKIE KW-B3519（RTL8761BU）
- Maxuni BT-501（RTL8761BU）
- MPOW BH45A（RTL8761BU）
- Plugable USB-BT5（RTL8761BU）
- StarTech USBA-BLUETOOTH-V5-C2（RTL8761BU）
- SUMEE BT501（RTL8761BU）
- UGREEN CM390（RTL8761BU）
- XDO BT802（RTL8761BU）📶
- ZEXMTE BT-505（RTL8761BU）📶
- ZEXMTE BT-DG54（RTL8761BU）📶
- ZEXMTE Z01（RTL8761BU）📶
- ZETSAGE BH451A（RTL8761BU）📶

{% enddetails %}

📶 表示带外置天线

#### 其他适配器

- UGREEN CM749（Barrot 芯片，USB ID `33fa:0010`）📶

📶 表示带外置天线

### 不受支持的适配器

{% details "Unsupported adapters" %}

- Alfa AWUS036EACS（RTL8821CU）- 频繁的连接失败和掉线
- BASEUS BR8651A01 BA04 - 广播掉线
- Belkin F8T003 ver 2. - 无法成功设置和添加
- Bluegiga BLED112 - 尚无适用于 USB ID `2458:0001` 的驱动程序
- EDIMAX EW-7611ULB（RTL8723BU）- 频繁的连接失败和掉线
- EDUP EP-AC1661（RTL8821CU）- 频繁的连接失败和掉线
- eppfun AK3040G（ATS2851）- 尚无适用于 USB ID `10d7:b012` 的驱动程序
- eppfun AK3040A（ATS2851）- 尚无适用于 USB ID `10d7:b012` 的驱动程序
- KOAMTAC KBD 401G（CSR8510A10）- 适配器不稳定且掉线
- TRIPP-LITE CU885A/U261-001-BT4（CSR8510A10）- 适配器不稳定且掉线
- QUMOX Bluetooth 5.0（Barrot 8041A02）- 没有可用的驱动程序
- UGREEEN CM591（ATS2851）- 尚无适用于 USB ID `10d7:b012` 的驱动程序
- tp-link UB400（CSR4）- 活动连接频繁失败
- tp-link UB500（RTL8761BU）- 活动连接频繁失败
- USB ID 为 `0a12:0001` 的 CSR 4.0 克隆产品 - 不可恢复的驱动程序故障：这些克隆产品在插入时通常会在系统日志中显示类似 `CSR: Unbranded CSR clone detected; adding workarounds and force-suspending once...` 的消息。
  - 多个标有 CSR 4.0 的无品牌适配器
  - 5 CORE CSR 4.0

{% enddetails %}

📶 表示带外置天线

## 多个适配器

蓝牙集成采用自动故障转移和连接路径逻辑来实现高可用性。

对多个本地蓝牙适配器的支持仅在 Linux 系统上可用。请将适配器彼此放置得足够远，以减少干扰。

以下添加多个适配器的方法已知可行：

- [远程适配器（蓝牙代理）](#remote-adapters-bluetooth-proxies)
- 长 USB 延长线
- USB-Ethernet 延长器
- [USB/IP](https://usbip.sourceforge.net/)

遵循[库作者最佳实践](https://contributors.home-assistant.io/core/integrations/bluetooth/#best-practices)的集成将通过信号最好的适配器自动连接，并在某个适配器不可用时故障转移到其他活动适配器。

## 扫描模式

每个蓝牙适配器都可以配置为使用三种扫描模式之一。对于大多数设置，推荐使用 **Auto**。要更改它，请按照[配置选项](/home-assistant/integrations/bluetooth/#configuration-options)中的步骤操作。这也适用于 ESPHome 和 Shelly 蓝牙代理，它们具有相同的扫描模式。Shelly 代理还有一个 **Disabled** 模式，用于关闭蓝牙扫描器。

- **Auto**：大部分时间被动监听，仅在设备或集成需要更多详细信息时短暂切换到主动扫描。与持续主动扫描相比，这可以节省蓝牙设备上约 95% 到 96% 的与扫描相关的电池消耗，同时仍能快速发现设备和更新。
- **Active**：持续向设备请求完整信息。更新最快，但会消耗您周围设备更多的电量。
- **Passive**：仅监听，从不向设备请求额外信息。对您的设备耗电最少，但某些细节可能会缺失，因为一些集成需要主动扫描才能工作。

Auto 和 Passive 都需要支持被动扫描的适配器。在 Linux 上，这需要 BlueZ 5.63 或更高版本并启用实验性功能（Home Assistant Operating System 9.4 及更高版本可用）。在不支持被动扫描的适配器上，Auto 会自动回退到 Active。

## 远程适配器（蓝牙代理）

蓝牙集成支持从外部适配器接收不需要活动连接的设备和传感器的广播数据，以及建立活动连接。远程扫描器的数量仅受主机系统性能的限制。

在许多情况下，蓝牙代理比直接连接的适配器或卡更好，因为 Linux 内核更新曾破坏过蓝牙功能，而且对于较新的适配器，Linux 上的蓝牙驱动程序支持通常落后于其他操作系统。对于虚拟化其实例的用户来说，蓝牙代理尤其有吸引力，因为 USB 直通可能会带来额外的问题。

添加多个远程适配器以增加范围或可用连接槽位时，请将它们彼此分开足够远，以避免相互干扰。

在蓝牙代理的开发和测试中，Home Assistant 蓝牙集成团队主要使用 [Olimex ESP32-POE-ISO-EA](https://www.olimex.com/Products/IoT/ESP32/ESP32-POE-ISO/open-source-hardware) 以及 [Olimex BOX-ESP32-POE-ISO-EA-F](https://www.olimex.com/Products/IoT/ESP32/BOX-ESP32-POE-ISO/)。这些设备与 [ESPHome 现成项目](https://esphome.io/projects/)兼容。

{% tip %}
- 与标准的非 `EA` 型号相比，`-EA` 版本具有明显更好的射频性能。
- 如果 `ESP32-POE-ISO-EA` 缺货，`ESP32-POE-ISO-EA-IND` 是一个不错的替代品。
- **不推荐**使用 `ESP32-POE-ISO-WROVER-EA` 型号，因为它使用不同的引脚配置，与 ESPHome 现成项目不兼容。
{% endtip %}

支持以下远程适配器：

- [ESPHome](https://esphome.io/projects/?type=bluetooth)
  - 蓝牙广播监听：固件为 2022.8.2 或更高版本的 ESPHome ESP32 设备
  - 蓝牙广播打包：固件为 2023.6.0 或更高版本的 ESPHome ESP32 设备
  - 单个活动连接：固件为 2022.9.3 或更高版本的 ESPHome ESP32 设备
  - 多个活动连接：固件为 2022.11.0 或更高版本的 ESPHome ESP32 设备
- [Shelly](/home-assistant/integrations/shelly/)
  - 蓝牙广播监听：Shelly Gen2+ 设备
  - 蓝牙广播打包：Shelly Gen2+ 设备
  - 单个活动连接：不支持
  - 多个活动连接：不支持
- [SMLIGHT](/home-assistant/integrations/smlight/)
  - 蓝牙广播监听：SMLIGHT SLZB-U 设备
  - 蓝牙广播打包：SMLIGHT SLZB-U 设备
  - 单个活动连接：不支持
  - 多个活动连接：不支持

蓝牙广播打包可减少 Home Assistant 与代理之间的流量，显著提升性能，并减少共享无线电的设备上蓝牙和 WiFi 争夺空中时间的时间。

在 ESPHome ESP32 设备上，[活动连接](#connection)默认开启。要关闭它们，请使用[蓝牙代理组件](https://esphome.io/components/bluetooth_proxy/#configuration)的 `active` 选项。

## 故障排除
### 广播监视器

配置好 Bluetooth 后，{% my bluetooth_advertisement_monitor %} 允许您查看范围内正在广播的设备。

### 连接监视器

配置好 Bluetooth 后，{% my bluetooth_connection_monitor %} 允许您查看当前已连接的设备。

### 改善连接时间

连接时间和性能在很大程度上取决于 Bluetooth 适配器以及干扰情况。

{% warning %}
当切换到性能更好的适配器时，请禁用旧的、性能较差的适配器。建立连接时会考虑最佳信号和可用的连接槽位，性能将受限于信号最佳、能到达远程设备的性能最差的适配器。
{% endwarning %}

以下适配器按性能从最好到最差排列：

- 运行 ESPHome 2023.6.0 或更高版本、并使用[被动扫描](https://esphome.io/components/esp32_ble_tracker/#configuration-variables)的[以太网连接的 Bluetooth 代理](#remote-adapters-bluetooth-proxies)
- 使用[被动扫描](#scanning-modes)的[USB 高性能适配器](#known-working-high-performance-adapters)
- 运行 ESPHome 2023.6.0 或更高版本、并使用[被动扫描](https://esphome.io/components/esp32_ble_tracker/#configuration-variables)的[Wi-Fi 连接的 Bluetooth 代理](#remote-adapters-bluetooth-proxies)
- 运行 ESPHome 2023.6.0 或更高版本、并使用[主动扫描](https://esphome.io/components/esp32_ble_tracker/#configuration-variables)的[以太网连接的 Bluetooth 代理](#remote-adapters-bluetooth-proxies)
- 使用主动扫描的[USB 高性能适配器](#known-working-high-performance-adapters)
- 运行 ESPHome 2023.6.0 或更高版本、并使用[主动扫描](https://esphome.io/components/esp32_ble_tracker/#configuration-variables)的[Wi-Fi 连接的 Bluetooth 代理](#remote-adapters-bluetooth-proxies)
- 使用[被动扫描](#scanning-modes)的[板载高性能适配器](#cypress-based-adapters)
- 使用主动扫描的[板载高性能适配器](#cypress-based-adapters)
- 使用[被动扫描](#scanning-modes)的[已知可正常工作的适配器](#known-working-adapters)
- 使用主动扫描的[已知可正常工作的适配器](#known-working-adapters)

### Bluetooth 与其他设备的干扰

无线电的干扰源可能导致传输/接收丢失或连接问题，其症状表现为发送和接收 Bluetooth 消息时出现错误/失败，从而造成性能显著下降。以下是一些基本但至关重要的技巧，可帮助您获得一个良好的设置起点，以实现更好的信号质量、覆盖范围和更远的传输距离。

遵循以下所有优化技巧，应能显著改善您的 Bluetooth 无线电适配器的接收效果。以下见解描述了如何规避低功耗 2.4 GHz 数字无线电的已知局限。它可以解决或避免许多由干扰或 Bluetooth 无线电适配器/设备放置不当引起的已知问题。

计算机、外围设备和设备会产生[电磁干扰（也称为 EMI/EMI/RMI）](https://en.wikipedia.org/wiki/Electromagnetic_interference)，这会干扰 2.4 GHz 无线电频段上的信号传输，并降低与您的 Bluetooth 适配器/设备的无线通信质量。

例如，未屏蔽的 USB 3 端口及其线缆是出了名的会影响 2.4 GHz 无线电接收。请使用一根足够长的、屏蔽良好的 USB 延长线，将您的 Bluetooth 适配器尽可能远离任何潜在的 EMI/EMI/RMI 干扰源。

#### 应能改善大多数 Bluetooth 设置的简单措施以及常见的干扰根源

- Bluetooth 适配器硬件：
  - 旧款/过时的 Bluetooth 适配器硬件性能不佳，或 Bluetooth 适配器天线质量差：
    - 购买并使用基于较新/现代芯片硬件的受支持 Bluetooth USB 适配器。
      - 考虑使用带有外置天线的 Bluetooth 适配器。
      - 较旧的适配器虽然可能可以使用，但它们可能硬件过时或固件陈旧，从而无法可靠运行。
  - Bluetooth 适配器上的固件质量差或过时：
    - 将 Bluetooth 适配器上的 Bluetooth 芯片固件更新到最新版本。如果制造商或芯片厂商提供了固件，更新固件通常很简单。
- Bluetooth 适配器对射频干扰（RFI）敏感，非常容易受到各种类型的 EMI/EMF 干扰：
  - Bluetooth 适配器放置位置不佳，或 Bluetooth 适配器天线方向错误：
    - 使用较长的 USB 延长线，将 Bluetooth 适配器放置在远离干扰和障碍物的位置。
      - 确保 USB 延长线屏蔽良好（较粗的线缆通常具备此特性）。
        - USB 延长线使调整 Bluetooth 适配器/天线的方向更加容易。
    - 尝试不同的物理放置位置和 Bluetooth 适配器或其天线的朝向：
      - Bluetooth 适配器的最佳放置位置是尽可能靠近房屋的中央。
      - 尽量将 Bluetooth 适配器放置在距离墙壁、天花板和地板有一定距离的地方。
      - 尝试调整适配器外置天线（或整个 Bluetooth 适配器）的不同朝向。
  - USB 3.0 端口/计算机/外围设备是造成 RFI/EMI/EMF 干扰的已知元凶。（参见文献 [1](https://www.usb.org/sites/default/files/327216.pdf) 和 [2](https://www.unit3compliance.co.uk/2-4ghz-intra-system-or-self-platform-interference-demonstration/)）。
    - 确保只将 Bluetooth USB 适配器连接到 USB 2.0 端口（而不是 USB 3.x 端口）。
      - 如果您的计算机只有 USB 3.x 端口，则请通过带供电的 USB 2.0 集线器连接适配器：
        - USB 2.0 集线器会将 USB 3.0 转换为 USB 2.0 端口，从而避免 USB 3.0 的 EMF。
          - 使用外置电源的 USB 2.0 集线器可确保满足供电需求。
    - 通过添加全金属外壳/机箱/外罩来屏蔽任何未屏蔽的计算机/外围设备/设备。
      - 单板计算机和 USB 3.x 硬盘尤其被认为是 EMF/EMI/RFI 的来源。
        - 请注意，金属外壳可能会降低内置 Bluetooth 适配器的性能。
      - 此外，对于此类外围设备/设备，也务必使用屏蔽良好的 USB 线缆。
  - 来自 Wi-Fi 路由器、Wi-Fi 接入点或其他设备的 2.4 GHz 射频干扰（RFI）：
    - 虽然 Bluetooth 的设计可以与 Wi-Fi 共存，但 Wi-Fi 较强的信号可能会造成干扰。
      - 为保险起见，尽量将您的 Bluetooth 适配器放置在远离 Wi-Fi 接入点的位置。
    - 将 Bluetooth 适配器远离电源线/电缆、电源和家用电器。

## Bluetooth 术语

本节介绍 Home Assistant 文档中用于描述 Bluetooth 连接的关键术语。

### Bluetooth 适配器

直接连接到运行 Home Assistant 的系统的 Bluetooth 硬件。Home Assistant 通过操作系统与其通信。在 Linux 上，Home Assistant 通过 [D-Bus](https://en.wikipedia.org/wiki/D-Bus) 使用 [BlueZ](http://www.bluez.org/)。要选择适配器，请参阅 [Bluetooth 适配器](#bluetooth-adapters)。

### Bluetooth 代理（远程适配器）

一种独立的联网设备，它接收附近设备的 Bluetooth 信号并将其转发给 Home Assistant。Bluetooth 代理也称为远程适配器。要选择代理，请参阅 [Bluetooth 代理](#bluetooth-proxies)。

### 扫描器

对为 Home Assistant 接收 Bluetooth 信号的任何设备的统称。本地 Bluetooth 适配器和 Bluetooth 代理都是扫描器。在 Home Assistant 中，所有这些都会显示为扫描器。

### 广播

Bluetooth 设备广播的一种小消息，用于宣告自身的存在并共享基本信息，例如传感器读数。读取广播不需要建立连接，因此范围内的任何扫描器都可以接收到它们。

### 连接

Home Assistant 与 Bluetooth 设备之间的活动双向链路，也称为活动连接。有些设备只广播消息，而另一些设备则需要建立连接，Home Assistant 才能从中读取数据或发送命令。要建立连接，Home Assistant 需要一个能够连接到设备的适配器或代理。有些代理只能监听广播，无法连接到设备。

### 扫描模式

扫描器查找 Bluetooth 设备的方式。在**主动**模式下，扫描器会向设备询问更多详细信息，这会消耗这些设备更多的电量。在**被动**模式下，扫描器只进行监听，耗电量最少，但可能会遗漏一些详细信息。**自动**模式在支持的情况下使用被动扫描，不支持时回退到主动扫描。详情请参阅[扫描模式](#scanning-modes)。
