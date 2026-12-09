---
title: "集成您的燃气用量"
description: "了解如何将您的燃气用量信息添加到 Home Assistant 家庭能源管理中。"
---

有些家庭连接了燃气。燃气用于加热水、烹饪和为房屋供暖。

Home Assistant 允许您跟踪燃气用量，并轻松地将其与同一时间段的能源用量进行比较。

## 单个燃气设备

与跟踪单个能源设备类似，Home Assistant 支持跟踪单个设备的燃气用量。此功能允许您监控家中特定设备（例如热泵）的燃气消耗。

您可以通过将一个设备设置为另一个设备的“上游设备”来创建燃气设备的层级结构。这样可以避免重复计算，例如当您有一个主燃气表和各个设备的分表时。有关设置设备层级结构和避免重复计算的更多详细信息，请参阅[单个设备文档](/home-assistant/docs/energy/individual-devices/)。

## 硬件

Home Assistant 需要一个测量燃气消耗量的数据源。测量方式取决于您的安装情况。对于连接到燃气管网的家庭，燃气表通常是此数据的最佳来源。对于非管网供应的情况，例如由储罐或气瓶供气，则可能是其他测量来源。

### 连接到您的燃气表

如果您的家庭连接到燃气管网，获取此数据的最佳方式通常是直接从位于您的房屋与管网之间的燃气表读取。在某些国家/地区，这些燃气表支持标准化的本地读取方式，或通过电表提供燃气消耗信息。

#### 使用 P1 端口连接

P1 端口是荷兰、比利时和卢森堡电表上的标准化端口，它也提供燃气消耗信息。P1 读取器可以连接到此端口并接收实时信息。

我们与创作者 [Marcel Zuidwijk](https://www.zuidwijk.com) 合作开发了 [SlimmeLezer+](https://www.zuidwijk.com/product/slimmelezer-plus/)。这是一款由 [ESPHome](https://esphome.io) 驱动的高性价比 P1 读取器，可以将这些信息无缝集成到 Home Assistant 中。它在其[网站](https://www.zuidwijk.com/product/slimmelezer-plus/)上销售，固件在 [GitHub](https://github.com/zuidwijk/dsmr) 上开源。

![SlimmeLezer 连接到智能电表的照片](/home-assistant/images/docs/energy/slimmelezer.jpg)

#### 使用 AI-on-the-edge-device 读取燃气表

[AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) 是一个运行在 ESP32-CAM 上的项目，可以使用 MQTT 的 Home Assistant Discovery 功能完全集成到 Home Assistant 中。它将您的燃气/水/电表显示数字化，并以多种方式提供其数据。

![AI-on-the-edge-device 工作流程的照片](/home-assistant/images/docs/energy/ai-on-the-edge-device.jpg)

#### 使用磁力计读取燃气表

[膜式/波纹管燃气表](https://en.wikipedia.org/wiki/Gas_meter#Diaphragm/bellows_meters)是最常见的燃气表类型，几乎出现在所有住宅安装中，其运动通常可以用磁力计观测到。[QMC5883L](https://esphome.io/components/sensor/qmc5883l/) 和 [HMC5883L](https://esphome.io/components/sensor/hmc5883l/) 是 ESPHome 支持的常见且廉价的选择。[GitHub 上的这个水表燃气表项目](https://github.com/tronikos/esphome-magnetometer-water-gas-meter)让使用这些磁力计并进行校准变得容易。

#### 通过 RTL-SDR 无线读取燃气表

{% include energy/rtl_sdr.md %}

#### 使用干簧管读取燃气表

一些膜式燃气表包含一个可在外部检测到的旋转磁铁。如果您的燃气表暴露出这种磁脉冲，可以使用干簧管或磁性传感器来计算旋转次数并计算燃气消耗量。

诸如 [Zigbee Gas Counter for nRF52840](https://github.com/IgnacioHR/ZigbeeGasCounterNCS) 之类的社区 DIY 项目使用这种方法构建了可与 Zigbee2MQTT 和 Home Assistant 配合使用的电池供电 Zigbee 燃气计数器。该设备保留内部累计计数器，这有助于在 Home Assistant 或 Zigbee 协调器暂时不可用时避免数据丢失。
