---
title: Aeotec
description: 使用 Z-Wave 和 Zigbee 集成连接并控制您的 Aeotec Z-Wave 和 Zigbee 设备
ha_release: '2026.12'
ha_iot_class: Local Push
ha_categories:
  - sensors
  - security_safety
  - buttons_remotes
ha_domain: aeotec
ha_integration_type: brand
works_with:
  - zwave
  - zigbee
ha_platforms:
  - binary_sensor
  - event
  - sensor
  - siren
  - switch
ha_iot_standard: zwave
ha_brand: true
---

{% include integrations/wwha.md url="https://aeotec.com/" %}

## 可与 Home Assistant 认证设备配合使用

{% include integrations/device_list.html brand="aeotec" %}
