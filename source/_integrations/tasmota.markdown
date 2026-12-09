---
description: 将 Tasmota 与 Home Assistant 集成的说明。
ha_release: '0.117'
ha_domain: tasmota
---

此{% term integration %}允许您通过 MQTT 控制 [Tasmota](https://tasmota.github.io/docs/) 设备。

## 前提条件

- 在 Home Assistant 中设置好 MQTT 代理（broker）和 [MQTT 集成](/home-assistant/integrations/mqtt/)。
- Tasmota 设备的 MQTT 设置已配置为与 MQTT 代理通信。
- Tasmota 设备已刷入 9.2 或更高版本（`tasmota-lite.bin` 不支持此集成）。
- Tasmota 设备已配置为原生发现（`SetOption19 0`）。进入 Tasmota 设备的网页界面，选择 **Tools**，然后选择 **Console**。在显示 **Enter command** 占位符的位置输入或粘贴 `SetOption19 0`，然后按 **Return**。
- 虽然 Tasmota 集成支持自定义 fulltopic，但强烈建议将 fulltopic 保持为默认值。Tasmota 并不阻止设置无效或不唯一的 fulltopic，例如缺少 `%prefix%` 或 `%topic%` 标记的 fulltopic。
- 基于 tasmota32-webcam 的设备的 `Camera` 功能仅在 Tasmota 设备与 Home Assistant 服务器位于同一本地网络时才受支持。

## 支持的功能

支持 Tasmota 的按钮、风扇、灯、继电器、传感器、窗帘、开关和摄像头。

- 当启用 `SetOption73` 时，Tasmota 按钮将作为 Home Assistant 的 `automation triggers` 添加。不会创建 `binary_sensor` 实体。您可以在设备屏幕上找到可用的 `automation triggers`。![automation triggers](/home-assistant/images/integrations/tasmota/tasmota_button_automations.png)
- Tasmota 灯将作为 Home Assistant 的 `light` 实体添加。支持单通道调光器、RGB 灯、带色温控制的 RGB 灯以及带白色控制的 RGB 灯。
- 如果设置为 `SetOption30 0`，Tasmota 继电器将作为 Home Assistant 的 `switch` 实体添加。如果设置为 `SetOption30 1`，继电器将作为 `light` 实体添加。
- Tasmota 传感器将作为 Home Assistant 的 `sensor` 实体添加。
- Tasmota 窗帘将作为 Home Assistant 的 `cover` 实体添加。目前仅支持 Shutter 模式 1 至 4。不支持 Shutter 模式 5 和 Tuya 窗帘。
- 当启用 `SetOption114` 时，Tasmota 开关将根据所使用的 `switchmode` 作为 Home Assistant 的 `binary_sensor` 实体或 `automation triggers` 添加。
- 模块配置为 `iFan02` 或 `iFan03` 的 Tasmota 设备中的风扇功能将作为 Home Assistant 的 `fan` 实体添加。不支持 Tuya 风扇。
- 搭载 [tasmota32-webcam](https://templates.blakadder.com/ai-thinker_ESP32-CAM.html) 固件的 ESP32 Tasmota 设备中的摄像头功能将作为 Home Assistant 的 `Camera` 实体添加。请注意，此功能仅在 Tasmota 设备与 Home Assistant 服务器位于同一网络时才受支持。
- 此集成还会创建最多八个状态传感器（Status Sensor），每个包含不同的信息。所有状态传感器默认[处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
  ![iot](/home-assistant/images/integrations/tasmota/tasmota_status_sensors.png)

{% include integrations/config_flow.md %}

您还必须配置每个 Tasmota 设备的 MQTT 设置，以与您所使用的 MQTT 代理通信。在 host 下输入代理地址，并输入允许访问该代理的用户名/密码组合。

如果您使用的是 Home Assistant Mosquitto Broker 应用，请先在 {% my users title="Settings > People" %} 下创建一个新的 Home Assistant 用户。然后，在 **Tasmota** > **Configure MQTT** 中，在 "Host" 下输入您的 Home Assistant 实例的地址，并在 "User" 和 "Password" 下输入您刚创建的 Home Assistant 用户。
