---
title: "未列出预期的数据源"
description: "关于预期的数据源未列出时的更多信息。"
---

您正在配置统计（statistics），但在下拉菜单中找不到您的数据源？

Home Assistant 仅为部分传感器保留统计数据。要了解哪些传感器具有统计数据，请参阅[长期统计](/home-assistant/docs/configuration/long-term-statistics/)。

请检查它是否在 [Recorder](/home-assistant/integrations/recorder/) 配置中被排除了。

请确保该实体（entity）使用的单位与该统计图表中已选传感器使用的单位相同。由于图表使用单一 Y 轴，因此不能在同一图表中混用单位（例如 °C 和 %，或 kW 和 W）。

否则，这是由提供该实体的集成（integration）中的缺陷导致的。集成需要正确配置其实体，以便 Home Assistant 知道需要为它跟踪统计数据以及如何跟踪。

请向该集成的作者提交 issue，并将链接 https://contributors.home-assistant.io/core/entities/sensor/#long-term-statistics 提供给他们。
