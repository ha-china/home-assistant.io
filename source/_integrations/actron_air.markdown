---
description: 如何将 Actron Air 空调控制器集成到 Home Assistant 的说明。
ha_release: 2025.11
ha_domain: actron_air
---

**Actron Air** {% term integration %} 允许你将 [Actron Air](https://www.actronair.com.au/) 空调控制器接入 Home Assistant 进行控制。

## 前提条件

你必须拥有一台配备 Neo 或 Que 控制器的 **Actron Air** 空调，具有可用的互联网连接，并且已使用电子邮件地址注册。

## 支持的设备

此集成支持 Actron Air Neo 和 Que 控制器。

{% include integrations/config_flow.md %}

## 支持的功能

### 二元传感器

该集成会为你的 Actron Air 空调添加 **清洁滤网** 和 **除霜模式** 二元传感器。

### 气候

该集成会为主空调系统以及每个区域创建一个气候实体。主空调机组将根据 Actron Air 应用中的名称进行显示。你可以通过此实体设置温度、运行模式和风速。

每个区域将显示为单独的气候实体。你可以按区域设置温度和运行模式（如果你的空调支持）。

### 遮盖

该集成会为每个区域创建一个遮盖实体，用于报告风阀位置（开启百分比）。

{% note %}

这些实体为只读。Actron Air API 不支持手动控制风阀开启。

{% endnote %}
### 传感器

该集成会将以下传感器添加到 Home Assistant，用于你的空调：

- 压缩机容量
- 压缩机追踪温度
- 压缩机实时温度
- 压缩机模式
- 压缩机功率
- 压缩机转速
- 风速
- 室外温度

该集成会为连接到空调的每个外设添加以下传感器：

- 电池电量
- 湿度
- 温度

### 开关

该集成会将 **外出模式**、**持续送风**、**静音模式** 和 **强劲模式**（如果支持）开关添加到你的 Actron Air 空调。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
