---
description: 提供将 LoRaWAN 设备和后端集成到 Home Assistant 的支持。
ha_release: 2026.11
ha_domain: lorawan
---

**LoRaWAN** {% term integration %} 集成将 <abbr title="Long Range Wide Area Network">LoRaWAN</abbr> 连接集成与 Home Assistant 中的设备集成连接起来。连接集成提供到您的 LoRaWAN 网络的连接。设备集成使用这些连接来展示受支持的设备及其实体。

LoRaWAN 是一种远距离、低功耗的无线协议，常用于远离家庭网络的电池供电传感器，例如在花园、棚屋或田野中。LoRaWAN 设备通过网关将数据发送到 LoRaWAN 网络服务器。

## 配置

当依赖于 LoRaWAN 的集成被设置时，LoRaWAN 会自动加载。它不需要单独配置。

为您使用的每个 LoRaWAN 网络服务器设置一个连接集成。当受支持的设备出现在其中一个服务器上时，Home Assistant 会在 {% my integrations title="**Settings** > **Devices & services**" %} 的 **Discovered** 部分显示匹配的设备集成。

## 查看您的 LoRaWAN 连接和设备

{% my config_lorawan title="**Settings** > **Connectivity** > **LoRaWAN**" %} 下的 **LoRaWAN** 面板显示您的 LoRaWAN 连接以及您为它们选择的应用中的每台设备，包括 Home Assistant 尚未添加的设备。您可以用它来查找信号弱或电量低的设备，并查看设备未被添加的原因。已断开连接的连接及其设备不会显示在面板中，直到它重新连接。

前提条件：

- 您拥有管理员权限。
- 您已设置连接集成，例如 [ChirpStack](/home-assistant/integrations/chirpstack/) 或 [The Things Network](/home-assistant/integrations/thethingsnetwork_lorawan/)。否则，**Connectivity** 下不会显示 **LoRaWAN**。

### 查看您的设备

