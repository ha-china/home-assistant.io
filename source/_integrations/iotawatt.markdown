---
description: 如何将 IoTaWatt 集成到 Home Assistant 的说明。
ha_release: 2021.9
ha_domain: iotawatt
---

用于 [IoTaWatt](https://www.iotawatt.com/) 开放式 WiFi 电力监测仪的集成。它将从电流互感器钳（输入 CT）以及在 IoTaWatt 上定义的任何输出中收集数据，并在 Home Assistant 中将它们创建为传感器。

{% include integrations/config_flow.md %}

## 能源管理与传感器可用性

你可以直接在 Home Assistant 能源仪表盘中使用这些能源传感器。

IoTaWatt 的**输入**可作为传感器使用，并显示在 Home Assistant 的 IoTaWatt 设备页面上。

你在 IoTaWatt 设备中创建的任何**输出**也可作为传感器用于能源仪表盘和模板。但是，由于 Home Assistant 关于唯一命名的策略，它们不会列在 IoTaWatt 设备页面上。当你配置能源仪表盘或创建模板或辅助元素时，开始输入已定义的 IoTaWatt 输出的名称，Home Assistant 会建议补全传感器名称。

## 能源生产系统

如果你有太阳能电池板等能源生产系统，请按照以下说明操作：

### 配置 IoTaWatt

你需要为消耗、输出和发电配置 IoTaWatt 输出传感器。

例如：

| 名称 | 单位 | 公式 |
| - | - | - |
| MainsConsumption|Watts|`(Main_In_Red + Main_In_White + Main_In_Blue) max 0` |
| MainsExport|Watts|`((Main_In_Red + Main_In_White + Main_In_Blue) min 0) abs` |
| Solar|Watts|`((Solar_Red max 0) + (Solar_White max 0) + (Solar_Blue max 0))` |

将 `(Main_In_Red + Main_In_White + Main_In_Blue)` 替换为适合你的主进线的正确公式。

#### 使用太阳能净计量系统

IoTaWatt 团队建议将太阳能输入的读数设为正值，这可以通过改变 CT 传感器的方向或在 IoTaWatt 的输入设置中勾选 `Reverse` 来实现。

将 `(Main_In_Red + Main_In_White + Main_In_Blue)` 替换为 `(Main_In_Red + Main_In_White + Main_In_Blue - Solar)`

如果你有两个名为 `Solar1` 和 `Solar2` 的太阳能传感器，则应使用：
`(Main_In_Red + Main_In_White + Main_In_Blue - Solar1 - Solar2)`

### 配置能源管理

IoTaWatt 的输出可供使用：

在电网消耗设置中，选择 `MainsConsumption.wh`  
在回馈电网设置中，选择 `MainsExport.wh`  
在太阳能发电设置中，选择 `Solar.wh`
