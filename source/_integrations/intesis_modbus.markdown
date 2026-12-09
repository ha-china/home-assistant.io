---
title: "Intesis Modbus"
description: 有关如何将连接到 Intesis Modbus 网关的空调集成到 Home Assistant 的说明。
ha_release: 2026.12
ha_domain: intesis_modbus
ha_categories:
  - climate.heat_pumps_air_conditioning
ha_iot_class: Local Polling
ha_codeowners:
  - '@TimoPtr'
ha_config_flow: true
ha_integration_type: device
ha_platforms:
  - climate
ha_quality_scale: bronze
related:
  - url: https://www.intesis.com
    title: Intesis
  - docs: /integrations/serial/#setting-up-a-serial-connection-in-home-assistant
    title: 在 Home Assistant 中设置串行连接
  - docs: /integrations/climate/
    title: 气候
---

**Intesis Modbus** {% term integration %} 可让你控制连接到 [Intesis](https://www.intesis.com) Modbus 网关的空调。该网关连接到空调自身的控制总线，并通过 Modbus RTU 提供该设备。Home Assistant 通过串行连接在本地与网关通信，无需云服务。

使用场景：在 Home Assistant 中打开和关闭空调，并更改其模式、目标温度和风速，例如在夜间或没人在家时调低温度。

## 支持的设备

以下设备已知受该集成支持：

- Intesis INMBSMHI001R000，用于单个三菱重工室内机的 Modbus RTU 网关

## 不支持的设备

以下设备不受该集成支持：

- 用于其他空调品牌的 Intesis Modbus 网关（INMBSDAI001R000、INMBSPAN001R000、INMBSTOS001R000、INMBSLGE001R000、INMBSHIT001R000 和 INMBSSAM001R000）。该集成会在设置期间识别它们，并停止运行，同时显示一条指明该品牌的消息。
- 用于多个室内机的 Intesis Modbus 网关，例如 INMBSMHI048O000 和 INMBSMHI128O000
- 使用 IntesisHome 云的 Intesis 网关。对于这些网关，请使用 [IntesisHome](/home-assistant/integrations/intesishome/) 集成。

## 先决条件

{% include integrations/serial_connected.md %}

- 网关的 EIA-485 端口已连接到 RS-485 适配器。
- 你了解网关上的 DIP 开关是如何设置的。网关只在上电时读取这些开关，因此更改后请将其断电再重新上电。
  - **Modbus 从站地址**（SW3）：1 到 63 之间的数字。出厂默认为 1。
  - **波特率**（SW3 和 SW4）：出厂默认为 9600。网关始终使用 8 个数据位、无奇偶校验和 2 个停止位。
  - **温度格式**（SW4）：摄氏度、十分之一摄氏度或华氏度。该集成会检测此设置。
  - **终端电阻**（SW4）：当网关位于 RS-485 线路末端时，请将其开启。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Serial port:
    description: "网关所连接的 RS-485 适配器的串口。"
Baud rate:
    description: "网关 DIP 开关上设置的速度。出厂默认为 `9600`。"
Modbus unit ID:
    description: "网关 DIP 开关上设置的 Modbus 从站地址。出厂默认为 `1`。"
Unit has a swing vane:
    description: "室内机是否有电动导风板。网关无法报告此信息，因此该选项会根据网关上次报告的导风板位置预填。对于没有导风板的设备，请将其关闭，温控实体将不提供摆风模式。"
{% endconfiguration_basic %}

## 支持的功能

**Intesis Modbus** 集成提供以下实体。

### 气候

- **空调**
  - **描述**：控制连接到网关的室内机。你可以打开和关闭它，并设置模式、目标温度、风速和摆风模式。它还会显示设备测得的当前温度。
  - **模式**：制热/制冷、制热、除湿、仅送风和制冷。制热/制冷是设备的自动模式，会根据需要制热或制冷以达到目标温度。
  - **风速**：自动、低、中和高。具有四档风速的设备还提供强劲。
  - **摆风模式**：摆风和位置 1 到 4。仅当你在设置期间选择了 **设备有摆风导风板** 时可用。
  - **备注**：目标温度限制在设备报告的温度范围内，通常为 16&nbsp;°C 到 30&nbsp;°C。无论网关使用何种温度格式，Home Assistant 始终以摄氏度与网关配合工作，并以你 Home Assistant 设置中的单位显示温度。

## Intesis Modbus 自动化示例

由于空调是一个普通的温控实体，你可以在任何适用于恒温器的自动化中使用它。
这里有一个入门想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：夜间调低温度

夜间减少房间供暖可以节省能源。此自动化每天傍晚调低空调的目标温度。

- **触发器**：时间：22:00
- **动作**：设置恒温器目标温度
  - **目标**：客厅空调（`climate.living_room_air_conditioner`）
  - **目标温度**：18

{% details "YAML example for lowering the temperature at night" %}

{% example %}
automation: |
  alias: "Lower the living room temperature at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room_air_conditioner
      data:
        temperature: 18
{% endexample %}

{% enddetails %}

## 数据更新

**Intesis Modbus** 集成每 15 秒 {% term polling polls %} 一次网关。在 Home Assistant 中更改设置后，该集成会立即再次读取网关。

使用空调遥控器所做的更改会在下一次轮询后显示在 Home Assistant 中。

## 已知限制

- 网关不会报告设备当前是在制热还是制冷。温控实体显示所选模式，但不显示当前活动。
- 该集成不会发现网关。你需要手动添加每个网关。
- 该集成不支持通过 Modbus TCP 访问的网关。
- 该集成绝不会更改网关的 Modbus 从站地址或波特率。请使用 DIP 开关更改它们。

## 故障排除

{% details "Can't set up the gateway" %}

### 症状：“Failed to connect”

尝试设置该集成时，表单会显示消息 “Failed to connect”。

#### 描述

Home Assistant 未在所选串口上收到网关的应答。

#### 解决方法

1. 确保网关已通电。
2. 检查 RS-485 接线。如果 A 线和 B 线接反，网关将不会应答。
3. 确保 **波特率** 和 **Modbus 单元 ID** 与网关的 DIP 开关一致。
4. 如果网关位于 RS-485 线路末端，请确保终端电阻已开启。

### 症状：“The serial port is already in use with other settings”

尝试设置该集成时，表单会显示此消息。

#### 描述

另一个集成已使用同一串口，但连接设置不兼容。同一条 RS-485 线路上的所有设备都必须使用兼容的 Modbus 帧格式和串行设置。

#### 解决方法

将 **波特率** 与线路上其他设备匹配，并相应设置网关的 DIP 开关。将另一个集成配置为使用 Modbus RTU，采用 8 个数据位、无奇偶校验和 2 个停止位。如果这些设备无法共享这些设置，请为网关使用单独的 RS-485 适配器。

### 症状：“The gateway is still starting up”

尝试设置该集成时，表单会显示网关仍在启动的消息。

#### 描述

网关在上电后大约需要两分钟才能报告任何值。在此之前，该集成无法检测网关使用的温度格式。

#### 解决方法

等待几分钟，然后再次提交表单。

### 症状：“This is a ... gateway”

设置会停止，并显示一条指明另一空调品牌的消息。

#### 描述

网关自报为某个该集成尚不支持的品牌的型号。

#### 解决方法

没有变通方法。请参阅[支持的设备](#supported-devices)列表。

### 症状：“The device at this unit ID did not identify itself as a supported Intesis gateway”

尝试设置该集成时，表单会显示此消息。

#### 描述

此单元 ID 上有一个设备应答，但它不是受支持的网关。这会在用于多个室内机的网关中发生，或者当 **Modbus 单元 ID** 属于同一线路上的另一个设备时发生。

#### 解决方法

1. 确保 **Modbus 单元 ID** 是网关的地址，然后再次提交表单。
2. 检查你的网关是否在[支持的设备](#supported-devices)列表中。

{% enddetails %}

{% details "The air conditioner shows as unavailable" %}

### 症状：网关上电后空调显示为不可用

在停电后或网关重新上电后，空调的实体会不可用。

#### 描述

网关大约需要两分钟启动。在此期间，它尚不会报告空调。**错误** 传感器会保持可用并显示 *正在初始化*。

#### 解决方法

等待几分钟。实体将自行变为可用。

### 症状：温控实体不可用

温控实体不可用，可能是始终不可用，也可能是偶尔不可用。

#### 描述

网关停止应答，或者有应答但无法连接到空调。Home Assistant 会继续尝试，一旦网关再次报告空调，该实体就会再次变为可用。

#### 解决方法

1. 确保网关已通电。
2. 检查 RS-485 接线和终端电阻。
3. 确保 RS-485 适配器仍连接到运行 Home Assistant 的系统。
4. 检查网关与室内机之间的接线，并确保室内机已通电。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
