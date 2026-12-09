---
title: FireAvert
description: 使用 Z-Wave 集成连接并控制您的 FireAvert Z-Wave 系列设备
ha_release: '2026.8'
ha_iot_class: Local Push
ha_categories:
  - security_safety
ha_domain: fireavert
ha_integration_type: brand
ha_platforms:
  - binary_sensor
  - light
  - sensor
  - switch
works_with:
  - zwave
ha_iot_standard: zwave
ha_brand: true
---

[FireAvert](https://fireavert.com/) Z-Wave 设备可在本地运行，并与 Home Assistant 中的 Z-Wave 集成无缝协作（需要 Z-Wave 适配器）。由于所有连接均在本地进行，状态更新和设备控制都能在 Home Assistant 中即时完成。

{% my add_zwave_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Z-Wave 的信息。](/home-assistant/integrations/zwave_js/)

## 与 Home Assistant 认证设备兼容

{% include integrations/device_list.html brand="fireavert" %}
