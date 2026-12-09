---
description: 有关如何将 Tesla Wall Connector（第三代）集成到 Home Assistant 的说明。
ha_release: 2021.12
ha_domain: tesla_wall_connector
---

**Tesla Wall Connector** {% term integration %} 集成允许您将带有 Wi-Fi 的第三代 [Tesla Wall Connector](https://www.tesla.com/support/charging/wall-connector) 集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 Tesla Wall Connector 的主机名或 IP 地址。
Single-phase / Split-phase electrical service:
  description: 如果您的 Wall Connector 由单相或分相供电，请启用此选项。这会影响 **Total power** 传感器的计算。三相供电时请保持禁用。默认为禁用。
{% endconfiguration_basic %}

## 配置选项

设置完成后，您可以更改供电类型。前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Tesla Wall Connector** 集成，然后选择 **Configure**。

{% configuration_basic %}
Single-phase / Split-phase electrical service:
  description: 如果您的 Wall Connector 由单相或分相供电，请启用此选项。这会影响 **Total power** 传感器的计算。三相供电时请保持禁用。默认为禁用。
{% endconfiguration_basic %}

## 支持的功能

Tesla Wall Connector 集成提供传感器和二进制传感器，您可以在仪表盘上显示它们、在自动化中使用它们，以及将它们添加到[能源仪表盘](/home-assistant/docs/energy/)。

### 传感器

- **Lifetime energy**：Wall Connector 累计使用的能量。
- **Session energy**：当前充电会话中使用的能量。
- **Status**：Wall Connector 的当前状态。可能的状态有 **Booting**、**Vehicle not connected**、**Vehicle connected**、**Ready to charge**、**Negotiating connection**、**Error**、**Charging finished**、**Waiting for car**、**Charging (reduced)** 和 **Charging**。
- **Grid frequency**：输入交流电的电网频率。
- **Grid voltage**：输入交流电的电网电压。
- **Handle temperature**：Wall Connector 手柄的温度。
- **MCU temperature**：Wall Connector 主计算单元的温度。
- **PCB temperature**：Wall Connector 电源控制板的温度。
- **Phase A current**、**Phase B current** 和 **Phase C current**：每相输入交流电的电流。
- **Phase A voltage**、**Phase B voltage** 和 **Phase C voltage**：每相输入交流电的电压。
- **Total power**：Wall Connector 报告的总功率。如果 Wall Connector 使用单相或分相供电，请启用 **Single-phase / Split-phase electrical service**，以便 Home Assistant 正确计算此传感器。
- **Vehicle current**：正在输送给已连接车辆的电流。
- **Wi-Fi RSSI**：Wall Connector 报告的 Wi-Fi 信号强度。
- **Status code**：Wall Connector 生成的错误代码。此诊断传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 二进制传感器

- **Contactor closed**：Wall Connector 当前是否正在充电。
- **Vehicle connected**：是否有车辆已连接。

### 设备信息

设备页面显示 Wall Connector 的型号、型号 ID、序列号和固件版本。

## 数据更新

Tesla Wall Connector 集成每 30 秒{% term polling "polling 轮询" %}一次设备。

## 能源仪表盘

可以使用 **Lifetime energy** 传感器将能源使用情况添加到内置的[能源仪表盘](/home-assistant/docs/energy/)。

要将 Tesla Wall Connector 添加到您的能源仪表盘：

1. 前往 {% my energy title="**Settings** > **Dashboards** > **Energy**" %}。
2. 在 **Electricity grid** 部分，选择 **Add consumption**。
3. 选择 Tesla Wall Connector 的 **Lifetime energy** 传感器。
4. 选择 **Save**。
