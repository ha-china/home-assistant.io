---
description: 将三菱电机无管道迷你分体式热泵和空调系统与 Home Assistant 集成。
ha_release: 2026.6
ha_domain: mitsubishi_comfort
---

**Mitsubishi Comfort** {% term integration "integration 集成" %} 将三菱电机无管道迷你分体式热泵和空调系统连接到 Home Assistant。它通过本地网络与每台室内机直接通信，实现低延迟控制，仅在初始设备发现和凭据获取时使用 Kumo Cloud 账户。

此集成支持室内机（完整气候控制）和 Kumo Station 室外机（仅温度监测）。

## 支持的设备

- **室内机**（无管道、有管道）
  - 控制：模式、温度、风速、导风板方向
  - 传感器：温度、湿度、滤网状态、Wi-Fi 信号
- **Kumo Station**（室外机，只读）
  - 传感器：室外温度、Wi-Fi 信号

## 前提条件

- 一个已注册三菱设备的 [Kumo Cloud](https://app.kumocloud.com) 账户
- 设备必须通过其 Wi-Fi 适配器连接到本地网络
- 在设置过程中，系统会要求您输入 Kumo Cloud 账户的**用户名**和**密码**。集成使用这些凭据来发现您的设备，并获取直接通信所需的本地 API 密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: 您的 Kumo Cloud 账户的电子邮箱地址。
Password:
  description: 您的 Kumo Cloud 账户的密码。
{% endconfiguration_basic %}

## 查找设备 IP 地址

Kumo Cloud 账户提供设备列表和凭据，但从不提供设备的本地 IP 地址。集成通过 DHCP 发现自动查找每个地址——包括在集成设置之前就已出现在网络上的设备——并在设备 IP 变化时记录新地址。当您的设备与 Home Assistant 处于同一网络时，自动发现功能有效。

如果设备位于不同的子网或 VLAN 上，DHCP 发现无法到达它。此时该设备尚无实体，集成会引发一个修复问题，您可以在其中手动输入 IP 地址：

1. 前往 {% my repairs title="**设置** > **系统** > **修复**" %}。
2. 选择 **Mitsubishi Comfort 设备没有本地 IP 地址** 问题。
3. 为每个列出的设备输入本地 IP 地址。每个字段都标有设备的 MAC 地址。
4. 将字段留空以继续等待该设备的 DHCP 发现。

{% tip %}
如果您手动设置了 IP 地址，请在路由器中为该设备分配固定 IP 地址（DHCP 保留），以确保地址不会随时间变化。
{% endtip %}

## 支持的功能

**Mitsubishi Comfort** 集成提供以下实体。

### 气候

每台室内机都作为一个气候实体呈现，具有以下功能：

- **HVAC 模式**：关闭、制冷、制热、除湿、仅送风、制热/制冷（自动）
  - 可用性取决于具体设备。
- **风速模式**：超静音、静音、低、强力、超强、自动
  - 可用风速档位数量取决于设备。
- **摆动模式**：水平、中水平、中点、中垂直、垂直、自动、摆动
  - 可用性取决于设备。
- **温度**：制冷和制热模式下为单一设定点，制热/制冷（自动）模式下为独立的高温和低温设定点。
  - 温度范围因设备和模式而异。

## 数据更新

Mitsubishi Comfort 集成每 60 秒{% term polling "polling 轮询" %}一次设备状态。当您发送命令（例如更改模式或调节温度）时，Home Assistant 会立即反映更改，而无需等待下一次轮询。

## 故障排除

### 设备显示但无实体或保持不可用状态

在设备的本地 IP 地址已知之前，它没有实体。集成通常通过 DHCP 发现来查找地址，这仅在设备与 Home Assistant 处于同一网络时有效。当任何设备缺少地址时，集成会引发一个修复问题，您可以在其中手动输入地址。请参阅[查找设备 IP 地址](#finding-device-ip-addresses)。

## 移除集成

{% include integrations/remove_device_service.md %}

移除集成将停止所有轮询并关闭与设备的连接。您的 Kumo Cloud 账户和设备设置不受影响。
