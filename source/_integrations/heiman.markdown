---
title: Heiman
description: 使用 Matter 集成连接并控制您的 Heiman Matter 设备
ha_release: '2026.2'
ha_iot_class: Local Push
ha_categories:
  - security_safety.smoke_co_alarms
  - sensors
  - water.meters_leak_detection
ha_domain: heiman
ha_integration_type: brand
works_with:
  - matter
ha_platforms:
  - binary_sensor
  - sensor
ha_iot_standard: matter
ha_brand: true
---

{% include integrations/wwha.md url="https://www.heimantech.com/" %}

## 经“与 Home Assistant 兼容”（Works with Home Assistant）认证的设备

{% include integrations/device_list.html brand="heiman" %}
