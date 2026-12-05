---
title: HELTUN
description: 使用 Z-Wave 集成连接并控制您的 HELTUN Z-Wave 设备
ha_release: '2023.3'
ha_iot_class: Local Push
ha_categories:
  - climate.thermostats_heating
  - plugs_switches
ha_domain: heltun
ha_integration_type: brand
ha_platforms:
  - Button
  - Climate
  - Switch
  - Update
ha_iot_standard: zwave
ha_brand: true
---

[HELTUN](https://www.heltun.com/) 温控器让您轻松实现供暖系统自动化，其触摸面板开关可控制您的照明和电动设备，其高负载开关可控制任何高负载设备，例如成组的灯具、加热器或单个插座。

### 固件更新

HELTUN 会定期发布带有附加特性和功能的新固件，可通过加密的 OTA（Over-The-Air，空中下载）更新流程发送到设备。在 Home Assistant 中，您可以前往设备页面，使用“更新设备固件”选项为您的设备上传 HELTUN 提供的固件。
