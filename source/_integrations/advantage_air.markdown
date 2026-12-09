---
description: 将 Advantage Air 空调控制器集成到 Home Assistant 的说明。
ha_release: 0.117
ha_domain: advantage_air
---

**Advantage Air** {% term integration %} 允许您在 Home Assistant 中控制 [Advantage Air](https://www.advantageair.com.au/) 空调控制器。

## 先决条件

运行 [MyPlace](https://play.google.com/store/apps/details?id=com.air.advantage.myair5)、[e-zone](https://play.google.com/store/apps/details?id=com.air.advantage.ezone) 或 [zone10e](https://play.google.com/store/apps/details?id=com.air.advantage.zone10) 的墙挂式 Android 平板电脑必须具有静态 IP，您将在 Home Assistant 的集成页面中输入该 IP。

{% include integrations/config_flow.md %}

## 实体

### 温控

该集成将为找到的每个空调系统以及每个受温度控制的区域创建温控实体。主温控实体将为其支持的每种 [MyComfort](https://www.advantageair.com.au/wp-content/uploads/2019/10/MyComfort.pdf) 温度模式提供一个预设。

- MyZone（默认）- 使用 MyZone 选择平台选择将用于温度控制的区域。将其设置为“Inactive”将使用回风口温度。e-zone 系统不支持任何 MyComfort 温度模式，因此将始终处于 MyZone 预设，且 MyZone 设置为“Inactive”。
- MyTemp - 使用主温控实体在制冷、制热和关闭之间切换。使用区域温控实体设置每个区域的目标温度。
- MyAuto - 使用所有区域的平均温度进行温度控制。设置为制热/制冷模式时，可以分别调整制热和制冷目标温度，MyAir 系统将根据需要自动在制热和制冷之间切换。

### 遮盖

该集成将为每个不受温度控制的空调区域创建遮盖实体（cover），允许您以 5% 的增量手动将开度从 0% 调整到 100%。

使用 MyPlace 时，任何百叶窗和/或车库门都将创建为遮盖实体。

### 传感器

该集成将为多个方面创建传感器实体：

- 空气滤网传感器显示是否需要更换。
- 将为“time to on”和“time to off”功能创建两个传感器实体。使用 `advantage_air.set_time_to` 动作更改这些设置。
- 每个受温度控制的区域都将有一个传感器来显示温度（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)），以及风阀的开度。
- 每个带有无线温度传感器或运动传感器的区域都将有一个报告其无线 RSSI 的传感器。

### 二进制传感器

该集成将为每个带有运动传感器的区域创建二进制传感器。

### 开关

该集成将创建开关实体，用于切换 MyFan/ezFan 设置、切换空调新风模式，以及切换 MySleep$aver（如果您的硬件支持）。

使用 MyPlace 时，任何继电器都将创建为开关实体。

### 选择

MyZone 选择实体，允许您更改用于“MyZone”功能的区域。将其设置为“Inactive”以使用回风口温度。

### 更新

更新平台显示控制器应用是否需要更新。

### 灯光

使用 MyLights 或 MyPlace 时，将为每个灯创建灯光实体。

{% include integrations/actions.md %}

## 数据更新

该集成每 15 秒 {% term polling polls %} 一次墙挂式平板电脑。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
