---
title: "Home Assistant 可靠吗？"
description: "可靠。Home Assistant 在你自己的硬件上本地运行，即使互联网或厂商的云服务中断也能继续工作。更新每月发布一次，你可以在每次更新前创建备份。"
ha_category: About Home Assistant
---

可靠。Home Assistant 的设计目标就是在你家中日常使用的可靠性。

[Zigbee](/home-assistant/integrations/zha/)、[Z-Wave](/home-assistant/integrations/zwave_js/)、[Matter](/home-assistant/integrations/matter/)、[Thread](/home-assistant/integrations/thread/) 和 [ESPHome](/home-assistant/integrations/esphome/) 等本地协议完全在你自己的网络上运行，因此即使你的互联网连接或厂商的云服务中断，它们也能继续工作。这种本地控制也意味着你的 {% term automations %} 会继续运行。

Home Assistant 的新版本在每月的第一个星期三发布。你可以在[每次更新前创建 {% term backup %}](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)，内置的[修复系统](/home-assistant/integrations/repairs/)会主动标记问题，让你在它们成为麻烦之前解决。

了解更多：

- [Home Assistant 更新会破坏功能吗？](/home-assistant/faq/do-updates-break-things/)
- [备份](/home-assistant/common-tasks/general/backups/)
- [修复](/home-assistant/integrations/repairs/)
- [浏览所有集成](/home-assistant/integrations/)
