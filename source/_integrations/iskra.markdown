---
description: 将 Iskra 电能表连接到 Home Assistant 的说明。
ha_release: '2024.10'
ha_domain: iskra
---

[Iskra](https://www.iskra.eu/) {% term integration %} 集成允许您将 Iskra 电能表和电能质量分析仪连接到 Home Assistant。数据通过 Modbus TCP 或 Iskra Smart Gateway 的 REST API 进行轮询。

## 支持的设备

本集成支持 Iskra 的设备，请勿将其与 Iskraemeco 混淆，后者是另一家电能表制造商，通常被电力供应商用于计费目的。

### 电能表

大多数 Iskra 的 DIN 导轨安装式电能表支持通过 RS485 和 IR 的 Modbus RTU。要集成它们，您需要一个 Modbus TCP 网关或 Iskra 的 Smart Gateway：

- Impact 系列（[IE38XX / IE14XX](https://www.iskra.eu/en/Iskra-Energy-meters/)）
- WM 系列（[WM3XX / WM1XX](https://www.iskra.eu/en/Iskra-Energy-meters/)）

### 电能质量分析仪

这些设备通常支持以太网连接，并使用 Modbus TCP 进行数据轮询：

- iMT/MT 系列（[MTXXX / iMTXXX](https://www.iskra.eu/en/NEW_SERIES_Universal_measuring_devices_/)）
- iMC/MC 系列（[MCXXX / iMCXXX](https://www.iskra.eu/en/NEW_SERIES_Universal_measuring_devices_/)）

## 配置选项

有两种方式可以在 Home Assistant 中配置您的设备：
- [使用带 REST API 的 Smart Gateway](#smart-gateway-with-rest-api)
- [使用 Modbus TCP 连接](#modbus-tcp-connection)

### 带 REST API 的 Smart Gateway

如果您的设备支持通过 RS485/IR 的 Modbus RTU，您可以使用 Iskra 的 Smart Gateway 通过 REST API 连接它们：

- **Smart Gateway**：将您的设备连接到 Smart Gateway，并将设备添加到 Smart Gateway 的配置中。还建议为您的 Smart Gateway 设置静态 IP。
- **Home Assistant**：添加 Iskra 集成，输入 Smart Gateway 的 **IP 地址**，并在 Home Assistant 集成中选择 **RestAPI** 作为连接类型。如果需要身份验证，Home Assistant 会提示您输入 Smart Gateway 的**凭据**。在 Smart Gateway 上配置的所有设备将自动添加到您的 Home Assistant 中。

### Modbus TCP 连接

如果您的设备支持直接网络连接，例如 PQ 分析仪（通常是 iMC/MC 系列/iMT/MT 系列），您可以使用 Modbus TCP：

- **设备**：使用 [MiQen](https://www.iskra.si/sl/Programska-oprema/MiQen/) 软件找到您的设备，并将其配置为使用静态 IP。
- **Home Assistant**：添加 Iskra 集成，输入设备的 **IP 地址**，并在 Home Assistant 集成中选择 **Modbus TCP** 作为连接类型。Home Assistant 会提示您输入设备的 Modbus TCP 端口和 Modbus 地址。

{% include integrations/config_flow.md %}

## 传感器

本集成提供每个相位的功率、电流和电压的详细信息。数据每分钟更新一次。

| 名称                     | 单位         | 描述                                            |
| ------------------------ | ------------ | ------------------------------------------------------ |
| total_active_power       | W            | 总有功功率                                     |
| total_reactive_power     | var          | 总无功功率                                   |
| total_apparent_power     | VA           | 总视在功率                                   |
| phase1_power             | W            | 相位 1 有功功率                                   |
| phase2_power             | W            | 相位 2 有功功率                                   |
| phase3_power             | W            | 相位 3 有功功率                                   |
| phase1_voltage           | V            | 相位 1 电压                                        |
| phase2_voltage           | V            | 相位 2 电压                                        |
| phase3_voltage           | V            | 相位 3 电压                                        |
| phase1_current           | A            | 相位 1 电流                                        |
| phase2_current           | A            | 相位 2 电流                                        |
| phase3_current           | A            | 相位 3 电流                                        |
| frequency                | Hz           | 频率                                              |
| non_resettable_counter_x | Wh/varh/VAh | 按设备配置的不可重置电能计数器 |
| resettable_counter_x     | Wh/varh/VAh | 按设备配置的可重置电能计数器     |
