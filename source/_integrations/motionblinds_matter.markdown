---
title: "Motionblinds Matter"
description: 通过 Matter 集成控制您的 Motionblinds Matter 设备。
ha_categories:
  - blinds_curtains
ha_domain: motionblinds_matter
ha_release: '2025.4'
ha_codeowners:
  - '@home-assistant/matter'
ha_config_flow: true
ha_platforms:
  - cover
ha_iot_class: Local Push
ha_integration_type: virtual
works_with:
  - matter
ha_iot_standard:
  - matter
---

[Motionblinds](https://motionblinds.com) 是 Works with Home Assistant 合作伙伴计划的成员（针对其 Matter 产品）。Motionblinds 致力于确保其产品保持最新状态，并可在 Home Assistant 中直接使用。

Motionblinds Matter 设备可在本地工作，并与 Home Assistant 中的 Matter 集成无缝协作。由于所有连接均在本地进行，状态更新和设备控制在 Home Assistant 中即时完成。

{% my add_matter_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Matter 的信息。](/home-assistant/integrations/matter/)

## Works with Home Assistant 认证设备

### Motionblinds（带蓝牙和 433MHz）

要通过 Matter 连接这些电机，您需要 Motionblinds Matter 网桥（CM-55）。

{% include integrations/device_list.html brand="motionblinds" protocol="Vendor Hub / Bridge" %}

### Eve Motionblinds（带 Matter 和 Thread）

由 Eve 提供的基于 Matter 的 Motionblinds 设备需要 Thread 边界路由器才能连接到网络。有关 Thread 的更多信息，请参阅 [Thread 文档](/home-assistant/integrations/thread/)。

{% include integrations/device_list.html brand="motionblinds" protocol="Matter over Thread" %}

## 其他支持的设备

除了认证设备之外，以下设备也可通过 Motionblinds Matter 网桥（CM-55）获得支持：

- [CM-52 Motionblinds Smart Frame Motor 0.5Nm](https://motionblinds.com/blog/motionblinds-smart-frame-wins-r-t-innovation-award)

要了解在哪里可以购买配备定制窗帘的这些电机，请访问 [Motionblinds 门店查询页面](https://motionblinds.com/stores)。

要了解有关这些电机及技术信息的更多内容，请访问 [Motionblinds 网站](https://motionblinds.com/smart-connectivity/home-assistant)。
