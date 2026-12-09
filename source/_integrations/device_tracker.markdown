---
description: 在 Home Assistant 中设置设备追踪的说明。
ha_release: 0.7
ha_domain: device_tracker
related:
  - docs: /integrations/person/
    title: 人员
  - docs: /integrations/zone/
    title: 地理位置区域
---

设备追踪器（device tracker）允许你在 Home Assistant 中追踪设备。这可以通过查询你的无线路由器，或由应用程序推送位置信息来实现。

{% include integrations/building_block_integration.md %}

要设置设备追踪，请添加一个提供 `device_tracker` 实体的集成，例如用于手机位置追踪的 [Home Assistant Companion 应用](/home-assistant/integrations/mobile_app/)，或基于路由器的集成，如 [Ubiquiti UniFi](/home-assistant/integrations/unifi/)。你可以将设备追踪器连接到[人员](/home-assistant/integrations/person/)实体，并与[地理位置区域](/home-assistant/integrations/zone/)一起使用，以创建在人员或被追踪设备进入或离开某个地点时作出反应的自动化。

## 设备追踪器状态

设备追踪器可以具有以下状态。每一项都显示了你在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- 设备当前所在的最小[地理位置区域](/home-assistant/integrations/zone/)的名称。界面显示相同的名称。
- **Home**（`home`）：设备位于[家庭区域](/home-assistant/integrations/zone#home-zone)内。
- **Away**（`not_home`）：设备不在任何区域内。

此外，该实体还可能具有以下状态：

- **Unavailable**（`unavailable`）：实体当前不可用。
- **Unknown**（`unknown`）：状态尚不清楚。

### 地理位置区域

状态属性 `in_zones` 是设备所在的所有地理位置区域的列表，按大小排序，最小的区域排在最前面。

### 坐标

如果已知并共享了精确位置，设备追踪器将具有状态属性 `latitude`、`longitude`，以及可选的以米为单位的 `gps_accuracy`。

### 设备追踪器的类型

设备追踪器既可以追踪设备的精确位置（例如通过 GPS），也可以追踪设备是否连接到某个固定设备，例如 Wi-Fi 路由器或蓝牙信标。

#### 位置追踪器

追踪设备位置的设备追踪器（例如通过 GPS 或其他 GNSS）的状态属性 `tracking_type` 被设置为 `position`。

#### 连接追踪器

追踪设备是否连接到某个固定设备的设备追踪器，其状态属性 `tracking_type` 被设置为 `connection`。连接型设备追踪器假定设备在连接时位于其关联的地理位置区域内。默认关联的区域是[家庭区域](/home-assistant/integrations/zone#home-zone)，但你可以[自定义](/home-assistant/docs/configuration/customizing-entities/)设备追踪器以使用其他区域。

### 旧版设备追踪器

一些集成提供较旧的设备追踪器模型，它们没有 `tracking_type` 或 `in_zones` 状态属性。这些设备追踪器计划于 2027 年上半年移除。

## 自动化被追踪的设备

实现在场自动化的推荐方式是将被追踪的设备连接到[人员](/home-assistant/integrations/person/)实体，并使用[地理位置区域触发器](/home-assistant/integrations/zone/#list-of-triggers)。人员可以将多个追踪器（例如手机和基于路由器的追踪器）合并为一个在场状态。

地理位置区域触发器也可以直接针对设备追踪器实体，例如 `device_tracker.phone`。它们可以在人员或被追踪设备进入或离开某个区域时运行自动化。例如，你可以在到家时打开灯光，或在被追踪的设备离开学校区域时发送通知。

如果你需要对单个设备追踪器实体的原始状态作出反应，请使用[状态变化触发器](/home-assistant/triggers/state/)。设备追踪器的状态取决于提供该实体的集成。基于 GPS 的追踪器可以报告区域或自定义位置名称，而基于路由器的追踪器通常报告 `home` 或 `not_home`。
