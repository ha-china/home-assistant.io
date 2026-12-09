---
description: 通过 EARN-E P1 Meter 集成实时监控您智能电表的电力和燃气数据。
ha_release: 2026.5
ha_domain: earn_e_p1
---

**EARN-E P1 Meter** {% term integration %} 集成连接到 [EARN-E 能源监视器](https://earn-e.com/product/energiemonitor/)，该设备读取您智能电表的 P1 端口，并通过 UDP 在本地网络上广播实时能源数据。此集成监听这些广播，并将其作为传感器实体（entity）呈现。

无需云连接或轮询——设备通过本地网络直接将数据推送到 Home Assistant。

## 支持的设备

- [EARN-E 能源监视器](https://earn-e.com/product/energiemonitor/)

## 支持的功能

**EARN-E P1 Meter** 集成提供以下实体。

### 实时传感器（约 1 秒更新）

- **Power imported**（输入功率）：当前从电网输入的功率（kW）
- **Power exported**（输出功率）：当前向电网输出的功率（kW）
- **Voltage phase 1**（第 1 相电压）：第 1 相的电压（V）
- **Voltage phase 2**（第 2 相电压）：第 2 相的电压（V）
- **Voltage phase 3**（第 3 相电压）：第 3 相的电压（V）
- **Current phase 1**（第 1 相电流）：第 1 相的电流（A）
- **Current phase 2**（第 2 相电流）：第 2 相的电流（A）
- **Current phase 3**（第 3 相电流）：第 3 相的电流（A）

### 电表读数传感器（约 60 秒更新）

- **Energy imported tariff 1**（费率 1 输入电能）：费率 1 的累计输入电能（kWh）
- **Energy imported tariff 2**（费率 2 输入电能）：费率 2 的累计输入电能（kWh）
- **Energy exported tariff 1**（费率 1 输出电能）：费率 1 的累计输出电能（kWh）
- **Energy exported tariff 2**（费率 2 输出电能）：费率 2 的累计输出电能（kWh）
- **Gas consumed**（燃气消耗量）：累计燃气消耗量（m³）
- **Wi-Fi RSSI**：设备的 Wi-Fi 信号强度（dBm）

Home Assistant 仅为您的电表广播的值创建实体。如果您使用的是单相电表，则不会创建 **Voltage phase 2**、**Voltage phase 3**、**Current phase 2** 和 **Current phase 3** 实体。如果没有燃气表连接到您的智能电表，则不会出现 **Gas consumed** 实体。

## 前提条件

EARN-E 能源监视器必须：

- 连接到您智能电表的 P1 端口
- 与您的 Home Assistant 实例连接到同一本地网络
- 已通电，并在端口 16121 上广播 UDP 数据包

{% include integrations/config_flow.md %}

EARN-E 能源监视器会通过 [DHCP 发现](/home-assistant/integrations/dhcp/) 在您的网络上自动被发现。检测到后，它会出现在 **设置** > **设备与服务** 下的 **已发现** 区域中，只需一次确认即可完成设置。

手动添加该集成时，它将自动监听 UDP 广播约 10 秒。如果找到您的 EARN-E 设备，您将看到一个显示其 IP 地址的确认界面。

如果未发现任何设备（例如，电表位于不同的子网中），系统将要求您手动输入 IP 地址。随后集成将监听来自该 IP 地址的数据以验证连接。

{% configuration_basic %}
IP Address:
  description: "您的 EARN-E P1 Meter 的本地 IP 地址（例如 192.168.1.100）。仅在自动发现未找到您的设备时才需要填写。"
{% endconfiguration_basic %}

## 将电表添加到能源仪表盘

Home Assistant 不会自动将电表添加到[能源仪表盘](/home-assistant/docs/energy/)。您的电表按费率报告电能，因此请为每个费率添加一个电网连接：

1. 前往 {% my config_energy title="**设置** > **仪表盘** > **能源**" %}。
2. 在 **电力** 选项卡中，在 **电网** 下，选择 **添加电网连接**。
3. 对于 **从电网输入的电能**，选择 **Energy imported tariff 1**。对于 **向电网输出的电能**，选择 **Energy exported tariff 1**。
4. 可选：要显示实时功率，请将 **功率测量类型** 设置为 **两个传感器**。为 **从电网输入的功率** 选择 **Power imported**，为 **向电网输出的功率** 选择 **Power exported**。
5. 选择 **保存**。
6. 使用 **Energy imported tariff 2** 和 **Energy exported tariff 2** 添加第二个电网连接。不要添加功率传感器，因为每个功率传感器只能用于一个电网连接。
7. 如果您的电表报告燃气数据，请前往 **燃气** 选项卡，选择 **添加燃气来源**，然后选择 **Gas consumed**。

## 已知限制

- 设备必须与 Home Assistant 位于同一网络子网中，否则必须在子网之间路由 UDP 广播流量。

## 故障排除

### 设置期间未发现设备

- 确保 EARN-E 设备已通电并连接到您的网络。
- 确认设备与 Home Assistant 位于同一子网中。
- 尝试手动输入 IP 地址，而不是依赖自动发现。

### 传感器显示为不可用

- 设备大约每 60 秒发送一次完整的电表数据。某些传感器在设置后可能需要长达一分钟才能变为可用。
- 如果 Home Assistant 连续 2 分钟未从设备接收到数据，其所有传感器将变为不可用。当设备再次发送数据时，它们会自动恢复。
- 检查设备是否仍然通电并连接到网络。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
