---
title: Solyx Energy Cloud
description: 关于如何在 Home Assistant 中监控您的 Solyx Energy Nymo 设备的说明。
ha_release: 2026.11
ha_categories:
  - energy.meters_monitoring
  - energy.solar_batteries
ha_platforms:
  - sensor
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@MartinaeyNL'
ha_domain: solyx_energy_cloud
ha_integration_type: hub
related:
  - url: https://www.solyxenergy.nl
    title: Solyx Energy 网站
  - url: https://www.solyxenergy.nl/faq/
    title: 常见问题
  - url: https://www.solyxenergy.nl/contact/
    title: 提问或报告设备问题
  - url: https://github.com/home-assistant/core/issues?q=label%3A%22integration%3A+solyx_energy_cloud%22
    title: Solyx Energy Cloud 集成的问题列表
---

**Solyx Energy Cloud** {% term integration %} 用于与来自 [Solyx Energy](https://www.solyxenergy.nl) 的 Nymo 设备集成。Nymo 控制电锅炉，使用恰好原本会回馈到电网的太阳能。它让家庭能够储存多余的光伏电力并最大限度地减少馈电，而无需巨额投资。

## 前提条件

1. 在您的 Android 或 iOS 设备上打开应用商店，并安装 **Solyx Energy** 应用。
2. 创建一个账户。
3. 在应用中添加新设备，并按照说明设置您的 Nymo。
4. 完成后，转到主屏幕并选择您添加的 Nymo。进入 **Settings**（设置）选项卡。
5. 向下滚动到 **Connect your Home Assistant** 部分，然后按 **Connect**（连接）。
6. 复制 Client ID 和 Client Secret，并在 Home Assistant 中添加集成时使用它们。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Client ID:
    description: "您的 Solyx Energy 账户的 Client ID。您可以在 Solyx Energy 应用中某个设备的 **Settings 选项卡**下找到它。"
Client Secret:
    description: "您的 Solyx Energy 账户的 Client Secret。您可以在 Solyx Energy 应用中某个设备的 **Settings 选项卡**下找到它。"
{% endconfiguration_basic %}

## 支持的功能

**Solyx Energy Cloud** 集成提供以下实体（entity）。

### 传感器

- **Boiler current**
  - **描述**：以安培（A）为单位测量锅炉消耗的电流。

- **Boiler power**
  - **描述**：以瓦特（W）为单位测量锅炉的电力消耗。

- **Boiler voltage**
  - **描述**：以伏特（V）为单位测量供给锅炉的电压。

- **Days since maximum temperature**
  - **描述**：显示自锅炉上次达到最高温度以来经过的天数。

- **Grid power**
  - **描述**：以瓦特（W）为单位测量与电网交换的功率。该值可以为正或为负。

- **Days since last legionella prevention**
  - **描述**：自锅炉上次运行军团菌预防周期以来的天数，单位为天（d）。

- **Saved today**
  - **描述**：显示当天节省的能量，单位为瓦时（Wh）。

- **Saved this week**
  - **描述**：显示本周节省的能量，单位为千瓦时（kWh）。

- **Saved this month**
  - **描述**：显示本月节省的能量，单位为千瓦时（kWh）。

## 数据更新

**Solyx Energy Cloud** 集成每分钟从设备轮询一次数据。由于它使用云连接，因此需要互联网连接才能使集成正常工作。

## 已知限制

该集成使用云连接；因此，无法实现完全的本地控制。

## 故障排除

### 无法设置设备

#### 身份验证错误

请确认您已从 Solyx Energy 应用复制了正确的凭据。要重新进行身份验证，请移除该集成并重新设置。

#### 由于通信错误无法获取设备数据

在配置设备时可能会出现通信错误。这通常是由于没有可供 Home Assistant 获取或发送的数据。如果设备是最近才设置的（不到 30 分钟），等待后重试可能会有所帮助。

### 设备数据未更新

如果 Solyx Energy 应用中的数据与 Home Assistant 中的数据不一致，请检查您的互联网连接。请注意，云连接是必需的，并且数据每分钟仅更新一次。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
