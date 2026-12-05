---
description: 通过云 API 将 MyNeomitis 设备（散热器、毛巾架、继电器、地暖）连接到 Home Assistant。
ha_release: 2026.3
ha_domain: myneomitis
---

**MyNeomitis** {% term integration %} 将您的 [Axenco](https://www.axenco.com/) MyNeomitis 供暖和能源管理设备连接到 Home Assistant。通过此集成，您可以直接从 Home Assistant 控制您的设备，例如电散热器、毛巾架和地暖。

## 前提条件

- 通过 MYNEOMITIS 应用创建 MyNeomitis 账户。
- 使用该应用将您的设备添加到账户中。

## 支持的设备

- 带鼓风机的 Eftair 毛巾架
- Ebath 毛巾架
- Estyle 辐射板加热器
- Efluid 散热器
- Myneo Fluid 散热器
- Myneo stat 温控器
- Myneo Link 智能 Wi-Fi 开关

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: 与您的 MyNeomitis 账户关联的电子邮件地址。
Password:
  description: 您的 MyNeomitis 账户的密码。
{% endconfiguration_basic %}

## 使用场景

- 控制温度并更改运行模式。
- 允许您在 Home Assistant 界面中查看和编辑每周计划。
- 允许您监控兼容产品的能耗。

## 支持的功能

**MyNeomitis** 集成提供以下实体：

### Climate

- **Climate**（`climate`）
  - **描述**：控制支持的散热器、温控器和毛巾架的温度、预设模式和 HVAC 模式。
  - **功能**：设置目标温度、更改预设，以及在制热/制冷/关闭之间切换（在支持的情况下）。
  - **预设**：`Comfort`、`Comfort +`、`Eco`、`Eco -1`、`Eco -2`、`Frost protection`、`Boost`、`Setpoint`、`Standby`。
  - **适用于设备**：EV30、ECTRL、ESTAT、RSS-ECTRL、NTD、ETRV 型号

### Select

- **Pilot wire mode**（`pilote`）
  - **描述**：通过导线（pilot wire）控制供暖设备的运行模式。
  - **选项**：`Comfort`、`Comfort +`、`Eco`、`Eco -1`、`Eco -2`、`Frost protection`、`Boost`、`Setpoint`、`Standby`、`Auto`
  - **适用于设备**：不带继电器模式的 EWS 设备

- **Switch mode**（`relais`）
  - **描述**：控制智能开关/继电器设备的运行模式。
  - **选项**：`On`、`Off`、`Auto`
  - **适用于设备**：带继电器模式的 EWS 设备

- **Underfloor heating mode**（`ufh`）
  - **描述**：控制地暖以制热还是制冷模式运行。
  - **选项**：`Heating`、`Cooling`
  - **适用于设备**：UFH 设备

## 数据更新

**MyNeomitis** 集成从 Axenco 云 API 接收实时更新。设备状态变化会立即推送到 Home Assistant，无需 {% term polling %}。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
