---
title: "将您的用水量接入 Home Assistant"
description: "了解如何将您的用水量信息添加到 Home Assistant 家庭能源管理中。"
---

Home Assistant 也允许您在家庭能源管理中跟踪您的用水量。

虽然用水量严格来说并不是“能源”，但它仍然是一种值得跟踪和监控的宝贵资源，因为它通常与能源使用（如燃气）紧密相关。此外，通过减少用水量，还可以帮助您降低生态足迹。

### 家用水表

有多种方法可以测量您家中的用水量。读取用水量的方法也有很多种。较老的水表通常只有一个常见的箭头，或者只显示累计用水量。对于这类水表，您可能需要一台配备 ESP32 摄像头的 [AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device)。虽然有效，但这种方案偏向 DIY，设置起来可能比较繁琐。

较新的水表配有一个旋转圆盘，可以通过两种方法读取。第一种方法使用光传感器，第二种方法则使用接近传感器。接近传感器检测磁场的变化，圆盘每旋转一圈代表使用了 1 升水。而光传感器方法基于自相关技术，精度可达 100 毫升，而不是传统的 1 升步进。

对于大多数水表来说，旋转编码盘配合光传感器版本就足够了。不过，一些较老或特殊的水表可能需要使用接近传感器版本。

Home Assistant 平台中也内置了可与现有产品连接的集成（integration）。

## Home Assistant 集成

