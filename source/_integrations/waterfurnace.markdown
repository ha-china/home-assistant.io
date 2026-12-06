---
description: 如何将 WaterFurnace 地热系统集成到 Home Assistant 的说明。
ha_release: 0.62
ha_domain: waterfurnace
---

**WaterFurnace** {% term integration %} 集成通过与 WaterFurnace Symphony 网站的 WebSocket 通信，向您展示系统中的许多传感器。虽然这不是官方 API，但它与 Symphony 网站所基于的后端相同，因此应该相当稳定。

## Climate

该集成会为您账户中找到的每个地热系统创建一个 {% term climate %} 实体（entity）。您可以使用此实体直接从 Home Assistant 设置目标温度、湿度设定点和 HVAC 模式。

目前不支持将设备设置为 E-Heat 模式。如果您需要使用 E-Heat，可以通过恒温器、Symphony 网站或 Symphony 应用进行设置。

## 传感器

该集成公开以下传感器（如果可用）：

- 恒温器设定点
- 恒温器当前温度
- 出风温度
- 进水/出水回路温度
- 水流速率
- 当前湿度
- 当前湿度设定点
- 系统总功率（瓦特）
- 炉体模式
- 压缩机功率
- 风扇功率
- 辅助功率
- 回路泵功率
- 压缩机速度
- 风扇速度

## 能源

该集成还能够跟踪历史能源使用情况。您可以在能源仪表盘中跟踪总能耗。此数据每 2 小时刷新一次，因此您的能源使用数据可能会有延迟。

首次设置时，该集成会尝试获取最近 13 个月的可用数据。这可能需要长达 40 分钟才能完成。

## 前提条件

要在您的安装中使用 Waterfurnace，您需要使用您的 Symphony Waterfurnace 账户配置该集成。

{% include integrations/config_flow.md %}

{% configuration_basic %}
username:
  description: 您的 Symphony WaterFurnace 账户的电子邮件地址
password:
  description: 您的 Symphony WaterFurnace 账户的密码
{% endconfiguration_basic %}

## 移除集成

{% include integrations/remove_device_service.md %}

## 限制

如果您的账户有多个位置，则只有第一个位置中的设备可用。

此模块使用的 WebSocket 接口需要主动轮询，以防止服务器端关闭连接。默认情况下，此轮询每 10 秒进行一次。所有传感器都会在每个轮询周期内更新。
