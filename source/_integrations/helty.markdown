---
description: 将 Helty Flow 新风机组与 Home Assistant 集成的说明。
ha_release: 2026.7
ha_domain: helty
---

**Helty Flow** {% term integration %} 集成可让您控制带有智能 Wi-Fi 接口的 [Helty Flow](https://www.heltyair.com/) 分散式热回收新风机组（也称为 <abbr title="Mechanical ventilation with heat recovery">MVHR</abbr> 机组）。该集成直接在您的本地网络上与机组通信，因此即使没有互联网连接也能正常工作。

## 支持的设备

Helty Flow 系列中任何带有智能 Wi-Fi 接口的机组都应能正常工作，包括：

- FlowPLUS
- FlowULTRA
- Flow40
- Flow120
- FlowMANHATTAN

该集成是针对 FlowPLUS 开发并验证的。其他型号使用相同的 Wi-Fi 接口，预计也兼容。

## 不支持的设备

配备较新控制面板（即通过 Helty Home 应用管理的面板）的机组不受支持。该面板不会在本地网络上响应，而是向制造商的云服务上报数据，因此请使用 [Helty Flow Cloud](/home-assistant/integrations/helty_cloud/) 集成来控制这些机组。

没有任何智能接口的机组（例如仅提供 RS-485 连接的型号）不受支持，因为它们不提供此网络协议。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "Helty Flow 机组在您网络中的 IP 地址或主机名。例如 `192.168.1.42` 或 `helty-flow-bedroom.local`。建议使用静态地址（DHCP 保留），以免地址随时间变化。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每台已配置的机组创建一个设备，提供一个风扇实体、一组传感器和一个按钮。

### 风扇

- **通风**
  - **描述**：打开和关闭通风，设置四档风速之一，并选择预设模式（**Boost**（强力）、**Night**（夜间）或 **Free cooling**（自由冷却））。

### 传感器

- **室内温度**
  - **描述**：机组测量的您家中空气的温度。
- **室外温度**
  - **描述**：机组测量的室外空气的温度。
- **室内湿度**
  - **描述**：机组测量的您家中空气的相对湿度。

### 按钮

- **重置滤网**
  - **描述**：重置机组的滤网寿命计数器。更换滤网后请按下此按钮，以便机组从头开始跟踪新滤网的寿命。

## 数据更新

Home Assistant 每 60 秒{% term polling polls %}一次机组。当您发送命令（例如更改风速或选择预设模式）时，集成会请求立即刷新，以便状态及时更新。

## 已知限制

由于制造商没有提供官方规范，该通信协议是通过逆向工程获得的。

机组不会通过其接口公开序列号或 MAC 地址，因此每台已配置的机组都通过其主机地址来标识。如果机组的 IP 地址发生变化，请将其移除并使用新地址重新添加。建议使用静态 IP（DHCP 保留）来避免此问题。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