Home Assistant 需要知道正在消耗的水量才能跟踪使用情况。有多种[水表计量（流体流量传感器设备）](https://en.wikipedia.org/wiki/Water_metering)硬件选项可用于此目的。根据您的设置，所需的硬件可能由您的公共供水公司提供，或者您可能需要自行购买。

一些带水表的硬件还可能提供其他实用功能或传感器，例如用于控制水阀开关的[阀门（valve）](/home-assistant/integrations/valve)，或者温度和压力（用于启用冻结警报）。

我们为能够提供用水量信息的现有产品提供了以下集成：

- [Droplet](/home-assistant/integrations/droplet)
- [Flo](/home-assistant/integrations/flo)
- [Flume](/home-assistant/integrations/flume)
- [HomeWizard Energy](/home-assistant/integrations/homewizard)
- [StreamLabs](/home-assistant/integrations/streamlabswater)
- [Suez Water](/home-assistant/integrations/suez_water)
- [Watergate](/home-assistant/integrations/watergate)

还有一些基于现有通用 IoT 协议标准的用水量监控产品：

- [Z-Wave](/home-assistant/integrations/zwave_js)
- [Zigbee](/home-assistant/integrations/zha)
- [Matter](/home-assistant/integrations/matter)

## 单个用水设备

与跟踪单个能源设备类似，Home Assistant 支持跟踪单个设备的用水量。此功能允许您监控家中特定电器或用水设施的用水量，例如洗衣机、洗碗机或单个水龙头。

您可以通过将一个设备设置为另一个设备的“上游设备”来创建用水设备的层级结构。这样可以避免重复计数，例如当您同时拥有主水表和各个设备的独立水表时。有关设置设备层级结构和避免重复计数的更多详细信息，请参阅[单个设备文档](/home-assistant/docs/energy/individual-devices/)。

## 社区制作的传感器

如果您的家用水表没有旋转圆盘、磁性圆盘或线圈，还有一些替代方案可以将用水监控无缝集成到您的智能家居设置中：

- [AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) 是一个运行在 ESP32-CAM 上的项目，可以使用 MQTT 的 Home Assistant 发现功能完全集成到 Home Assistant 中。它将您的燃气/水/电表显示数字化，并以多种方式提供其数据。![AI-on-the-edge-device 工作流程照片](/home-assistant/images/docs/energy/ai-on-the-edge-device.jpg)

如果您使用的是 Culligan 软水机，您或许可以通过内置的 `DEBUG PORT` 接口获取用水统计数据，包括 `Gallons`（加仑）、`Gallons Per Minute`（加仑/分钟）和 `Gallons to Recharge`（再生所需加仑数）：

- [cullAssistant](https://github.com/LelandSindt/cullAssistant)（ESPHome）

另外，以下商店出售基于 ESPHome 的设备，它们使用 3 相光传感器检测水表中的旋转圆盘，并将其转换为以毫升（ml）为单位的用水量：
- [Muino water meter reader](https://watermeter.muino.nl/)（ESPHome）

另外，以下商店出售基于 ESPHome 的设备，它们使用接近传感器检测水表中的旋转磁铁，并利用该脉冲对每升用水量进行计数：
- [S0tool](https://s0tool.nl/)（“Made for ESPHome”认证）
- [Waterlezer dongle](https://smart-stuff.nl/product/esphome-waterlezer-dongle/)（荷兰语）
- [Slimme Watermeter Gateway](https://smartgateways.nl/product/slimme-watermeter-gateway/)（荷兰语）
- [watermeterkit.nl](https://watermeterkit.nl/)（荷兰语）

## DIY

也许您想自己动手制作一个？
- Pieter Brinkman 有一篇[关于如何使用 ESPHome 制作自己的水传感器的不错的博客文章](https://www.pieterbrinkman.com/2022/02/02/build-a-cheap-water-usage-sensor-using-esphome-home-assistant-and-a-proximity-sensor/)，或者[制作一个水表](https://www.ztatz.nl/p1-monitor-watermeter/)，可与 [P1 Monitor](/home-assistant/integrations/p1_monitor) 集成配合使用。
- [AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) 是一个运行在 ESP32-CAM 上的项目，可以使用 MQTT 的 Home Assistant 发现功能完全集成到 Home Assistant 中。它将您的燃气/水/电表显示数字化，并以多种方式提供其数据。![AI-on-the-edge-device 工作流程照片](/home-assistant/images/docs/energy/ai-on-the-edge-device.jpg)
- [watermeter](https://github.com/nohn/watermeter) 在任何支持 Docker 的系统上运行经典 OCR 和统计模式识别。
- [Muino water meter reader 3-phase](https://muino.nl/product/3-phase-muino-light-sensor-encoder/) 使用 3 相传感器技术，使用此传感器可以实现电池供电版本。
- [使用磁力计读取水表](https://github.com/tronikos/esphome-magnetometer-water-gas-meter)，使用常见且廉价的磁力计 [QMC5883L](https://esphome.io/components/sensor/qmc5883l/) 或 [HMC5883L](https://esphome.io/components/sensor/hmc5883l/)。这应该与 Flume 水传感器兼容的所有水表兼容，而 Flume 与美国约 95% 的水表[兼容](https://help.flumewater.com/articles/1618594)。
- 一些水表使用 [Wireless M-Bus](https://en.wikipedia.org/wiki/Meter-Bus) 进行远程抄表。[wmbusmeters 项目](https://github.com/wmbusmeters/wmbusmeters/)可以自动捕获、解码、解密 M-Bus 数据包并将其转换为 MQTT。它支持多种 M-Bus 接收器，包括使用 [rtl-wmbus 库](https://github.com/xaelsouth/rtl-wmbus)的 RTL-SDR。您也可以构建一个基于 ESPHome 的 WMBus [接收器](https://github.com/SzczepanLeon/esphome-components)。有一个用于 Home Assistant 的[应用](https://github.com/wmbusmeters/wmbusmeters-ha-addon)，便于安装和配置。详情请参阅[社区页面](https://community.home-assistant.io/t/add-on-request-wmbusmeter/228988)。
- 通过 ESP32/ESP8266 和 CC1101 收发器，使用 433 MHz 上的 RADIAN 协议从 Itron EverBlu Cyble Enhanced RF 水表读取用水（或燃气）数据 [everblu-meters-esp8266/esp32](https://github.com/genestealer/everblu-meters-esp8266-improved)。在英国和欧洲广泛使用。通过 MQTT AutoDiscovery 与 Home Assistant 完全集成。根据现有文档，此方法可能也适用于 AnyQuest Cyble Enhanced、EverBlu Cyble 和 AnyQuest Cyble Basic，但这些尚未经过测试。

如果您手动集成传感器，例如使用 [MQTT](/home-assistant/integrations/mqtt) 或 [RESTful](/home-assistant/integrations/rest) 集成：请确保为这些传感器设置并提供 `device_class`、`state_class` 和 `unit_of_measurement`。

对于上面列出的任何选项，在购买之前请确保它确实适用于您所拥有的水表类型。

### 通过 RTL-SDR 无线读取水表

{% include energy/rtl_sdr.md %}

## 查看您的用水量

一旦 Home Assistant 中有了兼容的用水量传感器，请前往 {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %} 并将其添加到 **Energy** 仪表盘中。然后，Home Assistant 会使用传感器的长期统计数据来计算并显示您随时间变化的用水量。使用 **Energy** 仪表盘上的日期控件可以查看不同时间段的用水情况。

对于累计式水表，具有 `state_class: total_increasing` 的传感器可以处理水表重置的情况。当传感器数值因水表重置或更换而下降时，Home Assistant 会开始一个新的计量周期，同时将之前累计的用水量保留在其长期统计数据中。
