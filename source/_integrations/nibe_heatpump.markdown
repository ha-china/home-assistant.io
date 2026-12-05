---
description: 将 Nibe 热泵集成到 Home Assistant 的说明。
ha_release: '2022.10'
ha_domain: nibe_heatpump
---

**Nibe Heat Pump** {% term integration %} 集成允许您在 Home Assistant 中控制和监控 [Nibe 热泵](https://www.nibe.eu/en-eu/products/heat-pumps)。

支持的设备：

- F1145/F1245
- F1155/F1255
- S1155/S1255
- F1345
- F1355
- S2125
- S320/S325
- S330/S332
- F370
- F372
- F470
- F730
- S735
- F750
- S1156
- S1255
- S1256
- SMO40
- SMOS40
- VVM225/VVM320/VVM325
- VVM310/VVM500

{% include integrations/config_flow.md %}

## 连接方式

要与热泵通信，根据硬件的不同，有几种不同的连接方式可供选择。目前支持以下方式。

- [连接方式](#connection-methods)
  - [使用 NibeGw 的 UDP 网关](#udp-gateway-using-nibegw)
    - [ESPHome](#esphome)
    - [Arduino](#arduino)
    - [Raspberry Pi / Linux](#raspberry-pi--linux)
  - [Modbus 连接](#modbus-connection)
    - [TCP/IP](#tcpip)
    - [RCU](#rcu)

### 使用 NibeGw 的 UDP 网关

热泵提供一个 RS485 接口用于与扩展设备通信。通过模拟 Nibe MODBUS40 附件，可以使用该接口与热泵通信。

由于当附件无响应时热泵会进入错误状态，因此运行网关软件的专用硬件是更好的选择。

可以使用带有 RS485 扩展板的 Raspberry Pi、支持 RS485 的 Arduino 或带有 RS485 转换器的 ESP32 来搭建。

#### ESPHome

基于 ESPHome 的硬件解决方案也能很好地工作，并且可以很好地集成到 Home Assistant 中。

- [主页](https://github.com/elupus/esphome-nibe)

#### Arduino

OpenHAB 社区已经使用 Arduino uno + RS485 和以太网扩展板测试了基于 Arduino 的解决方案。ProDiNo NetBoards 也受支持。ProDiNo 板载以太网和 RS-485 端口。

- [OpenHAB 文档](https://www.openhab.org/addons/bindings/nibeheatpump/#arduino)
- [OpenHAB Contrib 中的源代码](https://github.com/openhab/openhab-addons/tree/main/bundles/org.openhab.binding.nibeheatpump/contrib/NibeGW/Arduino/NibeGW)

#### Raspberry Pi / Linux

还有一个用于运行 Nibe Gateway 软件的标准 Linux 应用程序。

- [OpenHAB 文档](https://www.openhab.org/addons/bindings/nibeheatpump/#raspberry-pi-or-other-linux-unix-based-boards)
- [OpenHAB Contrib 中的源代码](https://github.com/openhab/openhab-addons/tree/main/bundles/org.openhab.binding.nibeheatpump/contrib/NibeGW/RasPi)

#### 创建 LOG.SET 文件

当您使用 NibeGW 连接方式时，热泵会主动发送 `LOG.SET` 文件中列出的寄存器。Home Assistant 会轮询所有其他寄存器。要为您已启用的实体（entity）创建 `LOG.SET` 文件：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，然后选择 **Nibe Heat Pump**。
2. 选择 **Configure** 并下载 `LOG.SET`。
3. 将该文件复制到 U 盘，并在热泵的 USB 菜单中加载它。

热泵只发送文件中的前 20 个寄存器。一个 32 位寄存器算作两个。Home Assistant 会将只读寄存器放在前面，并轮询其余寄存器。

### Modbus 连接

Home Assistant 支持通过 TCP 或类似 RCU 的连接方式，基于 Modbus 连接 Nibe 热泵。在 Home Assistant 中连接热泵时，必须指定 Modbus 连接字符串。

{% note %}
此集成需要通过 Modbus 进行写访问。请确保热泵上的 Modbus 已配置为允许写入。
{% endnote %}

#### TCP/IP

较新的 S 系列热泵提供内置的 TCP Modbus 服务器，可用于与热泵通信。要启用此集成的支持，热泵必须连接到您的本地网络，并且必须启用网络（5.2 - Network settings）和 Modbus（7.5.9 - Modbus TCP/IP）。有关热泵中 Modbus 支持的更多详细信息，请参阅 Nibe 文档 [M12676EN](https://www.nibe.eu/download/18.3db69dc1795e0d992c5722/1622634529178/Modbus%20S-series%20EN%20M12676EN-1.pdf)。

- `tcp://[IP OR HOSTNAME]`
- `tcp://[IP OR HOSTNAME]:502`

#### RCU

如果您的系统配备了 MODBUS40 附件，则可以使用它来控制热泵。要将 Home Assistant 连接到 MODBUS40 附件，需要一个 RS485 USB 适配器，它可以本地连接到您的 Home Assistant 系统，也可以连接到单独的计算机并通过 [ser2net](https://linux.die.net/man/8/ser2net) 暴露。

- `serial://[DEVICE PATH]` 用于直接本地连接
- `rfc2217://[IP OR HOSTNAME]:[PORT]` 用于 [ser2net](https://linux.die.net/man/8/ser2net) 类型的代理

{% note %}
目前对基于 RCU 的通信的支持尚未经过测试。
{% endnote %}

## 支持的功能

除了热泵寄存器对应的实体之外，**Nibe Heat Pump** 集成还提供以下实体。

### 图像

- **Heating curve（供暖曲线）**
  - **描述**：显示气候系统的供暖曲线：热泵在每个室外温度下目标达到的供水温度，受最低和最高供水温度限制。当前的室外温度、供水温度和回水温度会标注在曲线上。
  - **适用范围**：每个气候系统，例如 **Heating curve S1**。
  - **备注**：对于需要附件的气候系统，默认禁用。

## 移除集成

此集成遵循标准的集成移除流程。在 Home Assistant 中无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}

移除集成后，如果没有其他用途，您可以关闭热泵上为此设置的功能：

- **Modbus 连接**：在热泵上关闭 Modbus TCP/IP（S 系列热泵的菜单 7.5.9）。
- **NibeGW**：如果您同时移除了 NibeGW 设备，请在热泵设置中关闭 MODBUS40 附件，否则热泵会因缺少附件而发出警报。
