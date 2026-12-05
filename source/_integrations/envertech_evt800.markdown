---
description: 介绍如何将 Envertech EVT800 设备连接到 Home Assistant 的说明。
ha_release: 2026.7
ha_domain: envertech_evt800
---

**Envertech EVT800** {% term integration %} 允许您将 [Envertech EVT800](https://www.envertec.com/products/microinverter/66.html/) 太阳能逆变器集成到 Home Assistant 中。

## 支持的设备

以下设备已知可被此集成支持：

- Envertech EVT800

## 前提条件

在设置集成之前，请确保以下事项：

1. 您的 EVT800 由太阳能供电（没有阳光时无法开机）。
2. EVT800 已通过 Wi-Fi 连接到您的本地网络。
3. 确定 EVT800 的 **IP 地址**：
   - 查看路由器的设备列表或使用网络扫描工具。
4. 打开网页浏览器并访问：
   `http://<YOUR_EVT800_IP_ADDRESS>`
   - 默认用户名：`admin`
   - 默认密码：`admin`
5. 进入 **Other settings**（其他设置），将 **Protocol**（协议）设置为 **TCP server**（TCP 服务器）。

{% include integrations/config_flow.md %}

当您手动添加一台 EVT800 设备时，请填写以下信息：

{% configuration_basic %}
IP address:
  description: 您的 EVT800 设备的本地 IP 地址。请查看路由器的设备列表或使用网络扫描工具。
Port:
  description: "EVT800 TCP 服务器运行的端口（默认：`14889`）。"
Local server type:
  description: 选择 TCP server（TCP 服务器）。这是目前 EVT800 设备唯一支持的协议。
{% endconfiguration_basic %}

## 传感器

此集成从 Envertech EVT800 逆变器中公开以下传感器读数：

- **Timestamp**（时间戳）
  - **描述**：最近接收到的数据包的时间戳
  - **单位**：毫秒

- **MPPT ID 1**
  - **描述**：<abbr title="maximum power point tracking">MPPT</abbr>（最大功率点跟踪）通道 1 的唯一标识符

- **MPPT ID 2**
  - **描述**：MPPT 通道 2 的唯一标识符

- **Software version**（软件版本）
  - **描述**：逆变器的软件版本

- **DC voltage MPPT 1**（MPPT 1 直流电压）
  - **描述**：MPPT 通道 1 上的输入电压
  - **单位**：伏特（V）

- **DC voltage MPPT 2**（MPPT 2 直流电压）
  - **描述**：MPPT 通道 2 上的输入电压
  - **单位**：伏特（V）

- **DC power MPPT 1**（MPPT 1 直流功率）
  - **描述**：来自 MPPT 通道 1 的直流输出功率
  - **单位**：瓦特（W）

- **DC power MPPT 2**（MPPT 2 直流功率）
  - **描述**：来自 MPPT 通道 2 的直流输出功率
  - **单位**：瓦特（W）

- **DC current MPPT 1**（MPPT 1 直流电流）
  - **描述**：MPPT 通道 1 上的输出电流
  - **单位**：安培（A）

- **DC current MPPT 2**（MPPT 2 直流电流）
  - **描述**：MPPT 通道 2 上的输出电流
  - **单位**：安培（A）

- **Grid frequency on MPPT 1**（MPPT 1 电网频率）
  - **描述**：MPPT 1 的交流频率
  - **单位**：赫兹（Hz）

- **Grid frequency on MPPT 2**（MPPT 2 电网频率）
  - **描述**：MPPT 2 的交流频率
  - **单位**：赫兹（Hz）

- **Grid voltage on MPPT 1**（MPPT 1 电网电压）
  - **描述**：MPPT 1 的交流电压
  - **单位**：伏特（V）

- **Grid voltage on MPPT 2**（MPPT 2 电网电压）
  - **描述**：MPPT 2 的交流电压
  - **单位**：伏特（V）

- **Temperature MPPT 1**（MPPT 1 温度）
  - **描述**：逆变器在 MPPT 通道 1 上的内部温度
  - **单位**：摄氏度（°C）

- **Temperature MPPT 2**（MPPT 2 温度）
  - **描述**：逆变器在 MPPT 通道 2 上的内部温度
  - **单位**：摄氏度（°C）

- **Total energy MPPT 1**（MPPT 1 总发电量）
  - **描述**：MPPT 通道 1 累计产生的电能
  - **单位**：千瓦时（kWh）

- **Total energy MPPT 2**（MPPT 2 总发电量）
  - **描述**：MPPT 通道 2 累计产生的电能
  - **单位**：千瓦时（kWh）

## 数据更新

此集成与处于 **TCP 服务器模式** 的 EVT800 建立持久的 TCP 连接，并监听包含最新传感器数值的传入数据包。

## 已知限制

- 此集成不支持该设备的任何动作（action）。
  - 要在逆变器上执行任何操作，请使用官方的 EnverBridge 或 EnverView 移动应用。
- 需要足够的太阳能输入才能运行。逆变器在夜间或光照不足时无法访问。

## 故障排除

### 问题：数据显示“不可用”

#### 原因

配置错误或设备未通电。

#### 解决方法

1. 确保 EVT800 接收到足够的阳光以开机。
2. 验证您的 Home Assistant 实例与 EVT800 处于同一本地网络。
3. 仔细检查以下事项：
   - **IP 地址**和**端口**是否正确。
   - 逆变器上是否已启用 **TCP 服务器模式**。
   - 是否有防火墙或路由器设置阻止了本地 TCP 连接。

### 与设备失去连接

- 如果您经常与设备失去连接，请考虑在路由器的 DHCP 设置中为您的 EVT800 分配一个**静态 IP**。

## 移除集成

要从 Home Assistant 中移除此集成：

{% include integrations/remove_device_service.md %}
