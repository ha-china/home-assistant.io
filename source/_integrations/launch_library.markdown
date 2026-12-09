---
description: 在 Home Assistant 中集成太空发射信息的说明。
ha_release: 0.83
ha_domain: launch_library
---

**Launch Library** {% term integration %} 集成提供即将进行的太空飞行的信息，包括下一次计划中的火箭发射、下一次 SpaceX Starship 发射，以及下一个 SpaceX Starship 事件。

您可以用它在仪表盘上关注下一次发射、在发射即将发生时收到通知，或通过媒体播放器播报即将进行的发射。

数据来自 The Space Devs 的 [Launch Library 2 API](https://thespacedevs.com/llapi)。

## 前提条件

没有前提条件。该集成使用公开的数据源，因此您无需账户或 API 密钥。

{% include integrations/config_flow.md %}

此集成只能添加一次。它提供的是全球下一次发射的信息，而不是针对特定地点或提供商的信息。

## 支持的功能

该集成会创建以下 {% term sensor %} 实体：

- **Next launch（下一次发射）**：下一次即将进行的火箭发射的名称。附加属性显示发射提供商、发射台、设施以及提供商的国家代码。
- **Launch time（发射时间）**：下一次发射的计划日期和时间。附加属性显示发射窗口的开始和结束时间。
- **Launch probability（发射概率）**：发射发生的估计概率，以百分比表示。当提供商未提供概率时，此项不可用。
- **Launch status（发射状态）**：下一次发射的当前状态，例如是否已确认、暂停或正在飞行中。附加属性在存在时显示暂停原因。
- **Launch mission（发射任务）**：下一次发射的任务名称。附加属性显示任务类型、目标轨道以及任务描述。
- **Next Starship launch（下一次 Starship 发射）**：下一次 SpaceX Starship 发射的计划日期和时间。附加属性显示任务标题、状态、目标轨道和描述。
- **Next Starship event（下一个 Starship 事件）**：下一个 SpaceX Starship 事件的计划日期和时间。附加属性显示事件标题、地点、直播链接和描述。

## 数据更新

该集成每小时 {% term polling "polling 轮询" %} 一次 Launch Library 2 API 以获取最新信息。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
