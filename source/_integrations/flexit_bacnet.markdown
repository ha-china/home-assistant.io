---
description: 有关如何将 Flexit 新风机组集成到 Home Assistant 的说明。
ha_release: 2024.1
ha_domain: flexit_bacnet
---

将 [Flexit](https://www.flexit.no/en/) Nordic 系列新风机组集成到 Home Assistant 中。

## 前提条件

您的 Flexit 设备应配备以太网端口，且无需额外的模块。此集成通过以太网使用 BACnet 协议进行通信。

要配置此集成，您需要获取设备的 IP 地址和设备 ID（Device ID）。

1. 在手机上打开 Flexit Go 应用。
2. 在主屏幕上，选择**查找产品**按钮。
3. 选择您的设备并选择**连接**。
4. 输入安装商代码（默认：1000）并选择**登录**。
5. 前往**更多** > **安装商** > **通信** > **BACnet 设置**。
6. 记下**IP 地址**和**设备 ID**。

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "您的 Flexit Nordic 设备的 IP 地址。"
Device ID:
  description: "您的 Flexit Nordic 设备的设备 ID。通常为 2。"
{% endconfiguration_basic %}

## 平台

此集成支持以下平台。

### 空调（Climate）

此集成添加了一个空调实体（entity），带有预设通风模式和风扇模式的控制，并具有温度状态。

### 传感器（Sensor）

此集成添加了多个传感器实体，用于读取设备的不同数据。目前支持以下传感器：

 - 室外空气温度
 - 送风温度
 - 排风温度
 - 抽气温度
 - 抽气湿度（仅限内置湿度传感器的机组）
 - 房间温度
 - 壁炉通风剩余时长
 - 快速通风剩余时长
 - 送风风扇控制信号
 - 送风风扇
 - 排风风扇控制信号
 - 排风风扇
 - 电加热器功率
 - 空气滤网运行时间
 - 热交换器效率
 - 热交换器转速

### 二进制传感器（Binary sensor）

此集成添加了一个名为 _Air filter polluted_（滤网已污染）的二进制传感器实体，用于提示是否需要更换机组内的滤网。

### 数字（Number）

此集成添加了用于设置各模式下风扇设定值的实体：

 - 离家（Away）
 - 在家（Home）
 - 壁炉（Fireplace）
 - 高速（High）
 - 抽油烟机（Cooker hood）

此集成还添加了用于设置剩余时间（分钟）的实体：

 - 壁炉模式运行时间（以分钟为单位）

### 开关（Switch）

此集成添加了以下开关：

- _Electric heater_（电加热器），用于控制机组内的加热元件。

### 关于关闭设备的说明

Flexit 建议不要在面向普通用户的界面中提供关闭机组的功能。因此，该功能将来会从此集成中移除。

关闭机组的后果可能代价高昂且影响广泛。例如，在冰点温度下可能会出现冷凝问题，转轮式热交换器也可能会结冰。

如果您需要关闭机组，请务必采取所有必要的预防措施，例如为系统安装防冻风阀。

此外，Flexit 建议在更换滤网之前先将机组从电源插座上拔下。为防止损坏，在拔下设备电源之前，请务必先从控制面板（或将来通过 Home Assistant 中的动作）启动受控关机。

## 数据更新

此集成默认每 60 秒{% term polling "polling 轮询" %}一次 Flexit 设备的数据。此间隔不可配置。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
