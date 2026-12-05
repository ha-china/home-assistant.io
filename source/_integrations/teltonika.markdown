---
description: 将 Teltonika 路由器与 Home Assistant 集成的说明。
ha_release: 2026.3
ha_domain: teltonika
related:
  - url: https://teltonika-networks.com/
    title: Teltonika Networks
  - url: https://wiki.teltonika-networks.com/
    title: Teltonika Networks Wiki
---

**Teltonika** {% term integration %} 集成（integration）将 [Teltonika Networks](https://teltonika-networks.com/) 路由器与 Home Assistant 集成，让您可以监控蜂窝信号质量、调制解调器温度和网络连接状态。

## 支持的设备

大多数运行 RutOS 的 Teltonika 路由器均受支持，包括：

- RUT 系列（如 RUT240、RUT950 和 RUT955）
- RUTX 系列（如 RUTX08、RUTX09、RUTX11 和 RUTX50）
- TRB 系列（如 TRB140、TRB245 和 TRB500）

## 前提条件

- 路由器的 IP 地址。
- 路由器网页界面的登录凭据。

为了提高安全性，建议在 RutOS 中为 Home Assistant 创建专用的用户和用户组，而不是使用权限过大的账户。该用户组需要对设备、系统和调制解调器信息的读取权限。如果某些传感器缺失，请在 RutOS 中检查该用户组的读取权限。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "路由器的 IP 地址或主机名。集成将同时尝试 HTTPS 和 HTTP。"
Username:
  description: "路由器网页界面的用户名。"
Password:
  description: "路由器网页界面的密码。"
Validate SSL certificate:
  description: "启用 SSL 证书验证。使用自签名证书时请保持禁用。"
{% endconfiguration_basic %}

## 自动发现

Teltonika 路由器会通过 DHCP 自动发现。

## 传感器

集成会为每个蜂窝调制解调器创建以下传感器：

- **RSSI** - 信号强度（dBm）
- **RSRP** - 参考信号功率（dBm）（LTE/5G）
- **RSRQ** - 参考信号质量（dB）（LTE/5G）
- **SINR** - 信号干扰比（dB）
- **Temperature** - 调制解调器温度（°C）
- **Operator** - 移动网络运营商名称
- **Connection type** - 网络技术（2G/3G/4G/5G）

信号传感器包含其他属性，例如频段和调制解调器状态。

## 数据更新

数据每 30 秒从路由器轮询一次。

## 示例

### 信号监控卡片

```yaml
type: entities
title: Cellular Signal Quality
entities:
  - entity: sensor.modem_2_1_rssi
    name: Signal Strength (RSSI)
  - entity: sensor.modem_2_1_rsrp
    name: Reference Power (RSRP)
  - entity: sensor.modem_2_1_rsrq
    name: Signal Quality (RSRQ)
  - entity: sensor.modem_2_1_sinr
    name: Signal/Noise Ratio (SINR)
  - entity: sensor.modem_2_1_temperature
    name: Modem Temperature
  - entity: sensor.modem_2_1_operator
    name: Network Operator
  - entity: sensor.modem_2_1_connection_type
    name: Connection Type
```

## 已知限制

- 仅支持蜂窝调制解调器监控
- 不支持发送短信或路由器配置
- 无法获取流量使用统计

## 故障排除

### 连接问题

请确认路由器在您的网络中可达，且网页界面可以访问。检查您使用的 IP 地址和凭据是否正确。

### 传感器不可用

请确保已插入 SIM 卡，且调制解调器具有活动的蜂窝连接。在路由器网页界面的 **Network > Mobile** 下检查调制解调器状态。

## 移除集成

{% include integrations/remove_device_service.md %}
