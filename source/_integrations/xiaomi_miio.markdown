---
description: 有关如何在 Home Assistant 中使用 Xiaomi Home 集成接入小米设备的说明。
ha_release: 0.51
ha_domain: xiaomi_miio
---

**Xiaomi Home** {% term integration %} 集成支持以下设备：

- [小米网关](#xiaomi-gateway)
- [小米设备追踪器](#xiaomi-device-tracker)
- [小米空气净化器、加湿器和落地扇](#xiaomi-air-purifier-air-humidifier-and-standing-fan)
- [小米空气质量监测仪](#xiaomi-air-quality-monitor)
- [小米红外遥控器](#xiaomi-ir-remote)
- [小米米家扫地机器人](#xiaomi-mi-robot-vacuum)
- [小米飞利浦灯具](#xiaomi-philips-light)
- [小米智能 Wi-Fi 插座和智能插线板](#xiaomi-smart-wi-fi-socket-and-smart-power-strip)

## 前提条件

大多数 Xiaomi Home 设备通过 Home Assistant 用户界面进行配置。
[小米设备追踪器](#xiaomi-device-tracker)和[小米红外遥控器](#xiaomi-ir-remote)需要手动进行 YAML 配置。

在将设备添加到 Home Assistant 之前：

1. 安装 Xiaomi Home 应用并登录您的账户。
2. 将设备添加到 Xiaomi Home 应用中。
3. 使用 Xiaomi Home 应用，而不是厂商专属应用（例如 Roborock 应用）。

{% note %}
Xiaomi Home 设备可能无法跨子网或 VLAN 被发现。
有关网络要求和可能的解决方案，请参阅 [python-miio 故障排除指南](https://python-miio.readthedocs.io/en/latest/troubleshooting.html#discover-devices-across-subnets)。
{% endnote %}

{% include integrations/config_flow.md %}

在设置过程中，输入您的 Xiaomi Home 账户凭据，并选择您在 Xiaomi Home 应用中使用的服务器区域。
Home Assistant 会获取设备的连接信息和 API 令牌，然后通过本地网络连接到设备。

如果您无法使用 Xiaomi Home 账户，请选择**手动配置（不推荐）**。
您需要设备的 IP 地址和 32 位字符的 API 令牌。
有关查找 API 令牌的说明，请参阅[获取访问令牌](#retrieving-the-access-token)。

{% configuration_basic %}
Username:
  description: 您的 Xiaomi Home 账户的电子邮件地址或用户名。
Password:
  description: 您的 Xiaomi Home 账户的密码。
Server region:
  description: 您在 Xiaomi Home 应用中使用的服务器区域。区域列表请参阅[国家服务器列表](https://www.openhab.org/addons/bindings/miio/#country-servers)。
Configure manually (not recommended):
  description: 打开此选项，使用设备的 IP 地址和 API 令牌（而不是您的 Xiaomi Home 账户）来设置设备。
IP address:
  description: 设备的 IP 地址。仅在手动设置设备且 Home Assistant 尚未发现该设备时才需要。
API token:
  description: 设备的 32 位字符 API 令牌。
{% endconfiguration_basic %}

## 故障排除

{% details "Devices on different subnets are not discovered" %}

### 症状：设备未被发现

当您的 Xiaomi Home 设备与 Home Assistant 位于不同子网或 VLAN 时，无法被发现。

#### 描述

Xiaomi Home 设备可能无法跨子网或 VLAN 进行通信。

#### 解决方法

有关网络要求和可能的解决方案，请参阅 [python-miio 故障排除指南](https://python-miio.readthedocs.io/en/latest/troubleshooting.html#discover-devices-across-subnets)。

{% enddetails %}

{% details "Roborock vacuum is not detected" %}

### 症状：扫地机器人未被检测到

Xiaomi Home 集成无法发现您的 Roborock 扫地机器人。

#### 描述

Xiaomi Home 集成要求扫地机器人连接到 Xiaomi Home 应用，而不是 Roborock 应用。

#### 解决方法

将扫地机器人连接到 Xiaomi Home 应用。
更多信息请参阅 [python-miio 故障排除指南](https://python-miio.readthedocs.io/en/latest/troubleshooting.html#roborock-vacuum-not-detected)。

{% enddetails %}

{% details "Connection is intermittent" %}

### 症状：设备间歇性不可用

设备在 Home Assistant 中会周期性地停止响应。

#### 描述

网络访问被阻断可能导致设备停止响应，直到其内部看门狗重启其软件。

#### 解决方法

如果您阻断了扫地机器人的互联网访问，请将防火墙配置为拒绝连接（`REJECT`），而不是静默丢弃（`DROP`）。
更多信息请参阅 [python-miio 故障排除指南](https://python-miio.readthedocs.io/en/latest/troubleshooting.html#intermittent-connection-issues-timeouts-xiaomi-vacuum)。

{% enddetails %}

## 小米网关

Xiaomi Home {% term integration %} 集成允许您控制网关及其连接的子设备。

### 支持的小米网关型号

| 网关               | 型号                        | Zigbee ID             | Home Assistant 支持      |
| ------------------ | --------------------------- | --------------------- | ---------------------- |
| 欧洲版             | `ZHWG11LM-763`, `DGNWQ05LM` | `lumi.gateway.mieu01` | 使用 Xiaomi Home 凭据支持 |
| Aqara 空调伴侣     | `KTBL11LM`                  | `lumi.acpartner.v3`   | 支持                   |
| Aqara 网关         | `ZHWG11LM`                  | `lumi.gateway.aqhm01` | 支持                   |
| 中国版             | `DGNWG02LM`                 | `lumi.gateway.v3`     | 支持                   |
| Mijia Zigbee 3.0   | `ZNDMWG03LM`                | `lumi.gateway.mgl03`  | 支持                   |
| Aqara 空调伴侣     | `KTBL01LM`                  | `lumi.acpartner.v1`   | 未测试                 |
| Mi 空调伴侣        | `KTBL02LM`                  | `lumi.acpartner.v2`   | 未测试                 |

### 通过 Xiaomi Home 获取已连接的子设备

某些网关（例如 `lumi.gateway.mieu01`）无法在本地获取已连接的子设备。
要添加其子设备，请使用 Xiaomi Home 服务。

1. 在设置过程中，提供您的 Xiaomi Home 账户凭据。
2. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
3. 选择 **Xiaomi Home**，然后选择网关旁边的齿轮图标 {% icon "mdi:cog-outline" %}（**配置**）。
4. 打开**使用 Xiaomi Home 服务获取已连接的子设备**，然后选择**提交**。

Home Assistant 会从 Xiaomi Home 获取子设备，然后通过本地网络控制它们并接收其状态更新。
如果需要凭据但尚未提供，Home Assistant 将启动重新认证流程。

### 网关功能

- **警报**：布防或撤防网关警报，并显示其处于离家布防、已撤防还是布防中状态。
- **灯**：打开或关闭网关灯，并设置其亮度和颜色。
- **照度**：显示网关测量的照度，单位为勒克斯（lux）。

### 支持的子设备

Home Assistant 支持以下子设备：

- **温湿度传感器（WSDCGQ01LM）**
  - Zigbee ID：`lumi.sensor_ht`
  - 功能：温度和湿度传感器
- **温湿度传感器（WSDCGQ11LM）**
  - Zigbee ID：`lumi.weather.v1`
  - 功能：温度、湿度和气压传感器
- **单键墙壁开关（QBKG11LM）**
  - Zigbee ID：`lumi.ctrl_ln1`
  - 功能：开/关和切换控制，以及负载功率传感器
- **单键墙壁开关（QBKG11LM）**
  - Zigbee ID：`lumi.ctrl_ln1.aq1`
  - 功能：开/关和切换控制，以及负载功率传感器
- **单键零火墙壁开关（QBKG04LM）**
  - Zigbee ID：`lumi.ctrl_neutral1.v1`
  - 功能：开/关和切换控制
- **双键墙壁开关（QBKG12LM）**
  - Zigbee ID：`lumi.ctrl_ln2`
  - 功能：开/关和切换控制，以及负载功率传感器
- **双键墙壁开关（QBKG12LM）**
  - Zigbee ID：`lumi.ctrl_ln2.aq1`
  - 功能：开/关和切换控制，以及负载功率传感器
- **双键零火墙壁开关（QBKG03LM）**
  - Zigbee ID：`lumi.ctrl_neutral2`
  - 功能：开/关和切换控制
- **D1 三键墙壁开关（QBKG26LM）**
  - Zigbee ID：`lumi.switch.n3acn3`
  - 功能：开/关和切换控制，以及负载功率传感器
- **D1 三键零火墙壁开关（QBKG25LM）**
  - Zigbee ID：`lumi.switch.l3acn3`
  - 功能：开/关和切换控制，以及负载功率传感器
- **墙壁插座（QBCZ11LM）**
  - Zigbee ID：`lumi.ctrl_86plug.v1`
  - 功能：开/关和切换控制
- **墙壁插座（QBCZ11LM）**
  - Zigbee ID：`lumi.ctrl_86plug.aq1`
  - 功能：开/关和切换控制，以及负载功率传感器
- **插头（ZNCZ02LM）**
  - Zigbee ID：`lumi.plug`
  - 功能：开/关和切换控制，以及负载功率传感器
- **继电器（LLKZMK11LM）**
  - Zigbee ID：`lumi.relay.c2acn01`
  - 功能：开/关和切换控制，以及负载功率传感器
- **智能 E27 灯泡（ZNLDP12LM）**
  - Zigbee ID：`lumi.light.aqcn02`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 E27 白光灯泡（LED1545G12）**
  - Zigbee ID：`ikea.light.led1545g12`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 E27 白光灯泡（LED1546G12）**
  - Zigbee ID：`ikea.light.led1546g12`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 E12 白光灯泡（LED1536G5）**
  - Zigbee ID：`ikea.light.led1536g5`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 GU10 白光灯泡（LED1537R6）**
  - Zigbee ID：`ikea.light.led1537r6`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 E27 白光灯泡（LED1623G12）**
  - Zigbee ID：`ikea.light.led1623g12`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 GU10 白光灯泡（LED1650R5）**
  - Zigbee ID：`ikea.light.led1650r5`
  - 功能：开/关、亮度和色温控制
- **IKEA 智能 E12 白光灯泡（LED1649C5）**
  - Zigbee ID：`ikea.light.led1649c5`
  - 功能：开/关、亮度和色温控制

### 可识别但不支持的子设备

Home Assistant 可以识别这些子设备，但不会为它们创建实体。

每项列出了设备名称、型号和 Zigbee ID。

- **按钮**（WXKG01LM）：`lumi.sensor_switch`
- **按钮**（WXKG11LM 2015）：`lumi.sensor_switch.aq2`
- **按钮**（WXKG12LM）：`lumi.sensor_switch.aq3`
- **按钮**（WXKG11LM 2018）：`lumi.remote.b1acn01`
- **魔方**（MFKZQ01LM）：`lumi.sensor_cube.v1`
- **魔方**（MFKZQ01LM）：`lumi.sensor_cube.aqgl01`
- **人体传感器**（RTCGQ01LM）：`lumi.sensor_motion`
- **人体传感器**（RTCGQ11LM）：`lumi.sensor_motion.aq2`
- **门窗传感器**（MCCGQ01LM）：`lumi.sensor_magnet`
- **门窗传感器**（MCCGQ11LM）：`lumi.sensor_magnet.aq2`
- **振动传感器**（DJT11LM）：`lumi.vibration.aq1`
- **Honeywell 烟雾报警器**（JTYJ-GD-01LM/BW）：`lumi.sensor_smoke`
- **Honeywell 天然气报警器**（JTQJ-BF-01LM/BW）：`lumi.sensor_natgas`
- **水浸传感器**（SJCGQ11LM）：`lumi.sensor_wleak.aq1`
- **无线单键开关**（WXKG03LM 2016）：`lumi.sensor_86sw1.v1`
- **无线单键开关**（WXKG03LM 2018）：`lumi.remote.b186acn01`
- **D1 无线单键开关**（WXKG06LM）：`lumi.remote.b186acn02`
- **无线双键开关**（WXKG02LM 2016）：`lumi.sensor_86sw2.v1`
- **无线双键开关**（WXKG02LM 2018）：`lumi.remote.b286acn01`
- **D1 无线双键开关**（WXKG07LM）：`lumi.remote.b286acn02`
- **窗帘**（ZNCLDJ11LM）：`lumi.curtain`
- **窗帘**（ZNGZDJ11LM）：`lumi.curtain.aq2`
- **窗帘 B1**（ZNCLDJ12LM）：`lumi.curtain.hagl04`
- **门锁 S1**（ZNMS11LM）：`lumi.lock.aq1`
- **门锁 S2**（ZNMS12LM）：`lumi.lock.acn02`
- **门锁 S2 pro**（ZNMS13LM）：`lumi.lock.acn03`
- **Vima 转锁**（A6121）：`lumi.lock.v1`
- **温控器 S2**（KTWKQ03ES）：`lumi.airrtc.tcpecn02`

## 小米设备追踪器

小米 Mi Wi-Fi 中继器 2 设备追踪器需要手动进行 YAML 配置。
它会报告与中继器关联的 Wi-Fi 客户端。

### 配置设备追踪器

要配置设备追踪器，请将其 IP 地址和访问令牌添加到您的 {% term "`configuration.yaml`" %} 文件中。
有关查找访问令牌的说明，请参阅[获取访问令牌](#retrieving-the-access-token)。

```yaml
device_tracker:
  - platform: xiaomi_miio
    host: 192.168.130.73
    token: YOUR_TOKEN
```

{% configuration %}
host:
  description: 您的小米设备的 IP 地址。
  required: true
  type: string
token:
  description: 您的小米 Mi Wi-Fi 中继器 2 的访问令牌。
  required: true
  type: string
{% endconfiguration %}

## 小米空气净化器、加湿器和落地扇

空气净化器、加湿器和落地扇使用多个平台，让您能够设置设备的控制模式和参数。

### 支持的设备型号

以下列表显示了每个设备的名称和型号 ID。

- **空气净化器**：`zhimi.airpurifier.v1`
- **空气净化器 2**（FJY4006CN）：`zhimi.airpurifier.v2`
- **空气净化器 V3**：`zhimi.airpurifier.v3`
- **空气净化器 V5**：`zhimi.airpurifier.v5`
- **空气净化器 Pro**：`zhimi.airpurifier.v6`
- **空气净化器 Pro V7**：`zhimi.airpurifier.v7`
- **空气净化器 2（mini）**：`zhimi.airpurifier.m1`
- **空气净化器（mini）**：`zhimi.airpurifier.m2`
- **空气净化器 MA1**：`zhimi.airpurifier.ma1`
- **空气净化器 MA2**：`zhimi.airpurifier.ma2`
- **空气净化器 2S**：`zhimi.airpurifier.mc1`
- **空气净化器 Super**：`zhimi.airpurifier.sa1`
- **空气净化器 Super 2**：`zhimi.airpurifier.sa2`
- **空气净化器 3（2019）（AC-M6-SC）**：`zhimi.airpurifier.ma4`
- **空气净化器 3H（2019）**：`zhimi.airpurifier.mb3`
- **空气净化器 Pro H**：`zhimi.airpurifier.va1`
- **空气净化器 Pro H 欧洲版**：`zhimi.airpurifier.vb2`
- **空气净化器 3C**：`zhimi.airpurifier.mb4`
- **空气净化器 3C**：`zhimi.airp.mb4a`
- **空气净化器 ZA1**：`zhimi.airpurifier.za1`
- **空气净化器 4（AC-M16-SC）**：`zhimi.airp.mb5`
- **空气净化器 4 PRO（AC-M15-SC）**：`zhimi.airp.vb4`
- **新风机 A1（MJXFJ-150-A1）**：`dmaker.airfresh.a1`
- **新风机 VA2**：`zhimi.airfresh.va2`
- **新风机 VA4**：`zhimi.airfresh.va4`
- **新风机 T2017（MJXFJ-300-G1）**：`dmaker.airfresh.t2017`
- **加湿器**：`zhimi.humidifier.v1`
- **加湿器 CA1**：`zhimi.humidifier.ca1`
- **加湿器 CA4**：`zhimi.humidifier.ca4`
- **加湿器 CB1**：`zhimi.humidifier.cb1`
- **加湿器 JSQ**：`deerma.humidifier.jsq`
- **加湿器 JSQ1**：`deerma.humidifier.jsq1`
- **加湿器 MJJSQ**：`deerma.humidifier.mjjsq`
- **落地扇 1X**：`dmaker.fan.p5`
- **变频落地扇**：`zhimi.fan.za1`
- **落地扇 2**：`zhimi.fan.za3`
- **落地扇 2S**：`zhimi.fan.za4`
- **落地扇**：`zhimi.fan.sa1`
- **直流落地扇**：`zhimi.fan.v2`
- **直流落地扇**：`zhimi.fan.v3`
- **落地扇 1C**：`dmaker.fan.1c`
- **塔扇**：`dmaker.fan.p9`
- **落地扇 2**：`dmaker.fan.p10`
- **落地扇 Pro**：`dmaker.fan.p11`
- **落地扇 2**：`dmaker.fan.p18`
- **落地扇 2 Pro**：`dmaker.fan.p33`
- **落地扇 3**：`zhimi.fan.za5`

根据型号不同，本页中没有单独章节介绍的空气净化器可以提供以下控制和实体。

### 控制项
- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或待机（Idle）。

### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `extra_features`
- `turbo_mode_supported`
- `button_pressed`
- `sleep_time`
- `sleep_mode_learn_count`
- `use_time`
- `sleep_mode`

### 数字实体（number）

- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **净化量**：显示净化空气的总体积（立方米）。默认禁用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备总使用时长。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **学习模式**：打开或关闭学习模式。
- **LED**：打开或关闭 LED。

### Air Purifier Pro

支持的型号 ID：`zhimi.airpurifier.v6`。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `extra_features`
- `turbo_mode_supported`
- `button_pressed`
- `use_time`
- `sleep_time`
- `sleep_mode_learn_count`

#### 数字实体（number）

- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。
- **音量**：设置设备音量。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **照度**：显示测得的光照强度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **净化量**：显示净化空气的总体积（立方米）。默认禁用。
- **第二电机转速**：显示第二电机的当前转速（rpm）。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **童锁**：打开或关闭童锁。
- **学习模式**：打开或关闭学习模式。
- **LED**：打开或关闭 LED。

### Air Purifier Pro V7

支持的型号 ID：`zhimi.airpurifier.v7`。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `extra_features`
- `turbo_mode_supported`
- `button_pressed`

#### 数字实体（number）

- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。
- **音量**：设置设备音量。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **照度**：显示测得的光照强度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **第二电机转速**：显示第二电机的当前转速（rpm）。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **童锁**：打开或关闭童锁。
- **学习模式**：打开或关闭学习模式。
- **LED**：打开或关闭 LED。

### Air Purifier MA2

支持的型号 ID：`zhimi.airpurifier.ma2`。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或待机（Idle）。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `extra_features`
- `turbo_mode_supported`
- `button_pressed`
- `sleep_time`
- `sleep_mode_learn_count`
- `use_time`
- `sleep_mode`

#### 数字实体（number）

- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **照度**：显示设备顶部测得的光照强度。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **学习模式**：打开或关闭学习模式。
- **LED**：打开或关闭 LED。

### Air Purifier 2S

支持的型号 ID：`zhimi.airpurifier.mc1`。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `extra_features`
- `turbo_mode_supported`
- `button_pressed`

#### 数字实体（number）

- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **学习模式**：打开或关闭学习模式。
- **LED**：打开或关闭 LED。

### Air Purifier 3 和 3H（2019）

支持的型号 ID：

- `zhimi.airpurifier.ma4`
- `zhimi.airpurifier.mb3`

这些型号使用较新的 MiOT 通信协议。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或风扇（Fan）。

#### 属性

除了标准风扇属性外，风扇实体还显示 `use_time` 属性。

#### 数字实体（number）

- **风扇等级**：设置风扇（Fan）模式下使用的风扇等级，范围为 1 到 3。
- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

#### 选择实体（select）

- **LED 亮度**：设置 LED 的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **净化量**：显示净化空气的总体积（立方米）。默认禁用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

### Air Purifier Pro H 和 Pro H EU

支持的型号 ID：

- `zhimi.airpurifier.va1`
- `zhimi.airpurifier.vb2`

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或风扇（Fan）。

#### 属性

除了标准风扇属性外，风扇实体还显示 `use_time` 属性。

#### 数字实体（number）

- **风扇等级**：设置风扇（Fan）模式下使用的风扇等级，范围为 1 到 3。
- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

#### 选择实体（select）

- **LED 亮度**：设置 LED 的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **净化量**：显示净化空气的总体积（立方米）。默认禁用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

### Air Purifier 3C

支持的型号 ID：

- `zhimi.airpurifier.mb4`
- `zhimi.airp.mb4a`

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。

#### 数字实体（number）

- **最爱电机转速**：设置最爱（Favorite）模式下使用的电机转速（rpm）。
- **LED 亮度**：设置显示屏的亮度。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

### Air Purifier ZA1

支持的型号 ID：`zhimi.airpurifier.za1`。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。

#### 属性

除了标准风扇属性外，风扇实体还显示 `use_time` 属性。

#### 数字实体（number）

- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **TVOC**：显示测得的总挥发性有机化合物（TVOC）浓度。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

#### 选择实体（select）

- **LED 亮度**：设置显示屏的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。

### Air Purifier V3

支持的型号 ID：`zhimi.airpurifier.v3`。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）、待机（Idle）、中速（Medium）、高速（High）或强力（Strong）。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `sleep_time`
- `sleep_mode_learn_count`
- `extra_features`
- `use_time`
- `button_pressed`

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **照度**：显示测得的光照强度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **净化量**：显示净化空气的总体积（立方米）。默认禁用。
- **第二电机转速**：显示第二电机的当前转速（rpm）。默认启用。
- **使用时长**：显示设备总使用时长。默认禁用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **LED**：打开或关闭 LED。

### Air Purifier 4 和 4 Pro

支持的型号 ID：

- `zhimi.airp.mb5`
- `zhimi.airp.vb4`

这些型号使用较新的 MiOT 通信协议。

#### 控制项

- 打开或关闭空气净化器。
- 选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或风扇（Fan）。

#### 属性

除了标准风扇属性外，风扇实体还显示 `use_time` 属性。

#### 数字实体（number）

- **风扇等级**：设置风扇（Fan）模式下使用的风扇等级，范围为 1 到 3。
- **最爱等级**：设置最爱（Favorite）模式下使用的风扇等级。

#### 选择实体（select）

- **LED 亮度**：设置显示屏的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。

#### 传感器实体

- **滤芯剩余寿命**：以百分比显示滤芯剩余寿命。默认启用。
- **滤芯剩余使用天数**：以天数显示滤芯剩余寿命。默认启用。
- **滤芯使用时长**：显示滤芯已使用的时长（小时）。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速（rpm）。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **PM10**：显示测得的 PM10 浓度。仅在 Air Purifier 4 Pro 上可用。默认启用。
- **净化量**：显示净化空气的总体积（立方米）。默认禁用。
- **温度**：显示测得的温度。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **负离子发生器**：打开或关闭负离子发生器。

### Air Fresh A1
支持的型号 ID：`dmaker.airfresh.a1`。

#### 控制项

- 打开或关闭设备。
- 选择预设模式：自动、睡眠或收藏。

#### 二进制传感器实体

- **辅助加热状态**：显示加热器当前是否开启。

#### 按钮实体

- **重置滤尘器**：重置滤尘器的剩余寿命和使用时长。

#### 传感器实体

- **二氧化碳**：显示测得的二氧化碳浓度，单位为 ppm。默认启用。
- **滤尘器剩余寿命**：以百分比显示滤尘器的剩余寿命。默认启用。
- **滤尘器剩余寿命天数**：以天数显示滤尘器的剩余寿命。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的室外温度。默认启用。
- **控制转速**：显示当前电机转速，单位为 rpm。默认启用。
- **收藏模式转速**：显示收藏模式下使用的电机转速，单位为 rpm。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **显示屏**：打开或关闭显示屏。
- **辅助加热**：打开或关闭加热器。

### 新风机 VA2

支持的型号 ID：`zhimi.airfresh.va2`。

#### 控制项

- 打开或关闭设备。
- 选择预设模式：自动或间歇。
- 设置风扇转速。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `use_time`
- `extra_features`

#### 传感器实体

- **二氧化碳**：显示测得的二氧化碳浓度，单位为 ppm。默认启用。
- **滤网剩余寿命**：以百分比显示滤网的剩余寿命。默认启用。
- **滤网使用时长**：显示滤网已使用的时长，单位为小时。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备的总使用时长。默认禁用。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **LED**：打开或关闭 LED。

### 新风机 VA4

支持的型号 ID：`zhimi.airfresh.va4`。

#### 控制项

- 打开或关闭设备。
- 选择预设模式：自动或间歇。
- 设置风扇转速。

#### 属性

除了标准风扇属性外，风扇实体还显示以下属性。

- `use_time`
- `extra_features`

#### 传感器实体

- **二氧化碳**：显示测得的二氧化碳浓度，单位为 ppm。默认启用。
- **滤网剩余寿命**：以百分比显示滤网的剩余寿命。默认启用。
- **滤网使用时长**：显示滤网已使用的时长，单位为小时。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备的总使用时长。默认禁用。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **LED**：打开或关闭 LED。
- **辅助加热**：打开或关闭加热器。

### 新风机 T2017

支持的型号 ID：`dmaker.airfresh.t2017`。

#### 控制项

- 打开或关闭设备。
- 选择预设模式：自动、睡眠或收藏。

#### 二进制传感器实体

- **辅助加热状态**：显示加热器当前是否开启。

#### 按钮实体

- **重置滤尘器**：重置滤尘器的剩余寿命和使用时长。
- **重置上部滤网**：重置上部滤网的剩余寿命和使用时长。

#### 选择实体

- **辅助加热档位**：设置加热器档位：低、中或高。
- **显示屏方向**：设置显示屏的方向：正向、向左或向右。

#### 传感器实体

- **二氧化碳**：显示测得的二氧化碳浓度，单位为 ppm。默认启用。
- **滤尘器剩余寿命**：以百分比显示滤尘器的剩余寿命。默认启用。
- **滤尘器剩余寿命天数**：以天数显示滤尘器的剩余寿命。默认启用。
- **上部滤网剩余寿命**：以百分比显示上部滤网的剩余寿命。默认启用。
- **上部滤网剩余寿命天数**：以天数显示上部滤网的剩余寿命。默认启用。
- **PM2.5**：显示测得的 PM2.5 浓度。默认启用。
- **温度**：显示测得的室外温度。默认启用。
- **控制转速**：显示当前电机转速，单位为 rpm。默认启用。
- **收藏模式转速**：显示收藏模式下使用的电机转速，单位为 rpm。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **显示屏**：打开或关闭显示屏。
- **辅助加热**：打开或关闭加热器。

### 加湿器

支持的型号 ID：`zhimi.humidifier.v1`。

#### 控制项

- 打开或关闭加湿器。
- 选择模式：静音、中速、高速或强力。
- 以 10% 为步长，在 30% 到 80% 之间设置目标湿度。

#### 二进制传感器实体

- **水箱**：显示水箱是否已安装。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 传感器实体

- **湿度**：显示测得的湿度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备的总使用时长。默认禁用。
- **水位**：以百分比显示水箱中的水位。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

### 加湿器 CA1

支持的型号 ID：`zhimi.humidifier.ca1`。

#### 控制项

- 打开或关闭加湿器。
- 选择模式：静音、中速、高速或自动。
- 以 10% 为步长，在 30% 到 80% 之间设置目标湿度。

#### 二进制传感器实体

- **水箱**：显示水箱是否已安装。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 传感器实体

- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速，单位为 rpm。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备的总使用时长。默认禁用。
- **水位**：以百分比显示水箱中的水位。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **干燥模式**：打开或关闭干燥模式。

### 加湿器 CA4

支持的型号 ID：`zhimi.humidifier.ca4`。

#### 控制项

- 打开或关闭加湿器。
- 选择模式：自动、低、中或高。
- 在 30% 到 80% 之间设置目标湿度。

#### 二进制传感器实体

- **水箱**：显示水箱是否已安装。

#### 数字实体

- **电机转速**：设置电机转速，单位为 rpm。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 传感器实体

- **实际转速**：显示当前电机转速，单位为 rpm。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备的总使用时长。默认禁用。
- **水位**：以百分比显示水箱中的水位。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **清洁模式**：打开或关闭清洁模式。
- **干燥模式**：打开或关闭干燥模式。

{% note %}
只有在加湿器开启时才能更改**清洁模式**和**电机转速**。
{% endnote %}

### 加湿器 CB1

支持的型号 ID：`zhimi.humidifier.cb1`。

#### 控制项

- 打开或关闭加湿器。
- 选择模式：静音、中速、高速或自动。
- 以 10% 为步长，在 30% 到 80% 之间设置目标湿度。

#### 二进制传感器实体

- **水箱**：显示水箱是否已安装。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 传感器实体

- **湿度**：显示测得的湿度。默认启用。
- **电机转速**：显示当前电机转速，单位为 rpm。默认启用。
- **温度**：显示测得的温度。默认启用。
- **使用时长**：显示设备的总使用时长。默认禁用。
- **水位**：以百分比显示水箱中的水位。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **干燥模式**：打开或关闭干燥模式。

### 加湿器 JSQ、JSQ1 和 MJJSQ

支持的型号 ID：

- `deerma.humidifier.jsq`
- `deerma.humidifier.jsq1`
- `deerma.humidifier.mjjsq`

#### 控制项

- 打开或关闭加湿器。
- 选择模式：低、中、高或湿度。
- 在 30% 到 80% 之间设置目标湿度。

#### 二进制传感器实体

- **水箱**：显示水箱是否已安装。
- **水箱缺水**：显示水箱是否已空。

#### 传感器实体

- **湿度**：显示测得的湿度。默认启用。
- **温度**：显示测得的温度。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **LED**：打开或关闭 LED。

### 落地扇 1X

支持的型号 ID：`dmaker.fan.p5`。

#### 控制项

- 打开或关闭风扇。
- 选择预设模式：正常或自然风。
- 打开或关闭摆头。

#### 数字实体

- **定时关闭倒计时**：设置一个以分钟为单位的定时器，到时后风扇将关闭。
- **摆头角度**：设置摆头角度，单位为度。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **LED**：打开或关闭 LED。

### 落地扇

支持的型号 ID：

- `zhimi.fan.za1`
- `zhimi.fan.za3`
- `zhimi.fan.za4`
- `zhimi.fan.sa1`

#### 控制项

- 打开或关闭风扇。
- 选择预设模式：正常或自然风。
- 打开或关闭摆头。

#### 数字实体

- **定时关闭倒计时**：设置一个以分钟为单位的定时器，到时后风扇将关闭。
- **摆头角度**：设置摆头角度，单位为度。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

### 直流落地扇

支持的型号 ID：

- `zhimi.fan.v2`
- `zhimi.fan.v3`

#### 控制项

- 打开或关闭风扇。
- 选择预设模式：正常或自然风。
- 打开或关闭摆头。

#### 数字实体

- **定时关闭倒计时**：设置一个以分钟为单位的定时器，到时后风扇将关闭。
- **摆头角度**：设置摆头角度，单位为度。

#### 选择实体

- **LED 亮度**：设置 LED 的亮度：明亮、暗淡或关闭。

#### 传感器实体

- **电池**：以百分比显示电池电量。默认启用。
- **湿度**：显示测得的湿度。默认启用。
- **温度**：显示测得的温度。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。

### 落地扇 1C

支持的型号 ID：`dmaker.fan.1c`。

#### 控制项

- 打开或关闭风扇。
- 选择预设模式：正常或自然风。
- 打开或关闭摆头。

#### 数字实体

- **定时关闭倒计时**：设置一个以分钟为单位的定时器，到时后风扇将关闭。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **LED**：打开或关闭 LED。

### 塔扇/落地扇 2/落地扇 2 Pro/落地扇 Pro

支持的型号 ID：

- `dmaker.fan.p9`
- `dmaker.fan.p10`
- `dmaker.fan.p11`
- `dmaker.fan.p18`
- `dmaker.fan.p33`

#### 控制项

- 打开或关闭风扇。
- 选择预设模式：正常或自然风。
- 打开或关闭摆头。

#### 数字实体

- **定时关闭倒计时**：设置一个以分钟为单位的定时器，到时后风扇将关闭。
- **摆头角度**：设置摆头角度，单位为度。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **LED**：打开或关闭 LED。

### 落地扇 3

支持的型号 ID：`zhimi.fan.za5`。

#### 控制项

- 打开或关闭风扇。
- 选择预设模式：正常或自然风。
- 打开或关闭摆头。

#### 二进制传感器实体

- **电源**：显示电源是否已连接。

#### 数字实体

- **定时关闭倒计时**：设置一个以分钟为单位的定时器，到时后风扇将关闭。
- **LED 亮度**：设置 LED 的亮度。
- **摆头角度**：设置摆头角度，单位为度。

#### 传感器实体

- **湿度**：显示测得的湿度。默认启用。
- **温度**：显示测得的温度。默认启用。

#### 开关实体

- **蜂鸣器**：打开或关闭蜂鸣器。
- **童锁**：打开或关闭童锁。
- **负离子发生器**：打开或关闭负离子发生器。

### 动作

这些设备支持标准的[加湿器](/home-assistant/integrations/humidifier/)和[风扇](/home-assistant/integrations/fan/)动作，例如 `humidifier.set_humidity`、`humidifier.set_mode`、`fan.set_percentage` 和 `fan.set_preset_mode`。要对特定设备执行操作，请将其实体作为目标。

该集成还为空气净化器添加了小米专属动作，例如**风扇重置滤网**和**风扇设置额外功能**。完整列表请参见[动作](#list-of-actions)。

## 小米空气质量检测仪
Home Assistant 会显示您的小米（Xiaomi Mi）空气质量监测仪（PM2.5）所测量的空气质量。

- **空气质量**：显示空气质量指数（AQI）。
  其属性显示电源状态、充电状态、电池电量、时钟显示、夜间模式及其时间表，以及传感器状态。

根据型号不同，单独的空气质量实体还会提供 PM2.5、PM10、二氧化碳、二氧化碳当量、总挥发性有机化合物（TVOC）、温度和湿度的读数。

## 小米红外遥控器

小米红外遥控器（`ChuangmiIr`）需要手动进行 YAML 配置。
它可以让您向其他设备发送红外命令。

### 配置遥控器

要配置遥控器，请将其 IP 地址和访问令牌添加到您的 {% term "`configuration.yaml`" %} 文件中。
有关查找访问令牌的说明，请参阅[获取访问令牌](#retrieving-the-access-token)。

```yaml
remote:
  - platform: xiaomi_miio
    host: 192.168.42.42
    token: YOUR_TOKEN
```

{% configuration %}
host:
  description: 遥控器的 IP 地址。
  required: true
  type: string
token:
  description: 遥控器的访问令牌。
  required: true
  type: string
name:
  description: 遥控器的名称。
  required: false
  type: string
slot:
  description: 用于存储已学习命令的插槽。
  required: false
  type: integer
  default: 1
timeout:
  description: 学习命令时等待的时间（秒）。
  required: false
  type: integer
  default: 10
commands:
  description: 命令列表
  required: false
  type: map
  keys:
    command:
      description: "[raw](#raw-commands) 或 [Pronto hex](#pronto-hex-codes) 格式的命令列表。"
      required: true
      type: list
{% endconfiguration %}

### 创建可复用的命令

当您想在脚本或仪表盘控件中复用命令时，可以定义命名命令。

```yaml
remote:
  - platform: xiaomi_miio
    name: "bathroom remote"
    host: 192.168.42.42
    token: YOUR_TOKEN
    slot: 1
    timeout: 30
    commands:
      activate_towel_heater:
        command:
          - raw:base64:[optional_frequency]
      read_bad_poem:
        command:
          - raw:base64:[optional_frequency]
          - pronto:pronto_hex:[optional_repeat]
```

### 从仪表盘发送命令

您可以将命名命令作为实体按钮添加到仪表盘中。

```yaml
type: entity-button
tap_action:
  action: perform-action
  perform_action: remote.send_command
  target:
    entity_id: remote.xiaomi_miio_ir
  data:
    command: activate_towel_heater
hold_action:
  action: more-info
show_icon: true
show_name: true
entity: remote.xiaomi_miio_ir
icon: "mdi:radiator"
name: Activate Towel Heater
```

您也可以在脚本中使用命名命令。

{% example %}
script: |
  script:
    towel_heater:
      sequence:
        - action: remote.send_command
          target:
            entity_id: "remote.bathroom_remote"
          data:
            command:
              - "activate_towel_heater"
    please_cover_your_ears:
      sequence:
        - action: remote.send_command
          target:
            entity_id: "remote.bathroom_remote"
          data:
            command:
              - "read_bad_poem"
{% endexample %}

### 命令格式

小米红外遥控器支持 raw 和 Pronto hex 命令格式。

#### Raw 命令

raw 命令通过[遥控器学习命令](/home-assistant/actions/xiaomi_miio.remote_learn_command/)动作进行学习。

以下是一个 raw 命令示例：

```bash
raw:Z6UFANEAAAAjAQAAAwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAE=
```

您可以将频率作为最后一个参数添加：

```bash
raw:Z6UFANEAAAAjAQAAAwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAE=:38400
```

#### Pronto hex 码

Pronto hex 码通常由设备制造商提供。

以下是一个 Pronto hex 命令示例：

```bash
pronto:0000 006C 0022 0002 015B 00AD 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0041 0016 0041 0016 0041 0016 0041 0016 0041 0016 0041 0016 0041 0016 0016 0016 0016 0016 0041 0016 0016 0016 0041 0016 0016 0016 0016 0016 0016 0016 0016 0016 0041 0016 0016 0016 0041 0016 0016 0016 0041 0016 0041 0016 0041 0016 0041 0016 0623 015B 0057 0016 0E6E
```

当设备需要时，您可以将重复次数作为最后一个参数添加：

```bash
pronto:0000 006C 0022 0002 015B 00AD 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0016 0041 0016 0041 0016 0041 0016 0041 0016 0041 0016 0041 0016 0041 0016 0016 0016 0016 0016 0041 0016 0016 0016 0041 0016 0016 0016 0016 0016 0016 0016 0016 0016 0041 0016 0016 0016 0041 0016 0016 0016 0041 0016 0041 0016 0041 0016 0041 0016 0623 015B 0057 0016 0E6E:2
```

以下小米红外遥控器型号可通过其型号 ID 识别：

- `chuangmi.ir.v2`
- `chuangmi.remote.h102a03`
- `chuangmi.remote.v2`
- `chuangmi.remote.h102c01`

Pronto hex 码仅适用于 `chuangmi.ir.v2`。

### 可用动作

小米红外遥控器注册了一个通用的 `remote.send_command` 动作，以及用于学习命令和控制遥控器 LED 的小米专属动作。

#### `remote.send_command`

使用此动作发送命名命令或[支持的格式](#command-formats)之一的命令。

要学习新命令，请使用**遥控器学习命令**动作。学习完成后，base64 字符串会作为通知显示在“概览”中，您可以在那里复制它。学习到同一插槽的命令即使被覆盖，仍然可以使用 [`remote.send_command`](/home-assistant/actions/remote.send_command/) 发送。

有关此集成添加的动作的完整列表，请参阅[动作](#list-of-actions)。

## 小米扫地机器人

小米 Home 集成可让您控制您的[小米扫地机器人](https://www.mi.com/roomrobot/)。

该扫地机器人支持以下动作：

- `start`
- `pause`
- `stop`
- `return_to_base`
- `locate`
- `clean_spot`
- `set_fan_speed`
  风速：`Silent`、`Standard`、`Medium`、`Turbo` 和 `Gentle`（仅适用于拖地模式）。
- `xiaomi_clean_zone`
- `xiaomi_clean_segment`
- `xiaomi_goto`
- `remote_control_*`（控制您的机器人）

### 动作

除了 [vacuum](/home-assistant/integrations/vacuum/) 集成提供的所有动作（`start`、`pause`、`stop`、`return_to_base`、`locate`、`set_fan_speed` 和 `send_command`）之外，此集成还添加了小米专属动作，用于清理区域和分区、将机器人发送到指定坐标以及远程控制机器人。完整列表请参阅[动作](#list-of-actions)。

### 按钮实体

- **重置主刷**：重置主刷的剩余寿命。
- **重置边刷**：重置边刷的剩余寿命。
- **重置滤网**：重置滤网的剩余寿命。
- **重置传感器脏污**：重置传感器需要清洁前的剩余时间。

### 传感器实体

- **电池**：以百分比显示电池电量。默认启用。
- **当前清扫面积**：显示当前清扫运行中已清扫的面积，单位为平方米。当扫地机器人未在清扫时，显示与**上次清扫面积**相同的值。默认启用。
- **当前清扫时长**：显示当前清扫运行的时长。当扫地机器人未在清扫时，显示与**上次清扫时长**相同的值。默认启用。
- **勿扰开始**：显示下一个勿扰时段的开始时间。默认禁用。
- **勿扰结束**：显示当前或下一个勿扰时段的结束时间。默认禁用。
- **滤网剩余**：显示滤网的剩余寿命。默认启用。
- **上次清扫面积**：显示上次清扫运行中已清扫的面积，单位为平方米。默认启用。
- **上次清扫时长**：显示上次清扫运行的时长。默认启用。
- **上次清扫结束**：显示上次清扫运行的结束时间。默认启用。
- **上次清扫开始**：显示上次清扫运行的开始时间。默认启用。
- **主刷剩余**：显示主刷的剩余寿命。默认启用。
- **边刷剩余**：显示边刷的剩余寿命。默认启用。
- **传感器脏污剩余**：显示传感器需要清洁前的剩余时间。默认启用。
- **总清扫面积**：显示已清扫的总面积，单位为平方米。默认禁用。
- **总清扫次数**：显示清扫运行的总次数。默认禁用。
- **总时长**：显示总清扫时间。默认禁用。
- **总集尘次数**：显示集尘的总次数。默认禁用。

### 二进制传感器实体

二进制传感器实体仅适用于带拖地功能的扫地机器人。

- **水箱已安装**：显示水箱是否已安装。默认启用。
  在带独立拖布的型号上，额外的**拖布已安装**实体会显示拖布是否已安装。
- **缺水**：显示水箱是否缺水。默认启用。

### 属性

除了标准的 [vacuum](/home-assistant/integrations/vacuum/) 属性之外，扫地机器人实体还显示以下属性：

- `status`：扫地机器人报告的当前状态。
- `error`：当前错误（如果扫地机器人报告了错误）。
- `timers`：扫地机器人上设置的清扫定时器（如果有）。

### 清扫特定房间

使用 [`vacuum.send_command`](/home-assistant/integrations/vacuum/) 清扫特定房间：

{% example %}
script: |
  script:
    vacuum_kitchen:
      alias: "Clean the kitchen"
      sequence:
        - action: vacuum.send_command
          target:
            entity_id: vacuum.xiaomi_vacuum_cleaner
          data:
            command: app_segment_clean
            params:
              - 18
{% endexample %}

`params` 值指定房间编号。
要清扫多个房间，请提供房间编号列表，例如 17 和 18。
有关查找有效房间编号及其对应房间的说明，请参阅[获取房间编号](#retrieving-room-numbers)。

### 重置维护时长

扫地机器人实体将主刷、边刷、滤网和传感器需要维护前的剩余时间存储在 `main_brush_left`、`side_brush_left`、`filter_left` 和 `sensor_dirty_left` 属性中。
这些值以小时为单位。
在清洁或更换部件后，使用 [`vacuum.send_command`](/home-assistant/integrations/vacuum/) 重置其维护时长。
此示例重置主刷：

{% example %}
script: |
  script:
    reset_main_brush_left:
      alias: "Reset hours for main brush replacement"
      sequence:
        - action: vacuum.send_command
          target:
            entity_id: vacuum.xiaomi_vacuum_cleaner
          data:
            command: reset_consumable
            params:
              - "main_brush_work_time"
{% endexample %}

`reset_consumable` 命令支持以下 `params` 值：

- `main_brush_work_time`
- `side_brush_work_time`
- `filter_work_time`
- `sensor_dirty_time`

### 获取区域清扫坐标

#### 使用 FloleVac（Android）

1. 下载 [FloleVac](https://play.google.com/store/apps/details?id=de.flole.xiaomi)。
2. 使用您的小米 Home 账户登录。
3. 在与扫地机器人连接到同一网络的情况下打开地图。
4. 选择**区域清扫**，然后在要清扫的区域周围画一个框。
5. 长按**清扫**将区域坐标复制到剪贴板。

#### 使用 RoboRock Control Center（需要 Valetudo 固件）

[RoboRock Control Center](https://github.com/LazyT/rrcc) 支持 root 和未 root 的扫地机器人，并且可以在没有云端的情况下本地工作。
如果您在已 root 的扫地机器人上安装 [Valetudo](https://github.com/Hypfer/Valetudo) 固件，则可以通过 SSH 连接到它并启用 MQTT 和地图功能。

使用地图编辑器查找区域清扫的坐标。
此示例清扫一个区域：

{% example %}
script: |
  script:
    vacuum_kitchen:
      alias: "Vacuum kitchen"
      sequence:
        - action: vacuum.send_command
          target:
            entity_id: "vacuum.xiaomi_vacuum_cleaner"
          data:
            command: app_zoned_clean
            params:
              - - 23084
                - 26282
                - 27628
                - 29727
                - 1
{% endexample %}

### 获取房间编号

使用 Miio 命令行工具获取房间编号：

```bash
miiocli roborockvacuum --ip <ip of the vacuum> --token <your vacuum token> get_room_mapping
```

该命令以 `(number, name)` 对的形式返回房间编号及其用户定义的名称。
您也可以使用编号测试 `clean_segment` 动作，以识别它清扫的房间。

扫地机器人似乎使用编号 1 到 15 进行初始房间分区。
编号 16 及以上似乎是手动编辑创建的房间。

## 小米飞利浦灯具

小米 Home 灯光平台允许您控制小米飞利浦 LED 球泡灯、小米飞利浦智睿 LED E14 蜡烛灯泡、小米飞利浦智睿筒灯、小米飞利浦 LED 吸顶灯、小米飞利浦护眼灯 2、小米飞利浦月光床头灯和飞利浦智睿台灯的状态。

### 功能

#### 飞利浦 LED 球泡灯、飞利浦智睿 LED 蜡烛灯和飞利浦智睿筒灯

支持的型号 ID：

- `philips.light.bulb`
- `philips.light.candle`
- `philips.light.candle2`
- `philips.light.downlight`

##### 控制项

- 打开或关闭灯光。
- 设置亮度。
- 设置色温，范围约为 3000 K 到 5700 K。
- 选择固定场景：1、2、3 或 4。
- 延迟一段时间（秒）后关闭灯光。

##### 属性

除了标准的灯光属性之外，灯光实体还显示以下属性。

- `scene`
- `delayed_turn_off`

#### 飞利浦 LED 吸顶灯

支持的型号 ID：

- `philips.light.ceiling`
- `philips.light.zyceiling`

##### 控制项

- 打开或关闭灯光。
- 设置亮度。
- 设置色温，范围约为 2700 K 到 5700 K。
- 选择固定场景：1、2、3 或 4。
- 延迟一段时间（秒）后关闭灯光。

##### 属性

除了标准的灯光属性之外，灯光实体还显示以下属性。

- `scene`
- `delayed_turn_off`
- `night_light_mode`
- `automatic_color_temperature`

#### 飞利浦智睿护眼灯 2

支持的型号 ID：`philips.light.sread1`。

此灯有两个灯光实体：护眼灯和氛围灯。

##### 控制项

- 打开或关闭护眼灯。
- 打开或关闭氛围灯。
- 设置每个灯的亮度。
- 选择固定场景：1、2、3 或 4。
- 打开或关闭夜灯模式。
- 延迟一段时间（秒）后关闭护眼灯。
- 打开或关闭眼疲劳提醒。
- 打开或关闭护眼模式。

##### 属性

除了标准的灯光属性之外，护眼灯实体还显示以下属性。

- `scene`
- `delayed_turn_off`
- `night_light_mode`
- `reminder`
- `eyecare_mode`

#### 飞利浦智睿台灯

支持的型号 ID：

- `philips.light.mono1`
- `philips.light.hbulb`

##### 控制项

- 打开或关闭灯光。
- 设置亮度。
- 选择固定场景：1、2、3 或 4。
- 延迟一段时间（秒）后关闭灯光。

##### 属性

除了标准的灯光属性之外，灯光实体还显示以下属性。

- `scene`
- `delayed_turn_off`

#### 飞利浦月光床头灯

支持的型号 ID：`philips.light.moonlight`。

##### 控制项

- 打开或关闭灯光。
- 设置亮度。
- 设置颜色。
- 设置色温，范围约为 1700 K 到 6500 K。
- 选择固定场景：1、2、3、4、5 或 6。

##### 属性

除了标准的灯光属性之外，灯光实体还显示以下属性。

- `scene`
- `sleep_assistant`
- `sleep_off_time`
- `total_assistant_sleep_time`
- `band_sleep`
- `band`

### 动作

此集成添加了设置固定场景、安排延迟关灯的动作，以及在飞利浦智睿护眼灯 2 上切换提醒、夜灯和护眼模式的动作。完整列表请参阅[动作](#list-of-actions)。

## 小米智能 Wi-Fi 插座和智能插线板
小米家庭（Xiaomi Home）开关平台可让您控制小米智能 Wi-Fi 插座、小米智能插线板和小米创米插头 V1。

### 功能

#### 小米智能 Wi-Fi 插座

支持的型号 ID：

- `chuangmi.plug.m1`
- `chuangmi.plug.m3`
- `chuangmi.plug.v2`
- `chuangmi.plug.hmi205`
- `chuangmi.plug.hmi206`

##### 控制

- 打开或关闭插座。

##### 属性

除了标准开关属性之外，该开关实体还会显示以下属性。

- `model`
- `temperature`

#### 小米创米插头 V1

支持的型号 ID：

- `chuangmi.plug.v1`
- `chuangmi.plug.v3`
- `chuangmi.plug.hmi208`

##### 控制

- 打开或关闭插头。
- 打开或关闭 USB 端口。

##### 属性

除了标准开关属性之外，这些开关实体还会显示以下属性。

- `model`
- `temperature`

#### 小米智能插线板

支持的型号 ID：

- `qmi.powerstrip.v1`
- `zimi.powerstrip.v2`

##### 控制

- 打开或关闭插线板。
- 打开或关闭 Wi-Fi 指示灯。
- 设置电价，范围为 0 到 999。
- 将电源模式设置为绿色（Green）或普通（Normal）。仅在 `qmi.powerstrip.v1` 上可用。

##### 属性

除了标准开关属性之外，该开关实体还会显示以下属性。

- `model`
- `temperature`
- `load_power`

在 `qmi.powerstrip.v1` 上，它还会显示 `power_mode` 属性。

#### 小米空调伴侣 V3

支持的型号 ID：`lumi.acpartner.v3`。
您无法控制 `lumi.acpartner.v1` 和 `lumi.acpartner.v2` 上的插座。

##### 控制

- 打开或关闭插座。

##### 属性

除了标准开关属性之外，该开关实体还会显示以下属性。

- `model`
- `load_power`

### 动作

此集成添加了用于切换 Wi-Fi 指示灯的动作，并在支持的插线板上设置电源模式和电价。完整列表请参见[动作](#list-of-actions)。

{% include integrations/actions.md %}

## 获取访问令牌

只有在手动设置设备，或在 {% term "`configuration.yaml`" %} 中配置小米 Mi Wi-Fi 中继器 2 或小米红外遥控器时，才需要获取访问令牌（access token）。
对于其他设备，请在设置过程中登录您的小米家庭账户，以便 Home Assistant 自动获取令牌。

### Xiaomi Cloud Tokens Extractor

由社区维护的 [Xiaomi Cloud Tokens Extractor](https://github.com/PiotrMachowski/Xiaomi-cloud-tokens-extractor) 可以检索连接到您小米账户的设备的令牌。
该项目为 Windows 提供可执行文件，并为其他平台提供 Python 源代码。
要运行源代码：

1. 安装依赖项：

```bash
pip3 install pycryptodome pybase64 requests
```

2. 运行脚本：

```bash
python3 token_extractor.py
```

3. 输入您小米账户的电子邮件地址或用户名、密码以及所在区域。
4. 脚本会列出连接到该账户的设备及其 IP 地址和访问令牌。

### 使用小米家庭获取网关访问令牌

1. 安装小米家庭（Xiaomi Home）应用并登录您的账户。
2. 将区域设置为**中国大陆**。
3. 选择您的网关，然后选择三点菜单 {% icon "mdi:dots-vertical" %}。
4. 选择**关于**。
5. 反复点击页面底部的版本号以启用开发者模式。
6. 在 Android 上，选择**Hub info**，然后在 JSON 文本中找到 `token` 值。
   在 iOS 上，选择从上往下第四个选项。

{% note %}
如果您需要多个设备的令牌，小米家庭应用可能会显示一个对该设备无效的令牌。
请改用 [Xiaomi Cloud Tokens Extractor](#xiaomi-cloud-tokens-extractor)。
{% endnote %}

### 使用 Get Mi Home Devices Token 应用获取访问令牌

在 Windows 或 macOS 上，您可以使用 [Get MiHome devices token](https://github.com/Maxmudjon/Get_MiHome_devices_token/releases) 来获取访问令牌。
下载适用于您操作系统的文件，输入您的登录信息，然后按照应用的说明操作。

### 其他获取访问令牌的方法

{% note %}

这些方法依赖于旧版本的米家（Mi Home）应用，尚未在当前版本上验证。
请先尝试 [Xiaomi Cloud Tokens Extractor](#xiaomi-cloud-tokens-extractor)。

仅当令牌提取器不适用于您的设备时，才使用这些方法。

重置小米扫地机器人的 Wi-Fi 设置后，它会生成一个新的访问令牌。

这些方法需要使用小米家庭应用，而不是 Roborock 应用。

访问令牌包含 32 个十六进制字符。

{% endnote %}

#### Android（未 root）

{% note %}
此方法使用米家 `5.4.49` 版本，最后一次验证是在 2019 年 12 月。
{% endnote %}

1. 在当前版本的小米家庭应用中设置您的扫地机器人。
2. 如果扫地机器人已经设置过，请重置其 Wi-Fi 设置以生成新的访问令牌。
3. 安装米家 `5.4.49` 版本，并在 `Smarthome/logs` 文件夹中找到一个文本文件。
4. 在文件中搜索 `token`，以找到 32 个字符的访问令牌。

#### Linux 和已 root 的 Android

1. 在当前版本的小米家庭应用中设置您的扫地机器人。
2. 在路由器中为扫地机器人分配一个静态 IP 地址。
3. 在已 root 的 Android 设备上安装米家 `5.4.54` 版本并登录。
   您无法同时安装两个米家版本。
4. 使用与设置扫地机器人时相同的服务器区域。
5. 使用 `adb shell` 连接到设备并获取 root 权限。
6. 运行 `grep -R '"token"' /data/data/com.xiaomi.smarthome` 以查找访问令牌。

#### iOS

1. 在小米家庭应用中设置扫地机器人。
   选择设置扫地机器人时所用的区域，因为产品名称因区域而异。
2. 使用 iTunes 创建 iPhone 的未加密备份。
   在 macOS 10.15 及更高版本上，请改用访达（Finder）。
3. 安装 [iBackup Viewer](https://www.imactools.com/iphonebackupviewer/)，打开它并打开您的备份。
4. 打开“Raw Data”模块。
5. 导航到 `com.xiaomi.mihome`。
6. 搜索名为类似 `123456789_mihome.sqlite` 的文件。
   不要使用 `_mihome.sqlite`。
   该文件通常位于 `Documents` 文件夹中。
7. 将该文件保存到您的电脑上。
8. 安装 [DB Browser for SQLite](https://sqlitebrowser.org/)，打开它，然后打开该 `.sqlite` 文件。
9. 选择 **Execute SQL** 选项卡。
10. 针对您的设备类型运行查询：

    ```sql
    -- Retrieve the token for a vacuum
    SELECT ZTOKEN FROM ZDEVICE WHERE ZMODEL LIKE "%vacuum%"

    -- Retrieve the token for a smart power strip
    SELECT ZTOKEN FROM ZDEVICE WHERE ZMODEL LIKE "%powerstrip%"

    -- Retrieve the token for a smart plug
    SELECT ZTOKEN FROM ZDEVICE WHERE ZMODEL LIKE "%plug%"
    ```

11. 复制返回的 96 位十六进制字符串。
12. 在终端中运行以下命令：

    ```bash
    echo '0: <YOUR HEXADECIMAL STRING>' | xxd -r -p | openssl enc -d -aes-128-ecb -nopad -nosalt -K 00000000000000000000000000000000
    ```

13. 将生成的 32 个字符的字符串用作访问令牌。

#### Bluestacks

1. 在小米家庭应用中设置扫地机器人，使用设置扫地机器人时所选择的区域。
2. 安装 [BlueStacks](https://www.bluestacks.com)。
3. 在 BlueStacks 中安装 [米家 5.4.49 版本](https://www.apkmirror.com/apk/xiaomi-inc/mihome/mihome-5-4-49-release/) 并登录以同步您的设备。
4. 在**More Apps**菜单中，打开**File Manager**。
5. 选择**Explore**，然后导航到 `sdcard/SmartHome/logs/plug_DeviceManager`。
6. 选择**Export to Windows**，然后将一个或多个文件导出到本地磁盘。
7. 在导出的文件中搜索 `"token":"<yourTokenHere>"`。

#### Miio 命令行工具

在将扫地机器人连接到小米家庭应用之前使用 Miio。
如果扫地机器人已经配对，请将其从应用中移除，并加入扫地机器人创建的 ad hoc Wi-Fi 网络。
否则，该命令可能会返回 `???` 而不是访问令牌。

要发现当前网络上的设备，请运行：

```bash
npx miio discover
```

该命令会列出与您的计算机连接到同一网络的设备。
请等待几分钟，让所有设备响应。

该命令以以下格式显示每个设备：

```text
Device ID: 48765421
Model info: zhimi.airpurifier.m1
Address: 192.168.100.9
Token: token-as-hex-here via auto-token
Support: At least basic
```

输出包括：

- `Device ID`：设备的唯一标识符。重置设备后它不会改变。
- `Model ID`：型号 ID（如果可以识别）。
- `Address`：设备的 IP 地址。
- `Token`：访问令牌，如果命令无法自动确定，则为 `???`。
