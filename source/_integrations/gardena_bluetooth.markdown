---
description: 有关如何在 Home Assistant 中集成 Gardena Bluetooth 设备的说明。
ha_release: '2023.8'
ha_domain: gardena_bluetooth
---

**Gardena Bluetooth** {% term integration %} 集成允许用户将其 Gardena Bluetooth 设备集成到 Home Assistant 中。

请参阅设备章节了解支持信息：[水控](#water-control)、[灌溉阀](#irrigation-valves)、[割草机](#lawn-mowers)、[花园水泵](#gard-pumps)、[压力罐装置](#pressure-tank-units)、[Aqua Contours](#aqua-contours)。

{% include integrations/config_flow.md %}

## 配对

Gardena 设备会记住之前配对过的蓝牙适配器，最多可记住 10 个，并且只允许来自这些适配器的连接。如果您更换了适配器，或使用多个蓝牙代理（proxy），则必须先将设备与该代理或适配器配对，设备才会连接。否则，设备会静默忽略连接尝试。在 Home Assistant 中，这通常表现为超时错误。

如果遇到连接问题，请将设备重新置于配对模式，以便其学习新的代理或蓝牙适配器。对于某些设备（例如水控），需要先进行恢复出厂设置。

## 水控

- Water Control Bluetooth（[01889-20](https://www.gardena.com/int/products/watering/water-controls/water-control-bluetooth/970481101.html)）
- 土壤湿度传感器（[1867-20](https://www.gardena.com/int/products/watering/water-controls/soil-moisture-sensor/967926801.html)）

设备配对前可能需要先[恢复出厂设置](#factory-reset)，否则不允许连接。

### 限制

- 不支持离线计划设置的控制。
- 使用官方 Android 应用有时会锁定对设备的访问，直到执行[恢复出厂设置](#factory-reset)或在 Android 设备上禁用蓝牙。

### 恢复出厂设置

1. 取出电池。
2. 按住 Man. 按钮并重新装入电池。
3. 按住按钮约 10 秒钟。

## 灌溉阀

- Irrigation Valve 9 V Bluetooth（[1285-20](https://www.gardena.com/int/products/watering/sprinklersystem/irrigation-valve-9-v-bluetooth/970480401/)）

### 限制

- 灌溉阀目前尚未经过测试，但预计可以正常工作。
- Irrigation Valve 9 V Bluetooth 需要固件版本 1.7.23.29 或更新版本（请通过 Gardena Bluetooth 应用更新）。

## 割草机

### 限制

由于 Gardena Bluetooth 割草机在蓝牙之上使用了自定义协议，目前不受支持。

## Gard 水泵

- Garden Pump（[9058-61](https://www.gardena.com/int/products/pumps/watering-pumps/garden-pump-6300-silentcomfort/970645301.html)）
- Garden Pump（[9059-61](https://www.gardena.com/int/products/pumps/watering-pumps/garden-pump-6500-silentcomfort/970645501.html)）

## 压力罐装置

- Pressure Tank Unit 5600 SilentComfort（[9067-20](https://www.gardena.com/int/products/pumps/domestic-water-supply-pumps/pressure-tank-unit-5600-silentcomfort/970646301.html)）
- Pressure Tank Unit 6300 SilentComfort（[9068-20](https://www.gardena.com/int/products/pumps/domestic-water-supply-pumps/pressure-tank-unit-6300-silentcomfort/970646501.html)）

除了水泵控制之外，压力罐装置还提供当前罐内压力和水温的传感器。

## Aqua Contours

- Aqua Precise Overground（[16000-20](https://www.gardena.com/int/products/watering/sprinklersystem/aquaprecise-solar-powered-lawn-irrigation-system/970746801.html)）
- Aqua Precise Underground（[16001-20](https://www.gardena.com/int/products/watering/sprinklersystem/aquaprecise-solar-powered-lawn-pipeline-irrigation-system/970746901.html)）

对于这些设备，该集成提供流量诊断传感器，并允许您配置位置和名称。浇水轮廓以图像实体（entity）的形式呈现。

### 限制

不支持轮廓的配置，必须使用官方应用程序进行设置。
