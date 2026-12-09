---
description: 将 Mopeka 设备集成到 Home Assistant 的说明。
ha_release: 2023.2
ha_domain: mopeka
---

将 [Mopeka](https://www.mopekaiot.com/) 设备集成到 Home Assistant。

{% include integrations/config_flow.md %}

一旦 [蓝牙](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Mopeka 集成将自动发现设备。

在设置或更改设备选项时，可以选择介质（medium），即传感器所测量的物质，例如丙烷。传感器需要使用介质类型来调整超声波传感器计算中使用的系数。

## 支持的介质

- 丙烷（默认）
- 空气（用于如水箱等非加压的顶部向下传感器）
- 淡水（用于底部向上传感器）
- 废水
- 活水舱
- 黑水
- 原水
- 汽油
- 柴油
- LNG（液化天然气）
- 油
- 液压油

## 支持的设备

- [Pro Plus](https://www.mopekaiot.com/product/mopeka-pro-plus-sensor) (M1015)
- [Pro Check](https://www.mopekaiot.com/product/mopeka-pro-check-sensor-aluminum-lpg-cylinders-w-collar) (M1017)
- Pro-200
- Pro-200B
- [Pro H2O](https://www.mopekaiot.com/product/mopeka-pro-check-water-sensor-bottom-mount-w-collar)
- [Lippert BottleCheck](https://store.lci1.com/lippert-propane-tank-sensor-2021130655)
- [TD40](https://www.mopekaiot.com/product/mopeka-td40)
- TD200
- [Pro Check Universal](https://www.mopekaiot.com/procheckuniversal)
