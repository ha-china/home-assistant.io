---
title: "使用 Home Assistant，我的智能家居数据是私密的吗？"
description: "是的。Home Assistant 运行在你自己的硬件上，将数据存储在本地，并尽可能通过本地网络与你的设备通信。"
ha_category: About Home Assistant
---

是的。隐私是 Home Assistant 的创立原则之一。

Home Assistant 运行在你家中的自有硬件上，你的数据存储在本地。没有云端 Home Assistant 账户，也没有任何第三方能够访问你的设备或数据。

只要{% term device %}支持，Home Assistant 就会通过你的本地网络直接与它通信，而不是经由厂商的云端。像 [Zigbee](/home-assistant/integrations/zha/)、[Z-Wave](/home-assistant/integrations/zwave_js/)、[Matter](/home-assistant/integrations/matter/)、[Thread](/home-assistant/integrations/thread/) 和 [ESPHome](/home-assistant/integrations/esphome/) 这样的本地协议完全不需要互联网连接。

可选服务（例如 [Home Assistant Link](https://www.nabucasa.com)）只执行你明确启用的功能，例如远程访问，或将 Home Assistant 连接到 Apple Home、Google Home 和 Amazon Alexa。

了解更多：

- [隐私政策](/home-assistant/privacy/)
- [Home Assistant Link](https://www.nabucasa.com)
- [浏览所有集成](/home-assistant/integrations/)
