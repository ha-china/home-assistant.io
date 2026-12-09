---
title: Leviton Z-Wave
description: 使用 Z-Wave 集成连接并控制您的 Leviton Z-Wave 设备
ha_release: '2021.2'
ha_iot_class: Local Push
ha_codeowners:
  - '@home-assistant/z-wave'
ha_categories:
  - plugs_switches
  - lighting
ha_domain: leviton_z_wave
ha_integration_type: integration
works_with:
  - zwave
ha_platforms:
  - binary_sensor
  - button
  - climate
  - cover
  - diagnostics
  - fan
  - humidifier
  - light
  - lock
  - number
  - select
  - sensor
  - siren
  - switch
  - update
ha_iot_standard: zwave
---

[Leviton](https://leviton.com) 是 Works with Home Assistant 合作伙伴计划的成员，涵盖其 Z-Wave 产品。Leviton 致力于确保其产品保持最新状态，并可在 Home Assistant 中直接使用。[Leviton Z-Wave 产品](https://www.amazon.com/Leviton) 让您能够轻松实现照明自动化，其产品包括 DZ6HD 调光器、DZ15S 开关、ZW4SF 风扇速度控制器、DZPD3 插入式调光器、DZPA1 插入式开关和 ZW15R 插座。

Leviton Z-Wave 设备可在本地工作，并与 Home Assistant 中的 Z-Wave 集成无缝集成（需要 Z-Wave 适配器）。由于所有连接均在本地进行，状态更新和设备控制可在 Home Assistant 中即时完成。每个连接到电源的设备还可以作为 Z-Wave 路由器，扩展您的 Z-Wave 网状网络。

{% my add_zwave_device badge domain=page.ha_domain %}
<br><br>
欲了解更多信息，请使用 [Z-Wave 集成](/home-assistant/integrations/zwave_js) 页面。

## 固件更新

Leviton 提供可公开下载的固件更新。在 Home Assistant 中，您可以前往设备页面，使用“更新设备固件”选项从 Leviton 上传您设备的固件。

## Works with Home Assistant 认证设备

{% include integrations/device_list.html brand="leviton" %}