[设备列表](#device-list)显示已连接的 LoRaWAN 网络服务器上每台设备的信息，包括 Home Assistant 尚未添加的设备。您可以用它来查看每台设备上次发送消息的时间、信号强度以及剩余电量。

1. 前往 {% my config_lorawan title="**Settings** > **Connectivity** > **LoRaWAN**" %}。
2. 在 **My network** 下，选择设备数量，例如 **12 devices**。
   - 设备按连接分组。有关列表显示的内容，请参阅 [设备列表](#device-list)。
3. 可选：要仅显示某一个连接的设备，请选择 **Filters**，然后在 **Connection** 下选择该连接。
4. 可选：要查找信号弱或电量低的设备，请按 **RSSI** 或 **Battery** 对列表排序。
   - 有关搜索、排序或分组列表的更多方法，请参阅 [使用表格](/home-assistant/docs/organizing/tables/)。
5. 要查看设备的详细信息，请在设备列表中选择其所在行。
   - 如果 Home Assistant 已添加该设备，将打开其设备页面。在 **Device info** 下，展开 **LoRaWAN info**。
   - 如果 Home Assistant 尚未添加该设备，将打开一个对话框，显示其详细信息以及未添加原因的说明。

### 查看您的连接

连接列表显示当前已连接的连接集成，以及每个连接上的设备数量。您可以用它来检查所有 LoRaWAN 网络服务器是否已连接。列表中缺失的连接即为已断开连接。

1. 前往 {% my config_lorawan title="**Settings** > **Connectivity** > **LoRaWAN**" %}。
2. 在 **My network** 下，选择连接数量，例如 **2 connections**。
   - 每个连接都会显示其拥有的设备数量。
3. 要列出某个连接的设备，请选择该连接。

### 查看网络地图

网络地图显示您的设备如何连接到 Home Assistant：从每台设备出发，经过接收其最后一条消息的网关，到达连接。您可以用它来查看设备依赖哪些网关。

虚线表示 Home Assistant 没有该设备的网关信息。例如，它尚未收到该设备的消息，或者网络服务器未报告哪个网关接收了消息。

1. 前往 {% my config_lorawan title="**Settings** > **Connectivity** > **LoRaWAN**" %}。
2. 在 **My network** 下，选择 **Show map**。
   - 地图会显示哪些网关接收了每台设备的最后一条消息。

### 设备列表

对于每台设备，列表会显示：

- **Device**：设备名称，其下方是制造商和型号。如果制造商和型号未知，则会显示设备的 <abbr title="Device Extended Unique Identifier">DevEUI</abbr>。如果 Home Assistant 已添加该设备，其设备集成的图标会显示在旁边。
- **Connection**：设备使用的连接。选择它可前往该连接集成的设置。
- **Last uplink**：Home Assistant 上次收到该设备消息的时间。
- **<abbr title="Received Signal Strength Indicator">RSSI</abbr>**：该消息在接收效果最好的网关处的信号强度。
- **Battery**：设备上次报告的电量水平。插头图标 {% icon "mdi:power-plug" %} 表示该设备使用外部电源。

## 添加 LoRaWAN 设备

您需要在 LoRaWAN 网络服务器的管理控制台中添加 LoRaWAN 设备。这是该服务器的网站，例如 ChirpStack 网页界面或 The Things Network Console。**LoRaWAN** 面板提供了指向它的链接。

1. 前往 {% my config_lorawan title="**Settings** > **Connectivity** > **LoRaWAN**" %} 并选择 **Add device**。
2. 在 **Choose a connection** 下，选择该设备的连接。
3. 选择 **Open management console**，并在其中添加设备。
   - 如果该连接未提供链接，例如对于自托管的 The Things Stack 服务器，对话框会说明这一点。请自行打开您的网络服务器的网站。

当设备出现在您的网络服务器上时，Home Assistant 会检查是否有设备集成支持它。该设备必须位于您为该连接选择的应用之一中。

- 如果设备集成尚未设置，Home Assistant 会在 {% my integrations title="**Settings** > **Devices & services**" %} 的 **Discovered** 部分显示它。请从那里进行设置。
- 如果设备集成已经设置，它会自动添加该设备。

## LoRaWAN 设备的处理方式

对于使用 LoRaWAN 的每个设备集成，LoRaWAN 会处理以下事项：

- 如果服务器连接暂时中断，其上的设备将变为不可用。连接恢复后，它们会重新变为可用。
- 如果您在 LoRaWAN 服务器上移除一台设备，Home Assistant 也会将其移除。
- 如果您删除一个连接集成条目，Home Assistant 会移除与该连接关联的设备。
- 如果同一台设备可通过两个连接访问，它在 Home Assistant 中会作为每个连接的独立设备显示。移除其中一个连接不会移除与另一个连接关联的设备。

## 故障排除

{% details "A LoRaWAN device isn't added to Home Assistant" %}

### 症状：设备出现在 LoRaWAN 面板中，但不在 Home Assistant 中

设备出现在 {% my config_lorawan title="**LoRaWAN** panel" %} 的设备列表中，但 Home Assistant 尚未添加它。当您选择该设备时，其详细信息对话框会显示未添加原因的说明。

#### 解决方法

查看详细信息对话框中的说明：

- **The device type could not be identified.**
  - 您的网络服务器未报告设备的制造商和型号。
  - 要解决此问题，请在您的网络服务器上使用设备目录中的条目注册该设备。有关详细信息，请参阅您的连接集成的页面，例如 [ChirpStack](/home-assistant/integrations/chirpstack/) 或 [The Things Network](/home-assistant/integrations/thethingsnetwork_lorawan/)。
- **Set up the device integration to add this device to Home Assistant.**
  - 某个设备集成支持该品牌，但尚未设置。
  - 要解决此问题，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，并从 **Discovered** 部分设置该集成。如果您之前忽略了该集成，请先取消忽略。
- **This device model is not supported by a configured integration.**
  - 没有设备集成支持该品牌，或者该品牌的设备集成已设置但不支持该型号。
  - 要查看支持哪些型号，请参阅该制造商的设备集成页面（如果存在）。

{% enddetails %}
