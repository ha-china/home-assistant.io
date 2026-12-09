---
description: Home Assistant 的内部搜索模块。
ha_release: 0.105
ha_domain: search
---

**Search** {% term integration %} 是 Home Assistant Core 内部使用的集成（integration）。

Home Assistant 中存储的所有数据都是相互关联的，构成一个图（graph）。
这意味着它可以作为图来进行搜索。

该集成允许 Home Assistant 内部搜索事物之间的关系，例如区域、设备、实体、配置条目、
[场景](/home-assistant/integrations/scene/)、[脚本](/home-assistant/integrations/script/) 和 [自动化](/home-assistant/integrations/automation/)。

目前这些关系显示在 {% term "more info dialogs" %} 的“相关”选项卡中，以及设备信息页面上。

搜索集成会随 Home Assistant 前端自动加载，无需单独配置。
