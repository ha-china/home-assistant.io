---
description: 有关如何在 Home Assistant 中集成 Nettigo Air Monitor 的说明。
ha_release: 2021.6
ha_domain: nam
---

**Nettigo Air Monitor** {% term integration %} 集成允许您从 Nettigo Air Monitor 设备读取温度、湿度、气压和空气质量数据。[Nettigo Air Monitor](https://air.nettigo.pl/?setlang=en) 是一个基于开源硬件项目、采用开源固件的 DIY 空气质量监测系统。

## 使用场景

- 监测您家周围的空气质量和颗粒物浓度。
- 当空气质量较差时收到通知。
- 根据空气质量控制您的通风系统或空气净化器。
- 在仪表盘上显示设备测量的温度、湿度和气压。

## 支持的设备

该集成支持以下设备：

- 运行 Nettigo Air Monitor 固件的 Nettigo Air Monitor 设备。
- 运行 [Sensor.Community 固件](https://github.com/opendata-stuttgart/sensors-software)（前身为 Luftdaten）的设备，Nettigo Air Monitor 固件正是基于该固件开发的。

该集成支持以下传感器模块：

- BH1750
- BME280
- BMP180
- BMP280
- DHT22
- DS18B20
- HECA
- MH-Z14A
- PMSx003
- SDS011
- SHT3X
- SPS30

## 前提条件

请确保您的设备已通电，并与 Home Assistant 连接到同一网络。如果您在设备的网页界面中启用了身份验证，请准备好用户名和密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "要控制的 Nettigo Air Monitor 的主机名或 IP 地址。"
Username:
    description: "您在设备网页界面中设置的用户名。仅当设备启用了身份验证时才会要求输入。"
Password:
    description: "您在设备网页界面中设置的密码。仅当设备启用了身份验证时才会要求输入。"
{% endconfiguration_basic %}

## 支持的功能

**Nettigo Air Monitor** 集成提供以下实体。实体名称以传感器模块的名称开头，例如 **BME280 temperature**。系统只会为设备报告的传感器创建实体，因此您获得哪些实体取决于设备的硬件和固件配置。

### 传感器

- **Temperature（温度）**
  - **描述**：显示温度。
  - **可用传感器**：BME280、BMP180、BMP280、DHT22、DS18B20、HECA、SHT3X
- **Humidity（湿度）**
  - **描述**：以 % 显示相对湿度。
  - **可用传感器**：BME280、DHT22、HECA、SHT3X
- **Pressure（气压）**
  - **描述**：显示大气压力。
  - **可用传感器**：BME280、BMP180、BMP280
- **Illuminance（照度）**
  - **描述**：以 lx 显示照度。
  - **可用传感器**：BH1750
- **Carbon dioxide（二氧化碳）**
  - **描述**：以 ppm 显示二氧化碳浓度。
  - **可用传感器**：MH-Z14A
- **PM1**
  - **描述**：以 µg/m³ 显示小于 1 微米的颗粒物浓度。
  - **可用传感器**：PMSx003、SPS30
- **PM2.5**
  - **描述**：以 µg/m³ 显示小于 2.5 微米的颗粒物浓度。
  - **可用传感器**：PMSx003、SDS011、SPS30
- **PM4**
  - **描述**：以 µg/m³ 显示小于 4 微米的颗粒物浓度。
  - **可用传感器**：SPS30
- **PM10**
  - **描述**：以 µg/m³ 显示小于 10 微米的颗粒物浓度。
  - **可用传感器**：PMSx003、SDS011、SPS30
- **Common air quality index（通用空气质量指数）**
  - **描述**：显示通用空气质量指数（CAQI）的数值。
  - **可用传感器**：PMSx003、SDS011、SPS30
- **Common air quality index level（通用空气质量指数等级）**
  - **描述**：显示通用空气质量指数等级。可能的值为 **Very low（极低）**、**Low（低）**、**Medium（中）**、**High（高）** 和 **Very high（极高）**。
  - **可用传感器**：PMSx003、SDS011、SPS30
- **Signal strength（信号强度）**
  - **描述**：以 dBm 显示设备 Wi-Fi 连接的信号强度。
  - **备注**：诊断实体。默认禁用。
- **Uptime（运行时间）**
  - **描述**：显示设备上次启动的时间。
  - **备注**：诊断实体。默认禁用。

### 按钮

- **Restart（重启）**
  - **描述**：重启设备。

## Nettigo Air Monitor 自动化示例

以下示例展示了如何在 Home Assistant 自动化中使用该集成。这只是一个起点，您可以以此为灵感创建自己的自动化。

{% include docs/paste_yaml_tip.md %}

### 自动化：PM2.5 水平过高时通知

当 PM2.5 水平超过 25 µg/m³ 时，此自动化会向您的移动设备发送通知。请将示例中的实体 ID 替换为您设备的 **PM2.5** 传感器的实体 ID。

- **触发器**：数值状态越过阈值
  - **实体**：SDS011 PM2.5 (`sensor.nettigo_air_monitor_sds011_pm2_5`)
  - **高于**：`25`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **标题**：`High PM2.5 level alert`
  - **消息**：包含当前 PM2.5 水平的消息

{% details "PM2.5 水平过高时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the PM2.5 level is too high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.nettigo_air_monitor_sds011_pm2_5
      above: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High PM2.5 level alert"
        message: >
          The PM2.5 level is too high at
          {{ states('sensor.nettigo_air_monitor_sds011_pm2_5') }} µg/m³.
{% endexample %}

{% enddetails %}

## 数据更新

**Nettigo Air Monitor** 集成每 4 分钟从设备{% term polling "polling 轮询" %}一次数据。设备通过您的本地网络进行轮询，不涉及任何云端。

## 已知限制

- 仅为设备报告的传感器模块创建实体。要添加或启用传感器模块，请更改设备的固件配置。您无法在 Home Assistant 中执行此操作。

## 故障排除

{% details "无法设置设备" %}

### 症状：“无法连接”

当您尝试设置该集成时，Home Assistant 显示“无法连接”消息。

#### 描述

Home Assistant 无法访问设备。设备可能已断电，主机地址可能错误，或者设备可能与 Home Assistant 不在同一网络中。

#### 解决方法

1. 检查设备是否已通电并连接到您的 Wi-Fi 网络。
2. 检查您输入的主机名或 IP 地址是否正确。
3. 检查设备和 Home Assistant 是否在同一网络中。
4. 重试。

### 症状：“设备不受支持。”

当您尝试设置该集成时，Home Assistant 显示“设备不受支持。”消息。

#### 描述

设备的固件未提供集成所需的信息，例如 MAC 地址。这在较旧的固件上可能会发生。

#### 解决方法

1. 将设备固件更新到最新版本。
2. 重试。

{% enddetails %}

{% details "身份验证失败" %}

### 症状：“身份验证无效”

当您尝试设置该集成时，Home Assistant 显示“身份验证无效”消息。当集成加载或您按下 **Restart（重启）** 按钮时，如果设备不再接受存储的用户名和密码（例如您在设备网页界面中更改了它们之后），Home Assistant 也会要求您重新进行身份验证。

#### 描述

用户名或密码与设备网页界面中配置的凭据不匹配。

#### 解决方法

1. 输入在设备网页界面中配置的用户名和密码。
2. 当 Home Assistant 要求重新进行身份验证时，按照 **Settings（设置）** > **Devices & services（设备与服务）** 中的提示操作。
3. 如果重新身份验证不成功，请移除该集成条目并重新设置。

{% enddetails %}

{% details "实体不可用" %}

### 症状：设备的实体变为不可用

设备的实体显示为不可用，或者 {% my logs title="**Settings** > **System** > **Logs**" %} 中包含有关从设备检索数据出错的消息。

#### 描述

Home Assistant 无法访问设备。设备可能已断电、存在 Wi-Fi 问题，或者获得了新的 IP 地址。

#### 解决方法

1. 检查设备是否已通电并连接到您的网络。
2. 如果设备的 IP 地址发生了变化，请选择该集成条目的 **Reconfigure（重新配置）** 选项并输入新的主机地址。请输入同一设备的地址。Home Assistant 会拒绝其他 Nettigo Air Monitor 设备的地址。
3. 等待下一次数据更新。集成每 4 分钟自动重试一次，当设备响应时，实体会重新变为可用。
4. 如果问题仍然存在，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，下载 {% term diagnostics %} 诊断数据，并将两者一并包含在您的问题报告中。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

{% include integrations/remove_device_service.md %}
