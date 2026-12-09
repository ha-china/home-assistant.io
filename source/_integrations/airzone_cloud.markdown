---
description: 有关如何在 Home Assistant 中集成 Airzone Cloud 的说明。
ha_release: 2023.6
ha_domain: airzone_cloud
---

此{% term integration %}与 [Airzone 设备](https://www.airzone.es/en/)的 Cloud API 交互。

{% important %}
Airzone 对从家庭外部控制某些设备收取订阅费用。本地控制仍然免费。当 Home Assistant 与您的 Airzone 设备处于同一网络时，此集成无需订阅即可工作。哪些设备需要订阅取决于您的设备。详情请参阅 [Airzone 支持](https://support.airzonecontrol.com/aa/en/faqs/wird-sich-die-integration-mit-drittanbietersystemen-alexa-google-home-knx-bacnet-modbus-usw-mit-dem-neuen-modell-andern/)。

如果您的设备支持本地 API，您也可以使用 [Airzone](/home-assistant/integrations/airzone/) 集成，它不使用云端。
{% endimportant %}

Airzone 设备有两种主要类型：
- [Aidoo](https://www.airzonecontrol.com/aa/en/control-solutions/aidoo/wi-fi/) / [Aidoo Pro](https://www.airzonecontrol.com/aa/en/control-solutions/aidoo/pro/)
- [Easyzone（美国）](https://www.airzonecontrol.com/aa/en/control-solutions/easyzone/) / [Flexa（欧洲）](https://www.airzonecontrol.com/ib/es/soluciones-de-control/flexa/)

## Aidoo / Aidoo Pro

这些设备是 Wi-Fi 控制器，通常连接到单个分体式空调系统。

## Easyzone（美国）/ Flexa（欧洲）

这些设备连接到管道式空调、电动风口以及每个房间（区域）的独立恒温器。因此，通过单个管道式空调系统，用户可以开关空调，并在每个房间设置不同的期望温度。

典型的 Airzone HVAC 系统由一个父设备和多个子设备组成。[HVAC 模式](/home-assistant/integrations/climate/#action-set-hvac-mode)只能在父设备上更改。在子设备上，您只能启用或禁用 HVAC，并调整该特定设备的期望温度。

请注意，多个 HVAC 系统可以连接到同一个 Airzone Web 服务器。在这种情况下，每个 HVAC 系统将有一个*父区域*，并且每个 HVAC 系统还可能有*子区域*。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "Cloud API 用户名"
Password:
  description: "Cloud API 密码"
{% endconfiguration_basic %}

## 二元传感器

对于每个 Airzone 系统（HVAC 机器），将创建以下*二元传感器*：

| 条件                | 描述                                                      |
| :------------------ | :-------------------------------------------------------- |
| problems            | 指示当前系统存在错误或警告。                              |

对于每个 Airzone 区域（恒温器），将创建以下*二元传感器*：

| 条件                | 描述                                                      |
| :------------------ | :-------------------------------------------------------- |
| air_quality_active  | 指示空气质量控制正在运行。                                |
| problems            | 指示当前区域存在错误或警告。                              |

## Climate

对于每个 Airzone Aidoo（HVAC Wi-Fi 控制器），将创建一个 climate 实体。

对于每个 Airzone 区域（恒温器），将创建一个 climate 实体。

**HVAC 模式只能在*父区域*上更改。**

*子区域*只能启用/禁用相应*父区域*上选择的当前 HVAC 模式。尝试在*子区域*上更改 HVAC 模式将导致 Home Assistant 报错。

## Select

对于每个 Airzone 区域（恒温器），将创建以下*选择器*：

| 条件                | 描述                                                    |
| :------------------ | :------------------------------------------------------ |
| air_quality         | 选择所需的空气质量工作模式。                            |

## 传感器

对于每个 Airzone Aidoo（HVAC Wi-Fi 控制器），将创建以下*传感器*：

| 条件                | 描述                                                |
| :------------------ | :-------------------------------------------------- |
| temperature         | 测量 HVAC 恒温器的温度。                            |

对于每个 Airzone 区域（恒温器），将创建以下*传感器*：

| 条件                | 描述                                                          |
| :------------------ | :------------------------------------------------------------ |
| air_quality_index   | 指示当前区域的空气质量指数。                                  |
| humidity            | 测量当前区域的相对湿度。                                      |
| pm1                 | 直径小于 1&nbsp;µm 的颗粒物浓度。                             |
| pm2_5               | 直径小于 2.5&nbsp;µm 的颗粒物浓度。                           |
| pm10                | 直径小于 10&nbsp;µm 的颗粒物浓度。                            |
| temperature         | 测量当前区域的温度。                                          |

对于每个 Airzone WebServer（HVAC Wi-Fi 控制器），将创建以下*传感器*：

| 条件                | 描述                                                |
| :------------------ | :-------------------------------------------------- |
| rssi                | Wi-Fi RSSI。                                        |

## Switch

对于每个 Airzone 区域（恒温器），将创建一个 switch 实体，用于打开或关闭恒温器（不更改 HVAC 模式）。

## 热水器

对于每个支持的 Airzone 设备，将创建一个*热水器实体*。

## 故障排除

{% details "设置失败并出现 402 Payment Required 错误" %}

### 症状："402 Payment Required"

集成无法连接到 Airzone Cloud API，并报告 HTTP `402 Payment Required` 错误。

### 描述

在没有订阅的情况下，只有当 Home Assistant 和 Airzone 设备处于同一网络时，Airzone 才允许使用此集成。如果您的网络使用 IPv6，Airzone Cloud API 可能无法识别它们处于同一网络，从而返回此错误。

### 解决方案

- 确保 Home Assistant 和 Airzone 设备处于同一网络。
- 如果您的网络使用 IPv6，请让 Home Assistant 通过 IPv4 连接到 `m.airzonecloud.com`，例如在路由器中设置一条 DNS 规则，使该主机名不返回 IPv6 地址。不要在 Home Assistant 主机上关闭 IPv6，因为其他集成（如 Matter）需要它。
- 如果您的设备支持本地 API，请改用 [Airzone](/home-assistant/integrations/airzone/) 集成。
- 如果错误仍然存在，请联系 Airzone 支持以检查您的订阅。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
