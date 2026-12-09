---
description: 如何在 Home Assistant 中集成 System Nexa 2 设备。
ha_release: 2026.3
ha_domain: systemnexa2
---

**System Nexa 2** {% term integration %} 允许您集成来自 [Nexa](https://nexa.se/smarta-hem/system-nexa-2) 的 **System Nexa 2** 设备。

## 使用场景

System Nexa 2 集成可将您的灯具、开关和智能插座接入 Home Assistant，帮助您打造真正的智能家居。以下是此集成的一些使用方式：

- 自动化您的照明和电器
   - 创建自动化，在日落时开灯、离家时关闭设备，或根据室外温度和您的日历控制汽车加热器，确保早晨通勤前车内温暖。
- 增强隐私与安全
   - 禁用云端访问，使所有通信保持在本地，确保设备在没有互联网连接的情况下也能正常工作。
- 减少光污染
   - 在夜间关闭卧室设备的指示灯 LED，营造更好的睡眠环境。
- 智能家居儿童防护
   - 禁用特定设备上的物理按钮，防止儿童开启或关闭关键设备。
- 与现有遥控器集成
   - 启用 433 MHz 通信，在 Home Assistant 自动化的同时继续使用您现有的遥控器。

## 支持的设备

以下设备已知受此集成支持：

- WBD-01 嵌入式调光器
- WBR-01 嵌入式开关/继电器
- WPO-01 室外智能插座
- WPR-01 室内智能插座
- WPD-01 室内调光插座

## 前提条件

1. 打开应用商店并安装 **Nexa Hem** 应用。
2. 创建一个账户。
3. 通过将设备接入您的 Wi-Fi 来添加设备，确保其所在的网络可从 Home Assistant 访问。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "设备的 IP 地址/主机名。您可以在 **Nexa Hem** 应用中找到它：选择您的设备 > **Network** > **IP**。"
{% endconfiguration_basic %}

## 支持的功能

### 灯

- **调光器**
  - **描述**：控制可调光灯具，亮度可调节。
  - **适用设备**：WBD-01、WPD-01
  - **备注**：支持 0-100% 的亮度控制

### 传感器

- **信号强度**
  - **描述**：Wi-Fi 信号强度（dBm）。
  - **适用设备**：全部
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 开关

- **继电器**
  - **描述**：打开或关闭开关继电器。
  - **适用设备**：WBR-01、WPO-01、WPR-01
- **433 MHz**
  - **描述**：控制设备是否使用 433 MHz 通信。
  - **适用设备**：全部
- **云端访问**
  - **描述**：控制是否允许设备进行云端访问。
  - **适用设备**：全部
- **物理按钮**
  - **描述**：控制设备上的内置按钮是否对设备产生作用。
  - **适用设备**：全部
- **LED**
  - **描述**：控制设备上的内置 LED 是否在任何时候都点亮。
  - **适用设备**：全部

## 已知限制

目前此集成不支持以下功能：

- 调光配置（最低/最高亮度级别、调光模式）
- 设备本地定时/计时器（但可以通过 Home Assistant 实现）
- 添加遥控发射器以控制设备
- 断电后设置模式
- 更新 Wi-Fi 设置
- 固件升级
- 本地身份验证

## 数据更新

**System Nexa 2** 设备会直接向 Home Assistant 推送数据，使设备状态变化（如继电器状态和设置：433 MHz、云端访问、物理按钮和 LED）能够立即更新。

## 示例

### 夜间关闭 LED

在夜间自动关闭设备指示灯 LED，以减少卧室的光污染。

```yaml
automation:
  - alias: "Turn off bedroom device LEDs at night"
    triggers:
      - trigger: time
        at: "22:00:00"
    actions:
      - action: switch.turn_off
        target:
          entity_id:
            - switch.bedroom_switch_led
            - switch.bedroom_dimmer_led

  - alias: "Turn on bedroom device LEDs in morning"
    triggers:
      - trigger: time
        at: "07:00:00"
    actions:
      - action: switch.turn_on
        target:
          entity_id:
            - switch.bedroom_switch_led
            - switch.bedroom_dimmer_led
```

### 基于温度的汽车加热器自动化

在室外温度较低时，在早晨通勤前自动启动汽车加热器。

```yaml
automation:
  - alias: "Preheat car on cold mornings"
    triggers:
      - trigger: time
        at: "06:30:00"
    conditions:
      - condition: numeric_state
        entity_id: sensor.outdoor_temperature
        below: 5
      - condition: time
        weekday:
          - mon
          - tue
          - wed
          - thu
          - fri
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.garage_car_heater
      - delay:
          minutes: 30
      - action: switch.turn_off
        target:
          entity_id: switch.garage_car_heater
```

## 故障排除

### 无法添加设备

#### 症状：设备未被发现

在尝试设置集成时，设备未被自动发现。

##### 描述

设备可能由于网络问题而无法被发现，或者自动发现在您的网络上无法正常工作。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 打开 **Nexa Hem** 应用，确认您的设备已连接且工作正常。
2. 如果设备出现在应用中：
   - 在 **Nexa Hem** 应用中打开设备详情。
   - 前往 **Network** > **IP** 查看设备的 IP 地址。
3. 在 Home Assistant 中手动添加集成：
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 选择 **Add integration** 并搜索 **System Nexa 2**。
   - 输入您在 **Nexa Hem** 应用中找到的 IP 地址。

## 重新配置

设置完成后，可以通过重新配置集成来更改用于访问 **System Nexa 2** 设备的主机名或 IP 地址。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择您要更新的 **System Nexa 2** 集成条目。
3. 打开该条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
4. 输入新的主机名或 IP 地址。
5. 选择 **Submit** 以完成重新配置。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
