--- SOURCE ---
---
description: 有关如何通过 Modbus TCP 将 BLUETTI 储能电源集成到 Home Assistant 的说明。
ha_release: 2026.11
ha_domain: bluetti_modbus
---

**BLUETTI Modbus** {% term integration %}使用设备内置的 Modbus TCP 接口，通过你自己的网络将 Home Assistant 连接到你的 [BLUETTI](https://www.bluettipower.com/) 储能电源。无需账户、无需 API 密钥，也不涉及云服务，因此即使你的网络连接或 BLUETTI 云服务中断，你的读数仍会持续传到 Home Assistant。

## 支持的设备

此集成已在以下储能电源上经过测试，或据报告可在其上运行：

- Balco 260

在设置过程中，集成会检查设备报告的型号，并拒绝任何其他型号。

Modbus TCP 仅在具备网络连接的设备上可用。如果你在设备上找不到该设置，更新其固件通常就会添加它。

## 前提条件

Modbus TCP 默认处于关闭状态，因此你需要先通过设备内置的本地 Web 服务器在设备本身上将其启用。根据设备的固件和本地网络安全要求，你可能需要先激活 Web 服务器。

{% important %}
Modbus TCP 支持仅在部分设备型号和固件版本上可用。如果你找不到这些设置，说明你的设备尚不支持。
{% endimportant %}

1. 确保你使用的计算机与设备处于同一网络。
2. 在 BLUETTI 应用的网络配置页面找到设备的 IP 地址。
3. 在浏览器中打开该 IP 地址，以访问设备的本地网页。
4. 登录。用户名为 `admin`；密码是在 BLUETTI 应用中设置的设备蓝牙密码，如果你从未设置过则为空。它不是你的 BLUETTI 账户密码。
5. 转到 **Settings** > **Modbus TCP**，打开 **Enable**，将 **Port** 设为 `502`，然后选择 **Settings** 保存。

你还需要设备在你网络上的主机名或 IP 地址。在路由器中为设备分配固定地址，可确保 Home Assistant 始终指向正确的地址。

{% include integrations/config_flow.md %}

启用 Modbus TCP 后，你网络上的 Balco 260 会被自动发现，并在 {% my integrations title="**Settings** > **Devices & services**" %} 下显示为已发现。被发现到的储能电源会使用端口 `502` 和设备 ID `1`（BLUETTI 的默认值）进行访问。如果你的设备使用其他设置，请使用下面的字段手动添加。当你以端口 `502` 和设备 ID `1` 添加的储能电源在新的 IP 地址上宣告自身并在那里响应时，Home Assistant 会更新其条目。

{% configuration_basic %}
Host:
  description: "你的 BLUETTI 储能电源的主机名或 IP 地址。例如 `192.168.1.100`。"
Port:
  description: "设备监听 Modbus 请求的端口。BLUETTI 的默认值为 `502`。"
Device ID:
  description: "储能电源的 Modbus 设备 ID。BLUETTI 的默认值为 `1`，并且设备的网页上没有更改它的设置。除非你确定你的设备使用其他 ID，否则请保持为 `1`。"
{% endconfiguration_basic %}

你可以在之后更改主机、端口或设备 ID，例如在你的储能电源获得新的 IP 地址之后。转到 {% my integrations title="**Settings** > **Devices & services**" %}。在列出的集成中，选择 **BLUETTI Modbus**，选择 **Menu** {% icon "mdi:dots-vertical" %}，然后选择 **Reconfigure**。

## 支持的功能

你的储能电源会作为一个设备添加，其内置电池作为名为 **Built-in battery** 的子设备。内置电池是储能电源的一部分，因此其设备页面不显示序列号或固件版本。当你在自动化中以储能电源为目标时，其内置电池也会被包含在内。

### 传感器

在 **Built-in battery** 设备上：

- **Voltage**：电池的电压。
- **Current**：电池的电流。设备仅报告其大小，因此无论电池是在充电还是放电，读数都相同。
- **SoC**：电池当前的充电水平。
- **Total charged energy**、**Total discharged energy**：电池生命周期内的能量计数器，单位为 Wh。

以下内容作为诊断实体添加到 **Built-in battery** 设备上：**SoH**、**Cycle count**、**Cell count**、**Temperature sensor count**。

在储能电源上：

- **AC output power**、**AC output voltage**、**AC output current**、**Total AC output energy**：设备向交流负载输出的电量。
- **PV 1 input voltage**、**PV 1 input current**、**PV 1 input power**，以及 **PV 2** 至 **PV 4** 的相同项目：四个太阳能输入（MPPT 跟踪器）中的每一个。未连接面板的输入读数为 0。
- **PV AC power**、**PV AC energy**、**Total PV input power**、**Total PV input energy**：太阳能发电总量。
- **Grid frequency**、**Grid voltage**、**Grid current**、**Grid input power**：设备从电网读取的数据。
- **Total grid import energy**、**Total grid export energy**：生命周期内的电网能量计数器，前提是设备报告这些数据。
- **Inverter status**：逆变器的当前状态。
- **Inverter voltage**、**Inverter current**、**Total inverter power**：逆变器的输出。逆变器为电池充电时，功率为负值。

以下内容作为诊断实体添加到储能电源上：**Inverter count**、**PV 1 input type** 至 **PV 4 input type**、**DC PV input count**。

设备页面链接到储能电源自身的 Web 界面。序列号也会出现在设备的信息页面上，同时还有 ARM、DSP 和 IoT 模块的固件版本，以及设备报告时内置电池的 BMS 固件版本（{% my integrations title="**Settings** > **Devices & services**" %}，选择集成条目，然后选择设备）——二者都不是传感器。

### 控制项

- **Charge limit**、**Discharge limit**：储能电源停止充电和停止放电时的电池电量水平。两者均接受 5 到 100 %。

这两个限制是配置实体。它们每 60 秒读取一次，因此在 BLUETTI 应用中所做的更改会在一分钟内显示出来。当无法读取储能电源时，它们不可用。

## 数据更新

**BLUETTI Modbus** 集成每 15 秒 {% term polling polls %} 一次设备。已发现该设备的 Modbus TCP 接口在更频繁轮询时会变得无响应，因此该间隔不可配置。

Home Assistant 为每个地址保留一个 Modbus 连接，并在使用该连接的各个集成之间共享。如果设备未响应轮询，其 {% term entity entities %} 将变为不可用。Home Assistant 不会继续显示最后已知的读数，仿佛它是当前值。

## 已知限制

### 控制项与传感器

- 故障位和警告位目前尚不能作为二进制传感器使用。
- 目前尚无法从 Home Assistant 切换交流输出。
- 电网充电和电网馈入目前尚不可用。储能电源的工作模式可能会撤销在 BLUETTI 应用之外所做的更改。

### 电池包

- 电池包摘要（所有电池包的电量和健康状态、电池包数量、电池状态，以及充满或放空所需的时间）目前尚不可用，BC260 扩展电池包也不可用。

### 相位测量

- 电网、交流输出和逆变器的电压及电流仅提供第一相的数据。

### 连接管理

- Home Assistant 通过序列号识别设备：如果该地址最终被重新分配给不同的物理单元，实体将变为不可用，而不是悄悄显示错误设备的数据，并且 Home Assistant 日志会说明原因。
- 设备同时接受的 Modbus TCP 连接数量有限。如果你网络上的另一个系统已在轮询该设备，Home Assistant 可能无法连接。

## 故障排查

### 无法访问设备

如果设置或之后的轮询无法访问设备，请按以下步骤排查：

1. 确保设备已开机并可在你的网络上访问，例如在路由器中查找它。
2. 检查设备上的 Modbus TCP 是否仍处于启用状态。
3. 检查端口。BLUETTI 默认使用 `502`。
4. 检查是否有另一个系统已在轮询该设备，并在测试时停止它。

### 实体短时间内不可用

大约每小时一次，设备会断开其 Modbus 连接，或以损坏的回复响应请求。集成会立即重试，并在需要时重新连接。如果仍然失败，实体将显示为不可用，直到 15 秒后的下一次轮询。无需采取任何操作。

### 设备不是受支持的型号

当该地址上的设备未报告自身为 Balco 260 时，设置会以此错误停止。请检查地址和设备 ID，并参阅[支持的设备](#supported-devices)。

### 设备未报告序列号

当设备有响应但未报告序列号时，设置会以此错误停止，因为 Home Assistant 需要用它来将你的储能电源与任何其他设备区分开来。请重启储能电源后重试。

{% details "无法读取内置电池的固件版本" %}

### 症状：“无法从 BLUETTI 储能电源读取内置电池的固件版本。”

集成条目会显示此错误，并持续重试设置。

#### 描述

在设置过程中，Home Assistant 从储能电源读取内置电池的固件版本。储能电源未响应此请求。

#### 解决方法

Home Assistant 会自动重试设置。如果错误仍未消失，请按照[无法访问设备](#the-device-cannot-be-reached)中的步骤操作。

{% enddetails %}

{% details "该地址上有另一台设备响应" %}

### 症状：实体不可用，且日志提到另一台设备

此条目的实体不可用，并且 Home Assistant 日志显示该地址上有另一台设备响应。

#### 描述

Home Assistant 通过序列号而非地址来识别你的储能电源。此条目所针对的储能电源已移动或被替换，现在其地址上有另一台设备响应。在储能电源再次于该地址响应之前，实体将保持不可用。

#### 解决方法

如果储能电源是以端口 `502` 和设备 ID `1` 设置的，那么一旦储能电源在新地址上宣告自身，Home Assistant 就会更新地址。否则：

1. 找到你储能电源的新地址，例如在路由器中查找它。
2. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
3. 在列出的集成中，选择 **BLUETTI Modbus**，选择 **Menu** {% icon "mdi:dots-vertical" %}，然后选择 **Reconfigure**。
4. 输入新地址，然后选择 **Submit**。

{% enddetails %}

{% details "重新配置时报告了不同的序列号" %}

### 症状：“该地址上的储能电源的序列号与预期不同。请确保你输入的是正确储能电源的地址。”

当你重新配置条目时，流程会以此错误停止。

#### 描述

Home Assistant 通过序列号而非地址来识别你的储能电源。在新地址上响应的储能电源并不是此条目所针对的那一台。

#### 解决方法

1. 检查你输入的地址和设备 ID 是否属于正确的储能电源。
2. 若要添加另一台储能电源，请将其作为新条目进行设置。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

设备上的 Modbus TCP 设置会保持启用状态。如果没有其他用途，你可以在设备自身的设置中将其关闭。
