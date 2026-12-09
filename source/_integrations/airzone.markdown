---
description: 在 Home Assistant 中集成 Airzone 的说明。
ha_release: 2022.4
ha_domain: airzone
---

此{% term integration %}与 [Airzone HVAC 分区系统](https://www.airzone.es/en/)的本地 API 进行交互。

典型的 Airzone 设备每个 HVAC 系统都有一个*父区域*（主温控器），这是唯一可以更改 HVAC 模式的区域。其余的是*子区域*，它们只能启用或禁用 HVAC，并调整该特定区域的目标温度。

请注意，多个 HVAC 系统可以连接到同一个 Airzone WebServer。在这种情况下，每个 HVAC 系统都会有一个*父区域*，并且每个 HVAC 系统也可能有*子区域*。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "网络 IP 地址"
Port:
  description: "网络端口"
ID:
  description: "Airzone 系统 ID（仅当您的设备不支持系统 ID 0 时才需要）"
{% endconfiguration_basic %}

## MQTT 更新

Airzone 在兼容的 Airzone WebServer 上支持可选的 MQTT 更新。要启用它们，请将 Airzone WebServer 配置为连接到 MQTT 代理，并在 Home Assistant 中设置 [MQTT 集成](/home-assistant/integrations/mqtt/) 以使用相同的代理。

要为现有的 Airzone 集成配置 MQTT 更新，请转到 **设置** > **设备与服务**，选择 **Airzone**，然后打开该集成的选项。输入在 Airzone WebServer 上配置的 **MQTT 主题前缀**。

将 MQTT 主题前缀留空以禁用 MQTT 更新。即使启用了 MQTT，该集成也会继续轮询 Airzone HTTP API，因为 MQTT API 仅提供部分设备和属性的更新。

## 二进制传感器

对于每个 Airzone 系统（HVAC 设备），会创建以下*二进制传感器*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| problems            | 系统有错误或警告。                 |

对于 Airzone WebServer，会创建以下*二进制传感器*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| cloud_connected     | WebServer 已连接到 Airzone Cloud。诊断传感器。 |

对于每个 Airzone 区域（温控器），会创建以下*二进制传感器*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| air_demand          | HVAC 正在运行。                    |
| battery_low         | 温控器电池警告。                   |
| cold_demand         | 制冷正在运行。                     |
| floor_demand        | 地暖正在运行。                     |
| heat_demand         | 制热正在运行。                     |
| problems            | 区域有错误或警告。                 |

## 气候

对于每个 Airzone 区域（温控器），会创建一个*气候实体*。

**HVAC 模式只能在*父区域*上更改。**

*子区域*只能启用/禁用相应*父区域*上当前选定的 HVAC 模式。尝试在*子区域*上更改 HVAC 模式将导致 Home Assistant 错误。

## 选择

对于每个 Airzone 系统（HVAC 设备），会创建以下*选择*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| Q-Adapt             | 气流控制算法。                     |

对于每个 Airzone 区域（温控器），会创建以下*选择*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| Cold Angle          | 制冷时的格栅角度。                 |
| Heat Angle          | 制热时的格栅角度。                 |
| Heat Stage          | 区域使用的制热阶段：空气、辐射或组合。仅为支持多个阶段的区域创建。 |
| Sleep               | 自动睡眠的分钟数。                 |

## 传感器

对于 Airzone DHW，会创建以下*传感器*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| temperature         | 当前 DHW 温度。                    |

对于 Airzone WebServer，会创建以下*传感器*：

| 条件                | 描述                               |
| :------------------ | :--------------------------------- |
| interface           | 正在使用的网络接口：以太网或 Wi-Fi。诊断传感器。 |
| rssi                | WiFi RSSI。                        |

对于每个 Airzone 区域（温控器），会创建以下*传感器*：

| 条件                | 描述                                     |
| :------------------ | :--------------------------------------- |
| battery             | 当前区域温控器电池。                     |
| eco_adapt           | Eco-Adapt 模式：关闭、手动、A、A+ 或 A++。诊断传感器。 |
| humidity            | 当前区域相对湿度。                       |
| temperature         | 当前区域温度。                           |
| signal_strength     | 当前区域温控器信号强度。                 |

## 开关

对于每个 Airzone 区域（温控器），会创建以下*开关实体*：

| 条件                | 描述                                                         |
| :------------------ | :----------------------------------------------------------- |
| power               | 开启或关闭该区域。                                           |
| anti_freeze         | 防冻保护。仅为支持该功能的区域创建。                         |

## 热水器

如果支持，每个 Airzone 设备都会创建一个*热水器实体*。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
