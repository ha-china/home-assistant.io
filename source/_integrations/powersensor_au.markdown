---
title: Powersensor
description: 如何将 Powersensor 插座和传感器与 Home Assistant 集成的说明。
ha_release: 2026.12
ha_domain: powersensor_au
related:
  - url: https://dius.github.io/homeassistant-powersensor/
    title: Powersensor 外部集成文档
---

**Powersensor** {% term integration %} 集成可将 [Powersensor](https://www.powersensor.com.au) 设备接入 Home Assistant。该集成让您可以查看 Powersensor 插座和传感器的数据，并在自动化中使用它们。

## 支持的设备

以下设备已知可被该集成支持：

- 固件版本 >=8129 的 Powersensor 插座
- 固件版本 >=8129 的 Powersensor 传感器

## 不支持的设备

运行固件版本 <8129 的设备不受支持，应进行升级；不过固件版本 >=8100 的设备在 Home Assistant 中可能具有部分功能。

## 前提条件

在设置此集成之前，请确保满足以下条件：

- 您的 Powersensor 插座已通电并连接到 Wi-Fi，且与 Home Assistant 处于同一网络
- 您的 Powersensor 传感器位于至少一个插座的信号范围内
  - 传感器不会通过本地网络发送数据。它们通过蓝牙将数据发送到附近的插座，由插座转发给 Home Assistant。
- 您的插座和传感器已在 Powersensor 移动应用中完成设置
  - 该应用会引导您安装插座和传感器。Home Assistant 不使用该应用，因此即使您之后删除它，集成仍会继续工作。但您仍需要该应用来对安装进行更改，例如添加传感器或重新安装传感器以测量其他对象。
- 您的设备运行固件版本 8129 或更高（可通过 Powersensor 移动应用检查）
- Home Assistant 与您的 Powersensor 插座之间允许 UDP 和组播流量
  - Home Assistant 使用 mDNS 发现您的插座，而 mDNS 依赖组播。如果您的网络阻止组播（例如在不同 VLAN 之间），Home Assistant 将无法发现您的插座。

{% include integrations/config_flow.md %}

## 重新配置

每个 Powersensor 传感器都有一个角色，用于描述它所测量的对象：您家的市电供应、太阳能电池板、水，或单个电器。角色决定了传感器拥有哪些实体，以及家庭视图使用哪些传感器。传感器通常会根据您在 Powersensor 应用中的设置方式自行报告其角色。

一些较旧的传感器（第 6 版）可能会丢失其角色，例如在电池耗尽时，并且不再重新报告。您可以在 Home Assistant 中设置这些传感器的角色：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **Powersensor** 集成上，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
3. 选择所示传感器的 **Role**，然后选择 **Next** 以转到下一个传感器。
4. 对于最后一个传感器，选择 **Submit**。Home Assistant 会重新加载集成以应用新角色。

传感器自行报告的角色始终具有最高优先级。如果传感器报告了不同的角色，它将替换您在此处设置的角色。要更改自行报告角色的传感器的角色，请在 Powersensor 应用中从您的安装中移除该传感器，然后以新角色重新安装。

集成找到至少一个传感器后，您就可以重新配置它。

## 支持的功能

**Powersensor** 集成提供以下实体。

### 传感器

传感器拥有哪些实体取决于其角色。

- **Battery**
  - **Description**：传感器的电池电量。这是一个估计值，请参阅[已知限制](#known-limitations)。
  - **Available for**：所有传感器
- **Power**
  - **Description**：传感器测量的功率。
  - **Available for**：具有市电、太阳能或电器角色的传感器
- **Energy**
  - **Description**：传感器测量的总能量。传感器测量双向流动的能量，因此该值既可能上升也可能下降。
  - **Available for**：具有市电、太阳能或电器角色的传感器
- **Volume flow rate**
  - **Description**：传感器测量的水流速率。
  - **Available for**：具有水角色的传感器
  - **Remarks**：如果它一直不可用，请参阅[故障排除](#troubleshooting)。
- **Water**
  - **Description**：传感器测量的总水量。
  - **Available for**：具有水角色的传感器
  - **Remarks**：如果它一直不可用，请参阅[故障排除](#troubleshooting)。
- **Device role**
  - **Description**：传感器当前的角色。如果传感器尚无角色，则显示 **Unknown**，请参阅[重新配置](#reconfiguration)。如果传感器报告了 Home Assistant 不支持的角色，则显示 **Unsupported**。
  - **Available for**：所有传感器
  - **Remarks**：诊断实体
- **Signal strength (Bluetooth)**
  - **Description**：传感器与转发其数据的插座之间的蓝牙信号强度。
  - **Available for**：所有传感器
  - **Remarks**：诊断实体

### 插座

每个插座都有以下实体。

- **Power**
  - **Description**：连接到插座的电器使用的功率。
- **Voltage**
  - **Description**：插座处的市电电压。
  - **Remarks**：此实体默认禁用
- **Apparent current**
  - **Description**：连接到插座的电器汲取的总电流。
  - **Remarks**：此实体默认禁用
- **Active current**
  - **Description**：与电压同相并向电器输送功率的那部分电流。
  - **Remarks**：此实体默认禁用
- **Reactive current**
  - **Description**：与电压不同相且不向电器输送功率的那部分电流。
  - **Remarks**：此实体默认禁用
- **Energy**
  - **Description**：连接到插座的电器使用的总能量。
- **Device role**
  - **Description**：插座的角色，始终为 **Appliance**。
  - **Remarks**：诊断实体

### 家庭视图

该集成会添加一个 **Household view** 设备，将您的市电和太阳能传感器的读数合并为整个家庭的各项数据。一旦 Home Assistant 找到市电传感器，其实体就会出现。一旦同时找到太阳能传感器，太阳能相关实体就会出现。

- **Power - home use**
  - **Description**：您的家庭正在使用的功率。
  - **Available for**：拥有市电传感器的家庭
- **Power - from grid**
  - **Description**：您的家庭从电网汲取的功率。
  - **Available for**：拥有市电传感器的家庭
- **Energy - home usage**
  - **Description**：您的家庭已使用的总能量。
  - **Available for**：拥有市电传感器的家庭
- **Energy - from grid**
  - **Description**：您的家庭已从电网汲取的总能量。
  - **Available for**：拥有市电传感器的家庭
- **Power - to grid**
  - **Description**：您的家庭正输送到电网的功率。
  - **Available for**：同时拥有市电传感器和太阳能传感器的家庭
- **Power - solar generation**
  - **Description**：您的太阳能电池板正在产生的功率。
  - **Available for**：同时拥有市电传感器和太阳能传感器的家庭
- **Energy - to grid**
  - **Description**：您的家庭已输送到电网的总能量。
  - **Available for**：同时拥有市电传感器和太阳能传感器的家庭
- **Energy - solar generation**
  - **Description**：您的太阳能电池板已产生的总能量。
  - **Available for**：同时拥有市电传感器和太阳能传感器的家庭

## 动作

此集成不提供任何自定义动作。

## 已知限制

- 家庭视图仅在所有传感器都在报告数据时才计算各项数据。如果您的市电或太阳能传感器停止报告，家庭视图实体会保留其最后的值并停止更新，直到它重新开始报告。如果您的家庭不再使用太阳能（例如搬家后），请在 Powersensor 应用中重新设置您的插座和传感器，然后移除该集成并重新添加。
- 该集成在每个网络上仅支持一个 Powersensor 安装。一个安装包含一个市电传感器和至多一个太阳能传感器，而 Home Assistant 无法判断插座或传感器属于哪个安装。如果您的网络上有多个市电或太阳能传感器（因为有多个安装，或某个安装设置不正确），家庭视图会合并来自错误传感器的读数并显示错误的数据。每个传感器自身的实体仍会显示正确的值。要解决此问题，请将安装恢复出厂设置，并在 Powersensor 应用中重新设置。
- 更改传感器的角色不会移除属于其先前角色的实体。角色更改通常是暂时的，移除这些实体也会移除它们记录的历史数据。Home Assistant 重启后，不再匹配传感器角色的实体将显示为不可用，您可以删除不再需要的实体。
- 您在 Home Assistant 中设置的角色会在传感器自行报告角色时立即被替换。要更改自行报告角色的传感器的角色，请在 Powersensor 应用中从您的安装中移除该传感器，然后以新角色重新安装。
- 传感器在 Home Assistant 中不会与特定插座绑定。信号范围内的任何插座都可以转发传感器的数据，当传感器无法连接到当前插座时，它会转移到另一个插座。如果您移除一个插座，其传感器可能需要几个小时才能找到另一个插座，在此之前它们的实体将不可用。
- 电池电量是根据电池电压估算的，因此只是近似值。

## 故障排除

{% details "Water sensor entities stay unavailable" %}

### 症状：Volume flow rate 和 Water 显示为不可用

水传感器的 **Volume flow rate** 和 **Water** 实体显示为不可用且不更新。

#### 解决方法

水传感器可能缺少其水表量程设置。要设置它：

1. 在 Powersensor 应用中，打开水传感器的设备页面。
2. 设置 **Water meter scale**。

{% enddetails %}

## 移除设备

要从 Home Assistant 中移除不再使用的插座或传感器：

1. 拔下插座，或关闭传感器。
2. 等待大约 5 分钟，直到 Home Assistant 停止从其接收数据。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Powersensor**，然后选择该设备。
4. 选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Delete**。

仍在网络上的设备无法被删除，因为它会随下一次读数重新出现。家庭视图无法被删除。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
