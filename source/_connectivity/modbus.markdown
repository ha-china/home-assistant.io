---
title: "Modbus"
connectivity: modbus
description: "Modbus 是一种通过网络或串行连接交换数据和命令的协议。它常见于太阳能逆变器、热泵和通风设备中。"
related:
  - docs: /integrations/modbus/
    title: Modbus 集成
  - docs: /connectivity/serial/
    title: 关于串行连接
---

[Modbus](https://www.modbus.org/) 是一种通信协议，设备使用它来共享数据并接受命令。它起源于工业设备，现在常见于太阳能逆变器、热泵和通风设备等设备中。Modbus 可以通过有线串行连接（通常是 <abbr title="Recommended Standard 485">RS-485</abbr>）或通过网络工作。Home Assistant 可以从这些设备读取数据并控制它们。

您无需单独设置 Modbus。相反，您需要为您的设备添加{% term integration "integration 集成" %}，并输入 Home Assistant 如何访问其 Modbus 接口。要了解您的设备是否有可用的集成，请在 {% my integrations title="**Settings** > **Devices & services**" %} 中添加集成时搜索您设备的品牌。

本页面介绍了连接 Modbus 设备的各种方式，以及如何设置和检查连接。

## 连接 Modbus 设备的方式

Home Assistant 可以通过网络或串行连接访问设备的 Modbus 接口。

### 通过网络（Modbus TCP）

设备或转换为 Modbus TCP 的 [Modbus 网关](#modbus-gateway) 位于您的网络中。Home Assistant 连接到其网络地址。

{% warning %}
Modbus TCP 不会对客户端进行身份验证，也不会加密流量。任何能够访问 Modbus TCP 端口的其他设备都可以读取数据并写入设备接受的值，而无需经过 Home Assistant。请将您的 Modbus TCP 设备保持在受信任的网络段中。
{% endwarning %}

### 通过串行连接（Modbus RTU）

设备的 <abbr title="Recommended Standard 485">RS-485</abbr> 线缆连接到 Home Assistant 可以访问的串行端口：

- [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/)，其 USB 端口中插入受支持的 USB 转 RS-485 适配器。该适配器作为串行代理端口与 Home Assistant 共享。
- 另一个带有 RS-485 端口的[串行代理](/home-assistant/connectivity/serial/#serial-proxies)。
- 连接到您的 Home Assistant 系统的 [USB 转 RS-485 适配器](/home-assistant/connectivity/serial/#usb-to-serial-adapters)。

[串行设备服务器](/home-assistant/connectivity/serial/#serial-device-servers) 也可以使用，但不推荐。有关连接串行端口的这些方式的详细信息，请参阅[串行](/home-assistant/connectivity/serial/)。

## 设置使用 Modbus 的设备集成

前提条件：

- 您拥有管理员权限。
- 您拥有一台带有 Modbus 接口的设备。
- Home Assistant 可以通过网络或串行连接访问设备的 Modbus 接口。有关连接方式，请参阅[连接 Modbus 设备的方式](#ways-to-connect-a-modbus-device)。

1. 如有需要，请打开设备的 Modbus 接口。
   - 许多设备默认关闭 Modbus TCP。设备的文档或应用程序会说明如何打开 Modbus TCP。一些集成页面也描述了相关步骤，例如 [Fronius](/home-assistant/integrations/fronius/#modbus-tcp)。
2. 为您的设备添加集成，例如 [SolarEdge Modbus](/home-assistant/integrations/solaredge_modbus/) 或 [STIEBEL ELTRON](/home-assistant/integrations/stiebel_eltron/)。
   - 要添加集成，请按照集成文档中的步骤操作。
   - 在设置过程中，输入 Home Assistant 如何访问设备：
     - 对于网络连接，输入主机和端口。使用集成文档中的端口。许多设备使用 `502`，但有些设备使用其他端口。
     - 对于串行连接，选择[串行端口](/home-assistant/connectivity/serial/#serial-port)，并输入[波特率](/home-assistant/connectivity/serial/#baud-rate)。
       - ESPHome 串行代理共享的端口会列在串行端口中。
       - 对于串行设备服务器，选择**手动输入**并输入其 URL。使用 `socket://` URL 时，波特率不会被传递，因此需要在串行设备服务器本身上设置波特率。
   - 一些集成还会要求输入设备的单元 ID。单元 ID 用于标识 Modbus 连接上的设备。一些集成将其称为**设备 ID**，而设备手册通常使用较旧的术语从站 ID。大多数设备使用 `1`。除非多台设备共享同一连接，否则通常可以保留 `1`。在 YAML 中，它是 `device_address`。
   - 结果：您的设备实体将出现在 Home Assistant 中。
3. 可选：要检查连接，请前往 {% my config_modbus title="**Settings** > **Connectivity** > **Modbus**" %}。
   - 有关详细信息，请参阅[查看您的 Modbus 连接](#viewing-your-modbus-connections)。

## 查看您的 Modbus 连接

您可以在 **Modbus** 配置面板中的一个位置查看与 Modbus 设备的连接。该面板列出了您在 YAML 中配置的 Modbus 集线器，以及通过 Modbus 集成连接的集成。例如，[SolarEdge Modbus](/home-assistant/integrations/solaredge_modbus/) 和 [STIEBEL ELTRON](/home-assistant/integrations/stiebel_eltron/) 会被列出。管理自己 Modbus 连接的集成（例如 [Nibe Heat Pump](/home-assistant/integrations/nibe_heatpump/) 和 [NeoPool](/home-assistant/integrations/neopool/)）不会出现在该面板中。

前提条件：

- 您拥有管理员权限。
- 您已设置了通过 Modbus 集成连接的集成，或在 YAML 中配置了 Modbus 集线器。否则，**Connectivity** 下不会显示 **Modbus**。

1. 前往 {% my config_modbus title="**Settings** > **Connectivity** > **Modbus**" %}。
   - 顶部的摘要显示有多少单元（Modbus 设备）位于多少个连接上。
   - 如果尚未打开任何连接，面板会显示 **No Modbus connections**。
   - 要重新加载列表，请选择右上角的**刷新** {% icon "mdi:refresh" %}。
2. 在 **Connections** 下，您可以看到每个连接对应的一个条目。连接是设备或 Modbus 网关的网络地址，或者是串行端口，例如带有 RS-485 总线的端口。一个连接可以访问多个单元，即其背后的 Modbus 设备。面板中使用相同地址或端口的集成共享一个连接。
3. 仍在 **Connections** 下，对于每个连接条目，您可以看到：
   - 网络地址，或串行端口的[设备路径](/home-assistant/connectivity/serial/#device-path)。
   - 连接类型：**TCP**、**UDP** 或 **Serial**。您在 YAML 中配置的集线器也会被标记为 **Configured in YAML**。这样的集线器保持自己的连接，因此同一设备可能会被列出两次。
   - 连接当前是否处于打开状态：
     - 网络连接显示 **Connected** 或 **Not connected**。串行端口显示 **Open** 或 **Closed**。
     - **Connected** 或 **Open**：连接当前处于打开状态。对于串行端口，**Open** 仅表示端口已打开，并不表示设备有响应。
     - **Not connected** 或 **Closed**：连接当前未打开。下次集成从设备读取数据时，连接会再次打开。设备也可能会关闭未使用的连接。
   - 使用该连接的集成，以及它们使用的单元 ID。选择一个集成可前往其设置。您在 YAML 中配置的集线器会显示其名称，且无法被选择。
4. 对于串行连接，要在 **Serial** 面板中查看该端口，请选择 **View this port under Serial**。

## Modbus 术语

[Modbus](https://www.modbus.org/) 是一种用于工业设备的通信协议，例如供暖、通风和太阳能系统中的控制器。设备手册和集成页面使用以下术语。一些手册对同一事物使用较旧或不同的名称。这些名称已在每个术语下列出。

### 连接方式

#### Modbus <abbr title="Transmission Control Protocol">TCP</abbr>

通过网络进行的 Modbus 通信。大多数带有网络接口的设备使用端口 `502`。

#### Modbus <abbr title="Remote Terminal Unit">RTU</abbr>

通过串行连接（通常是 <abbr title="Recommended Standard 485">RS-485</abbr> 总线）进行的 Modbus 通信。数据以二进制形式发送。

#### Modbus RTU over TCP

通过网络原样发送的 Modbus RTU 数据。串行设备服务器或透明模式下的 Modbus 网关会使用它。一些手册将其称为 TCP-RTU。

#### RS-485

大多数 Modbus RTU 设备使用的物理有线连接的电气标准。多台设备可以共享一条 RS-485 总线。

### Home Assistant 与您的设备之间的设备

#### Modbus 网关

将串行总线（例如 RS-485）连接到您的网络的设备。一些手册将其称为桥接器或转换器。Modbus 网关以以下两种方式之一工作：

- 它在 Modbus TCP 和 Modbus RTU 之间进行转换。此时 Home Assistant 使用 Modbus TCP 与网关通信。输入其主机和端口。
- 它原样转发 Modbus RTU 数据，通常称为透明模式。此时 Home Assistant 通过 TCP 向其发送 Modbus RTU。作为串行端口，选择**手动输入**并输入其 `socket://` URL。
  - 这仅适用于提供串行连接的集成，例如 Flexit 和 SolarEdge Modbus。对于仅通过网络连接的集成（例如 Fronius、KACO Modbus 或 STIEBEL ELTRON），请将网关设置为转换模式。YAML 中的 Modbus 集线器则两种模式都支持。

许多网关可以同时支持两种模式。请根据网关上设置的模式来配置连接。

带有自己网络接口的设备（例如提供 Modbus TCP 的逆变器）不是网关。Home Assistant 直接连接到它。

#### 串行设备服务器

一种设备或软件（例如 `ser2net` 或 `socat`），它使串行端口可通过您的网络访问，并原样传递数据。对于 Modbus，它的工作方式类似于原样转发数据的网关，具有相同的限制：只有提供串行连接的集成才能使用它。有关详细信息，请参阅串行页面上的[串行设备服务器](/home-assistant/connectivity/serial/#serial-device-server)。

#### USB 转 RS-485 适配器

将 RS-485 总线连接到 Home Assistant 系统 USB 端口的适配器。有关详细信息，请参阅串行页面上的 [USB 转串行适配器](/home-assistant/connectivity/serial/#usb-to-serial-adapter)。

#### ESPHome 串行代理

带有 RS-485 端口的 ESPHome 设备。它使该总线可通过您的网络供 Home Assistant 使用。有关详细信息，请参阅串行页面上的[串行代理](/home-assistant/connectivity/serial/#serial-proxies)。

### 连接上的设备

#### 连接

设备或 Modbus 网关的网络地址，或串行端口。一个连接可以访问多个单元。在 **Modbus** 面板中，使用相同地址或端口的集成共享一个连接。

#### 单元

连接背后的一个 Modbus 设备。

#### 单元 ID

在连接上标识单元的编号。大多数设备使用 `1`。

在串行总线上，以及在 Modbus 网关之后，`0` 是广播地址。写入 `0` 会到达所有单元，但没有任何单元会回复，因此您无法使用 `0` 进行读取。带有自己网络接口的设备可以以不同的方式使用 `0`。有关详细信息，请查看其手册。

设备手册通常使用较旧的术语从站 ID 或设备地址。一些集成将其称为**设备 ID**。
