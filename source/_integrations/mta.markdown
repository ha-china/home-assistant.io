---
description: 关于如何在 Home Assistant 中集成纽约市地铁和公交实时到站信息的说明。
ha_release: 2026.3
ha_domain: mta
---

**MTA New York City Transit** {% term integration %}（集成）使用来自[大都会运输署（MTA）](https://new.mta.info/)的 GTFS-RT 数据，为纽约市交通线路提供实时的地铁和公交到站预测。

## 前提条件

- **地铁追踪**：无需 API 密钥。
- **公交追踪**：需要 [MTA Bus Time API 密钥](https://bustime.mta.info/wiki/Developers/Index)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "您的 MTA Bus Time API 密钥。公交追踪必需，仅追踪地铁时可选。"
{% endconfiguration_basic %}

## 添加地铁站

要添加地铁到站传感器：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **MTA New York City Transit** 集成。
2. 选择 **Add subway stop**。
3. 从下拉菜单中选择要监控的地铁线路。
4. 选择车站和方向（以 N/S 后缀表示北行/南行）。

## 添加公交站

要添加公交到站传感器：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **MTA New York City Transit** 集成。
2. 选择 **Add bus stop**。
3. 输入公交线路（例如 `M15`、`B46`、`Q10`）。
4. 从列表中选择车站。每个车站都附带方向信息。

{% note %}
公交追踪需要 API 密钥。如果您在初始设置时未提供，则在尝试添加公交站时会提示您输入。
{% endnote %}

## 支持的功能

该集成会为每个车站创建一个设备，包含 9 个传感器，覆盖接下来的 3 班即将到站的车辆。

### 传感器

对于接下来的 3 班到站车辆，将创建以下传感器：

- **Arrival**：显示预测到达时间的时间戳传感器。
- **Arrival destination**：列车或公交车的最终目的地。
- **Arrival route**：列车或公交车的线路标识。

## 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

默认的 {% term polling %}（轮询）间隔为 30 秒。

## 数据更新

该集成每 30 秒 {% term polling polls %}（轮询）一次 MTA 的实时数据源。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
