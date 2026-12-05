---
description: 通过适用于 Home Assistant 的 Bitvis Power Hub 集成从智能电表读取实时用电数据。
ha_release: '2026.10'
ha_domain: bitvis
---

**Bitvis Power Hub** {% term integration %} 集成可从 [Bitvis Power Hub](https://bitvis.se/) 设备读取实时用电数据。Power Hub 连接到智能电表上的 <abbr title="Home Area Network">HAN</abbr> 端口（欧洲智能电表上的标准端口），并通过本地网络使用 UDP 将测量数据推送到 Home Assistant。

由于数据由设备直接推送，因此无需云连接或轮询。

## 前提条件

在添加该集成之前，请确保：

- 您的 Bitvis Power Hub 已连接到本地网络。
- 您的路由器或防火墙允许 Power Hub 通过端口 58220 向 Home Assistant 发送 UDP 流量。

{% note %}
Bitvis Power Hub 和 Home Assistant 必须位于同一网络子网中，否则必须将您的路由器/防火墙配置为在两者之间转发 UDP 流量。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 Bitvis Power Hub 在本地网络中的主机名或 IP 地址。
{% endconfiguration_basic %}

## 传感器

根据您的智能电表的功能，提供以下传感器：

### 功率

- **正向有功功率**
  - **描述**：从电网消耗的总有功功率（kW）。

- **反向有功功率**
  - **描述**：输送到电网的总有功功率（kW）。

- **正向有功功率 L1/L2/L3**
  - **描述**：每相消耗的有功功率（kW）。

- **反向有功功率 L1/L2/L3**
  - **描述**：每相输送的有功功率（kW）。

- **正向无功功率**
  - **描述**：消耗的总无功功率（kvar）。

- **反向无功功率**
  - **描述**：输送的总无功功率（kvar）。

- **正向无功功率 L1/L2/L3**
  - **描述**：每相消耗的无功功率（kvar）。

- **反向无功功率 L1/L2/L3**
  - **描述**：每相输送的无功功率（kvar）。

### 电压和电流

- **电压 L1/L2/L3**
  - **描述**：相电压（V）。

- **电流 L1/L2/L3**
  - **描述**：相电流（A）。

### 电能

- **正向有功电能**
  - **描述**：从电网消耗的累计有功电能（kWh）。

- **反向有功电能**
  - **描述**：输送到电网的累计有功电能（kWh）。

- **正向无功电能**
  - **描述**：消耗的累计无功电能（kvarh）。

- **反向无功电能**
  - **描述**：输送的累计无功电能（kvarh）。

## 诊断传感器

还提供以下诊断传感器：

- **运行时间**
  - **描述**：设备上次启动的估计时间。时间戳。

- **Wi-Fi 信号强度**
  - **描述**：接收信号强度（dBm）。

- **成功解析的 HAN 消息**
  - **描述**：成功解析的 HAN 端口消息计数器。

- **HAN 缓冲区溢出**
  - **描述**：HAN 端口缓冲区溢出事件计数器。

## 已知限制

Power Hub 协议是未经身份验证的 UDP。本地网络上的任何主机都可以使用该设备的 MAC 地址发送数据报并注入读数。该集成将 UDP 监听器绑定在所有网络接口上。

## 移除集成

{% include integrations/remove_device_service.md %}
