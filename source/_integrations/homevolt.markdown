---
description: 将 Homevolt 电池本地连接，以便在 Home Assistant 中公开传感器和控制项。
ha_domain: homevolt
ha_release: 2026.3
---

**Homevolt** {% term integration %} 集成让 Home Assistant 能够通过网络从您的 Homevolt 电池读取本地数据，无需云端。

{% include integrations/config_flow.md %}

必须在 Homevolt 设备上显式启用 API 访问；请联系 Tibber 客户支持以激活 API。
配置需要设备的 IP 地址，以及设备上设置的密码（如有）。

{% configuration_basic %}
Host:
  description: "您的 Homevolt 设备的 IP 地址或主机名。您可以在路由器中或通过设备的发现功能找到它。"
Password:
  description: "您的 Homevolt 设备的密码（如果设备受密码保护）。如果未设置密码，请留空。"
{% endconfiguration_basic %}

## 传感器

该 {% term integration %} 集成会创建设备报告的传感器，包括：

- 功率（W）和电能（Wh/kWh）
- 电压（V）和电流（A）
- 温度（°C）和频率（Hz）
- 电池百分比（%）
- 信号强度（dB）
- 文本、计数或计划状态值

## 开关

该 {% term integration %} 集成会创建以下开关：

- **本地模式（Local mode）**：启用或禁用本地控制模式。

## 选择器

**电池模式（Battery mode）** 选择器用于更改电池的运行模式。它仅在 **本地模式** 开关启用时可用。

可用模式：

- 空闲（Idle）
- 逆变器充电（Inverter charge）
- 逆变器放电（Inverter discharge）
- 频率备用（Frequency reserve）
- 太阳能充电（Solar charge）

## 数字输入

该 {% term integration %} 集成提供以下功率控制项：

- **功率设定点（Power setpoint）**：设置电池功率目标。
- **电网进口限制（Grid import limit）**：设置从电网导入的最大功率。
- **电网出口限制（Grid export limit）**：设置向电网导出的最大功率。

每个控制项接受 0 到 11,000 W 的值，以 100 W 为增量。

这些控制项仅在启用 **本地模式** 时可用。**功率设定点** 在 **逆变器充电** 和 **逆变器放电** 模式下可用。**电网进口限制** 和 **电网出口限制** 在 **频率备用** 模式下可用。数字控制项在 **空闲** 和 **太阳能充电** 模式下不可用。

## 数据更新

该集成每 15 秒 {% term polling "polling 轮询" %} 一次 Homevolt 电池。

## 故障排除

- `Failed to connect`：确认 IP 地址正确、设备已通电，并且设备在您的网络中可访问。
- `Invalid authentication`：核实设备密码，如果未配置密码，请将其移除。
- 数字控制项不可用：启用 **本地模式** 并选择支持所需控制项的 **电池模式**。

## 移除集成

{% include integrations/remove_device_service.md %}
