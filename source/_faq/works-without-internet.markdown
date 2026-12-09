---
title: "Home Assistant 能在没有互联网连接的情况下工作吗？"
description: "可以。Home Assistant 运行在你自己的硬件上，即使没有互联网连接也能继续工作。使用本地协议的设备会继续响应，你的自动化也会继续运行。"
ha_category: About Home Assistant
---

可以。Home Assistant 运行在你家中的自有硬件上，因此即使互联网中断，它也能继续工作。

使用本地协议与 Home Assistant 通信的设备，例如 [Zigbee](/home-assistant/integrations/zha/)、[Z-Wave](/home-assistant/integrations/zwave_js/)、[Matter](/home-assistant/integrations/matter/)、[Thread](/home-assistant/integrations/thread/) 和 [ESPHome](/home-assistant/integrations/esphome/)，完全不需要互联网连接。你的灯具、开关、传感器和{% term automations %}会像往常一样继续响应。

仍有一些功能需要互联网，这取决于你的选择：

- 只与厂商云通信的设备。如果某个品牌需要其自己的云服务才能工作，那么当你的互联网中断时，该集成（integration）就无法连接到设备。只要有本地替代方案，Home Assistant 都会优先使用它。
- [Home Assistant Link](https://www.nabucasa.com) 的功能，例如远程访问，以及 Apple Home、Google Home 和 Amazon Alexa 集成。
- 更新以及访问{% term app %}商店。

选择能与 Home Assistant 本地协作的设备，是让你的智能家居在任何互联网中断期间都能持续运行的最可靠方式。[Works with Home Assistant](https://works-with.home-assistant.io) 计划重点推荐经过本地控制测试的设备。

了解更多：

- [Home Assistant 可靠吗？](/home-assistant/faq/is-it-reliable/)
- [使用 Home Assistant 时，我的智能家居数据是私密的吗？](/home-assistant/faq/is-my-data-private/)
- [Works with Home Assistant](https://works-with.home-assistant.io)
