---
description: 将 devolo Home Control 与 Home Assistant 集成的说明。
ha_release: '0.110'
ha_domain: devolo_home_control
---

[devolo](https://www.devolo.global) Home Control 是一个以 [Z-Wave 转 IP 网关](https://www.devolo.de/devolo-home-control-zentrale)为中心的 Z-Wave 生态系统。该{% term integration %}允许您控制连接到网关的设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email / mydevolo ID:
  description: "您在 mydevolo 注册中央单元时使用的电子邮件地址。"
Password:
  description: "您的 mydevolo 账户密码。"
{% endconfiguration_basic %}

{% note %}
您的 mydevolo 账户仅用于获取本地凭据。之后，只要网关在同一网络内，通信将完全在本地进行。
{% endnote %}


## 支持的设备和功能

### 开关

该集成支持以下 Z-Wave 设备：

- devolo Metering Plug v1
- devolo Metering Plug v2
- devolo Switch FM
- Qubino Flush 1 Relay
- Qubino Flush 1D Relay
- Fibaro Wall Plug
- Fibaro Double Relay Switch

### 二进制传感器

该集成支持以下 Z-Wave 设备：

- devolo Door/Window Contact
- devolo Flood Sensor
- devolo Key-Fob Switch
- devolo Motion Sensor
- devolo Smoke Detector
- devolo Wall Switch
- Fibaro Floor Sensor
- Fibaro Motion Sensor
- Fibaro Smoke Sensor

该集成支持以下功能：

- 各种开关的过载报警传感器
- devolo 和 Qubino 嵌入式继电器的传感器 I2 和 I3

### 卷帘（Cover）

该集成支持以下 Z-Wave 设备：

- devolo Shutter FM
- Qubino Flush Shutter

### 温控（Climate）

该集成支持以下 Z-Wave 设备：

- devolo Radiator Thermostat
- Danfoss Living Connect Z Radiator Thermostat

### 灯（Lights）

该集成支持以下 Z-Wave 设备：

- devolo Dimmer FM
- Qubino Flush Dimmer

### 传感器（Sensor）

该集成支持以下功能：

- 支持该功能的 devolo 传感器的温度和亮度
- 支持该功能的 devolo 和 Qubino 设备的消耗量
- devolo Metering Plug v2 的电压

### 警笛（Siren）

该集成支持以下 Z-Wave 设备：

- devolo Siren

## 已知限制

该集成不支持添加和移除设备，因为本地 API 会拒绝这些操作。
如需添加或移除设备，请使用 devolo Home Control 应用或网页界面。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
