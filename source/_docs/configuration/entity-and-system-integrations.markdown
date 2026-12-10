---
title: "实体与系统集成"
description: "实体与系统集成提供 Home Assistant 的构建模块和核心功能，例如实体类型和 Web 界面。了解它们与其他集成有何不同。"
related:
  - docs: /docs/configuration/all-entity-and-system-integrations/
    title: All entity and system integrations
  - docs: /docs/apps-and-integrations/
    title: Apps and integrations
  - docs: /docs/configuration/entities_domains/
    title: Entities and domains
---
实体集成提供了其他集成所使用的构建模块。系统集成提供了 Home Assistant 自身的核心功能。它们通常不连接到特定的设备或服务，因此其中大多数不在[集成列表](/integrations/)中。

## 实体集成

实体集成提供其他集成所使用的 {% term entity %} 类型。例如 light、sensor 和 switch。针对特定设备（如智能灯泡）的集成会使用 light 集成将该灯泡显示为 light 实体。有关实体类型和域的更多信息，请参阅[实体和域](/docs/configuration/entities_domains/)。

## 系统集成

系统集成提供 Home Assistant 自身的一项功能。许多系统集成会自动设置。以下系统集成是两个示例：

- [Recorder](/integrations/recorder/) 将您家的历史记录存储在数据库中。[历史](/integrations/history/)和[活动](/integrations/logbook/)面板依赖它。没有 Recorder，Home Assistant 仍会显示您家的当前状态，但不会保留历史记录。
- [HTTP](/integrations/http/) 是 Home Assistant 的 Web 服务器。它提供 Home Assistant 的 Web 界面和 API。

## 附加集成页面

有些集成拥有属于另一个集成的文档页面。例如 MQTT Light 和 MQTT Sensor，它们属于 MQTT 集成。这些附加集成页面也不在集成列表中。例如，MQTT 集成页面会链接到其附加页面。

## 查找文档

每个实体集成、系统集成和附加集成页面的文档都列在[所有实体和系统集成](/docs/configuration/all-entity-and-system-integrations/)下。
