---
title: SenseCAP
description: 通过 LoRaWAN 监控 SenseCAP 传感器。
ha_categories:
  - sensors
ha_release: 2026.11
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@balloob'
ha_domain: sensecap_lorawan
ha_platforms:
  - sensor
ha_integration_type: hub
---

**SenseCAP** {% term integration %} 集成会添加来自 [LoRaWAN](/home-assistant/integrations/lorawan/) 连接的 [Seeed Studio SenseCAP](https://www.seeedstudio.com/SenseCAP-c-1825.html) 传感器。

## 支持的设备

- **S2101**：温度、相对湿度
- **S2102**：照度
- **S2103**：温度、相对湿度、二氧化碳
- **S2104**：土壤温度、土壤湿度
- **S2105**：土壤温度、土壤湿度、电导率
- **S2106**：温度、pH 值
- **S2107**：来自三个探头的温度
- **S2120**：温度、相对湿度、照度、紫外线指数、大气压强、风速、风向、阵风、降雨强度、累计降雨量

每个型号还有一个**电池**传感器，显示在设备页面的**诊断**下。S2106 和 S2107 需要 ChirpStack 目录标识。

## 前提条件

设置一个 LoRaWAN 连接集成，例如 [ChirpStack](/home-assistant/integrations/chirpstack/)，并选择包含您传感器的应用程序。在添加 SenseCAP 之前，该连接必须可用，并且至少包含一个受支持的传感器。

设备需要在服务器的设备目录中具有可识别的 SenseCAP 制造商和型号。对于 ChirpStack，请使用链接到全局设备目录中匹配型号的设备配置文件。

{% include integrations/config_flow.md %}

确认发现的 SenseCAP 集成，或手动添加它。一个条目包含来自您所有 LoRaWAN 连接的 SenseCAP 设备。

## 数据更新

当设备发送上行数据时，读数会更新。在 Home Assistant 启动后的首次读数之前，传感器会显示**未知**。如果 LoRaWAN 连接丢失，其传感器将变为不可用，直到连接恢复。

**电池**传感器在可用时使用 LoRaWAN 设备状态电池百分比，否则使用 SenseCAP 上行数据中的电池百分比。在收到电池报告之前，它会显示**未知**。

当连接集成报告添加或移除时，Home Assistant 会更新其设备列表。

## 故障排除

### 传感器未出现

检查设备是否列在[支持的设备](#supported-devices)下、是否属于所选应用程序，以及是否使用可识别的目录标识。在 {% my integrations title="**Settings** > **Devices & services**" %} 中确认 SenseCAP 集成。

### 读数未知或不可用

对于**未知**读数，请检查上行数据是否出现在您的 LoRaWAN 服务器中，并等待设备的下一次传输。对于**不可用**的传感器，请检查连接集成及其凭据。

## 移除集成

{% include integrations/remove_device_service.md %}

移除 SenseCAP 会将其设备和实体从 Home Assistant 中移除。您的 LoRaWAN 连接将保持配置状态。
