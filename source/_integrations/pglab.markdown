---
description: 如何将 PG LAB Electronics 集成到 Home Assistant 的说明。
ha_release: '2025.3'
ha_domain: pglab
---

**PG LAB Electronics** {% term integrations %} 允许您在 Home Assistant 中控制 [PG LAB Electronics](https://www.pglab.dev/) 设备。

## 支持的设备

- [E-BOARD](https://www.pglab.dev/shop/p/e-board)：通过本地局域网连接来对接 I2C 设备的控制板。
- [E-RELAY](https://www.pglab.dev/shop/p/e-relay)：通过 I2C 连接控制的 8 通道继电器板。
- [E-SWITCH]：即将推出

每个 E-BOARD 设备最多可以连接 8 块 E-RELAY 板。E-BOARD 最多可以控制 64 个继电器、32 个卷帘，或两者的混合配置。

## 前提条件

- 已在 Home Assistant 中设置好 MQTT broker 和 [MQTT 集成](/home-assistant/integrations/mqtt/)。
- PG LAB Electronics 设备的 MQTT 设置已配置为与 MQTT broker 通信。

设备连接到您的 MQTT broker 后，应会被 Home Assistant 自动发现。请添加 PG LAB Electronics 集成。

### 设备配置

按照以下步骤配置每台 PG LAB Electronics 设备：

1. 给设备通电，并将其连接到您的本地网络。
2. 从路由器获取设备的 IP 地址（例如：192.168.1.7）。
3. 使用网页浏览器连接到设备内置的 web 服务器（**不要**使用 'https://...'，而是连接到 'http://192.168.1.7'）。
4. 更改默认设备名称。使用唯一且有意义的名称，例如 E_Board_Office 或 E_Board_Garden。
    - **注意：** 每台设备**必须**拥有唯一的名称。
5. 设置 MQTT broker 的地址、端口号、用户名和密码。
6. 保存配置并重启设备。

{% include integrations/config_flow.md %}

## 支持的功能

支持 PG LAB Electronics 的继电器、传感器和开关。

- PG LAB 继电器将作为 Home Assistant 的 `switch` 实体添加。
- PG LAB 卷帘将作为 Home Assistant 的 `cover` 实体添加。
- PG LAB 传感器将作为 Home Assistant 的 `sensor` 实体添加。
- 该集成还会创建诊断状态传感器，包含设备的不同信息。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
