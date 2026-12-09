---
description: 将 Whirlpool 家电与 Home Assistant 集成的说明。
ha_release: '2022.10'
ha_domain: whirlpool
---

**Whirlpool Appliances** {% term integration %}（集成）允许您将 Whirlpool、Maytag、KitchenAid 和 Consul 家电连接到 Home Assistant。

## 支持的设备

以下家电已确认可以使用，但其他型号也可能正常工作。

空调：

- Whirlpool SPIW309A2WF
- Whirlpool SPIW312A2WF
- Whirlpool SPIW409A2WF

洗衣机：

- Whirlpool WTW6120HW2
- Whirlpool WTW8127LW1
- Maytag MHW8630HW0

烘干机：

- Whirlpool WGD8127LW3

## 前提条件

- 有效的 Whirlpool（或相关品牌）账户凭据。
- 已在官方 Whirlpool（或相关品牌）移动应用中注册的家电。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "您的 Whirlpool（或相关品牌）账户的用户名。"
Password:
    description: "您的 Whirlpool（或相关品牌）账户的密码。"
Region:
    description: "您的账户注册所在的区域。"
Brand:
    description: "移动应用的品牌。它可能与家电的品牌相同，也可能不同。"
{% endconfiguration_basic %}

## 支持的功能

此 {% term integration %} 将家电映射为 Home Assistant 中的实体（entity）。一台家电可能由一个或多个实体表示。

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [气候](#climate)
- [灯光](#light)
- [数字](#number)
- [选择](#select)
- [传感器](#sensor)

### 二进制传感器

二进制传感器平台提供以下功能：

- 洗衣机/烘干机机门的状态（打开/关闭）

### 按钮

按钮平台提供以下功能：

- 停止烤箱腔体的当前烹饪程序

### 气候

`whirlpool` 气候平台将 Whirlpool 空调系统集成到 Home Assistant 中，允许通过用户界面控制家电。当前室内温度也会显示在恒温器卡片上。

以下动作（action）也可用：

- [**set_hvac_mode**](/home-assistant/integrations/climate/#action-set-hvac-mode)（`off`、`heat`、`cool`、`fan_only`）
- [**目标温度**](/home-assistant/integrations/climate/#action-set-temperature)
- [**开启/关闭**](/home-assistant/integrations/climate/#action-turn-on)
- [**风扇模式**](/home-assistant/integrations/climate/#action-set-fan-mode)（`low`、`medium`、`high`）
- [**摆风模式**](/home-assistant/integrations/climate/#action-set-swing-mode)（`off`、`horizontal`）

### 灯光

灯光平台提供以下功能：

- 打开或关闭烤箱腔体的灯

具有两个腔体的烤箱为上腔体和下腔体提供单独的灯光实体。

### 数字

数字平台为烤箱提供以下实体：

- **目标温度**：设置烤箱腔体的目标温度，同时保持当前的烹饪模式。

{% important %}
如果烤箱处于空闲状态，设置目标温度将以设定的温度启动烘焙循环。
{% endimportant %}

### 选择

选择平台为冰箱提供以下实体：

- **温度级别**：设置冰箱的温度级别。可用选项为 `-4 °C`、`-2 °C`、`0 °C`、`3 °C` 和 `5 °C`。

选择平台为烤箱提供以下实体：

- **烹饪模式**：设置烤箱腔体的烹饪模式，同时保持当前的目标温度。选择 `Standby` 将通过停止当前烹饪来关闭烤箱。

### 传感器

`whirlpool` 传感器平台将 Whirlpool 洗衣机和烘干机系统集成到 Home Assistant 中，允许将机器状态、剩余时间以及“即洗”（wash & go）储水罐填充状态作为每台设备的传感器进行查看。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
