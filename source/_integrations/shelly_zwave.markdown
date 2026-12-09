---
title: Shelly Z-Wave
description: 使用 Z-Wave 集成连接并控制您的 Shelly Z-Wave 设备
ha_release: '2025.6'
ha_iot_class: Local Push
ha_categories:
  - plugs_switches
  - energy.meters_monitoring
ha_domain: shelly
ha_integration_type: brand
ha_platforms:
  - binary_sensor
  - sensor
  - switch
works_with:
  - zwave
ha_iot_standard: zwave
ha_brand: true
---

[Shelly](https://shelly.com) Z-Wave 设备可在本地工作，并与 Home Assistant 中的 Z-Wave 集成无缝协作（需要 Z-Wave 适配器）。由于所有连接均在本地进行，状态更新和设备控制都能在 Home Assistant 中即时完成。

{% my add_zwave_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Z-Wave 的信息。](/home-assistant/integrations/zwave_js/)

## 支持 Home Assistant 的认证设备

{% include integrations/device_list.html brand="shelly" %}
