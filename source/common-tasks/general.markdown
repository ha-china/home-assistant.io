---
title: "适用于每个 Home Assistant 的常见任务"
description: "在所有 Home Assistant 安装上都相同的任务：管理用户、创建备份、配置访问令牌以及类似的日常维护工作。"
installation_name: "Installation independent"
---
本节提供的任务不依赖于特定的 Home Assistant 安装类型或特定的集成。它们可能会在其他操作流程中被引用。

## 备份

要创建、存储、下载或恢复备份，请参阅[备份](/home-assistant/common-tasks/general/backups/)。

{% include common-tasks/enable_entities.md %}

## Integrations

To add an integration, add another instance of an integration, or remove an integration instance, refer to [Integrations](/home-assistant/common-tasks/general/integrations/).

## Defining a custom polling interval

### 什么是数据轮询？

数据轮询是指以固定间隔查询设备或服务，以检查更新或获取数据的过程。通过定义自定义轮询间隔，您可以控制系统检查新数据的频率，这有助于优化性能并减少不必要的网络流量。

### 为什么使用自动化而不是更改集成的轮询配置？

为轮询创建自动化可以让您更灵活地控制轮询时机：

- 并非所有集成都具有可配置的轮询间隔。[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作适用于大多数集成。
- 自动化允许您在任意时间进行轮询。例如，如果您的太阳能面板服务商有每日请求次数限制，您可能希望减少轮询频率或在夜间停止轮询，而在白天增加轮询频率。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

## 检查实体如何获取数据

原则上，如果提供实体的集成定期向设备或服务请求数据，则该实体通过轮询获取数据。
当设备或服务主动发送数据时，实体通过推送获取数据。
要了解实体是轮询还是推送数据，请查看提供它的集成：

1. 找到实体所属的集成。前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并查看 **Integration** 列。
2. 在[集成文档](/home-assistant/integrations/)中打开该集成的页面。
3. 在页面上找到它的 IoT class。以 Push 结尾的类别（例如 Local Push）表示该集成主要接收数据。以 Polling 结尾的类别（例如 Cloud Polling）表示它会请求数据。请将 IoT class 作为集成如何获取数据的一般性参考，它不一定描述每个实体的行为。
4. 如果页面有 **Data updates** 部分，请阅读该部分以了解实体特定的行为，包括实体是支持轮询、推送更新，还是两者都支持。

