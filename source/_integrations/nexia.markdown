---
description: 将 Trane 和 American Standard 温控器集成到 Home Assistant 的说明。
ha_release: 0.108
ha_domain: nexia
---

**Nexia/American Standard/Trane** {% term integration %} 允许您将 [Nexia](https://mynexia.com/)（Trane）温控器或 [American Standard](https://asairhome.com/) 温控器集成到 Home Assistant 中。

目前支持以下 Home Assistant 设备类型：

- [二进制传感器](#binary-sensor)
- [气候](#climate)
- [传感器](#sensor)
- [场景](#scene)
- [开关](#switch)

{% include integrations/config_flow.md %}

### 二进制传感器

每个温控器会添加以下二进制传感器：

- 风机运行中（Blower Active）

### 传感器

每个温控器会添加以下传感器：

- 空气净化器模式（Air Cleaner Mode）
- 当前压缩机转速（Current Compressor Speed）
- 请求的压缩机转速（Requested Compressor Speed）
- 室外温度（Outdoor Temperature）
- 相对湿度（Relative Humidity）
- 系统状态（System Status）

每个温控器区域会添加以下传感器：

- 区域温度（Zone Temperature）
- 区域设定点状态（Zone Setpoint Status）
- 区域状态（Zone Status）

对于包含多个 RoomIQ 传感器的区域，每个 RoomIQ 传感器会添加以下传感器（如果您的设备支持 [RoomIQ](https://support.asairhome.com/hc/en-us/articles/360045784651-RoomIQ-Overview-and-Usage)）。这些传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，因为启用它们还会在每次 Nexia 数据刷新时获取当前 RoomIQ 传感器状态，这可能会增加 5–40 秒的延迟和额外的网络流量。您可以[在实体设置中启用它们](/home-assistant/docs/configuration/customizing-entities/)。

- 温度（Temperature）
- 湿度（Humidity）
- 电池电量（如果 RoomIQ 传感器由电池供电）

### 气候

气候平台允许您控制温控器。

支持以下 Trane 温控器：`XL1050`、`XL850`、`XL824`

以下 American Standard 温控器已被报告可以使用：`AZONE1050`、`AZONE850`、`ACONT824`

以下温控器不受支持：`XL624`、`XL950`、`AZONE950`、`AZEMT500`、`AZEMT400B`

其他温控器可能可以使用，但尚未经过测试。

### 数字

数字平台允许您在支持变速风机的系统上调节风机速度。

### 场景

场景平台允许您激活 nexia 自动化。

### 开关

每个温控器会添加以下启用/禁用开关：

- 紧急制热（如果设备支持）

每个温控器区域会添加以下启用/禁用开关：

- 保持模式（Hold mode）

每个 RoomIQ 传感器会添加以下包含/排除 {% term switch %}（如果设备支持
[RoomIQ](https://support.asairhome.com/hc/en-us/articles/360045784651-RoomIQ-Overview-and-Usage)）。

- 包含 `YOUR_SENSOR_NAME`（使用您的传感器名称）

这些开关允许您选择将哪些 RoomIQ 传感器包含在区域的平均温度计算中。
要更改您选择的传感器，请将每个开关设置为您的选择。
在最后一次此类更改的几秒钟后，该选择将被发送到制造商的 Web 服务。
通常需要 10–15 秒才能完成，具体取决于 Web 服务。
必须至少选择一个传感器。
如果您排除了所有传感器，开关将恢复为显示该区域的设置。

{% include integrations/actions.md %}
