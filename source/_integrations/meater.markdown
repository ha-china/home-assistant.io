---
description: 在 Home Assistant 中集成 Meater 温度探针的说明。
ha_release: 2022.5
ha_domain: meater
---

**Meater** {% term integration %} 允许与 Apption Labs 的 [Meater 温度探针](https://meater.com/) 进行通信。

{% include integrations/config_flow.md %}

配置完成后，一旦 Home Assistant 检测到探针，它们就会被添加。当探针与 Meater Cloud 断开连接时，它们将被标记为不可用。

## 支持的功能

**Meater** 集成为每个探针提供以下实体（entity）。

### 传感器

- **环境温度**
  - **描述**：探针报告的环境温度。
  - **设备类**：temperature

- **内部温度**
  - **描述**：在探针尖端测得的温度。
  - **设备类**：temperature

- **烹饪**
  - **描述**：所选肉类的名称，或在 Meater 应用中设置的自定义名称。
  - **备注**：没有正在进行的烹饪时不可用。

- **烹饪状态**
  - **描述**：当前烹饪的状态，例如 **未开始**、**已开始**、**静置** 或 **已完成**。
  - **设备类**：enum
  - **备注**：没有正在进行的烹饪时不可用。

- **目标温度**
  - **描述**：当前烹饪的目标温度。
  - **设备类**：temperature
  - **备注**：没有正在进行的烹饪时不可用。

- **峰值温度**
  - **描述**：当前烹饪的峰值温度。
  - **设备类**：temperature
  - **备注**：没有正在进行的烹饪时不可用。

- **剩余时间**
  - **描述**：当前烹饪预计完成的时间戳，而非剩余时长。
  - **设备类**：timestamp
  - **备注**：没有正在进行的烹饪时不可用。

- **已用时间**
  - **描述**：当前烹饪开始的时间戳，而非已用时长。
  - **设备类**：timestamp
  - **备注**：没有正在进行的烹饪时不可用。

## 故障排除

只有满足以下条件后，Meater Cloud API 才会返回设备。Meater Cloud 检测到您的设备与 API 返回该设备之间可能存在延迟。

- 设备必须被 Meater Cloud 检测到。请确保您在连接到 Meater Cloud 的情况下完成过一次烹饪。
- Meater 应用或 Block 必须与设备保持活跃的蓝牙连接。
- Meater 应用或 Block 必须保持活跃的 Meater Cloud 连接。
