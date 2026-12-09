---
title: GL.iNet
description: 使用 Matter 集成连接并控制您的 GL.iNet Matter 设备
ha_release: '2026.11'
ha_iot_class: Local Push
ha_categories:
  - sensors.motion_presence
ha_domain: glinet
ha_integration_type: brand
ha_platforms:
  - binary_sensor
ha_iot_standard: matter
ha_brand: true
---

[GL.iNet](https://www.gl-inet.com/) 致力于确保其产品保持最新状态，并可在 Home Assistant 中直接使用。

GL.iNet Matter 设备可在本地运行，并与 Home Assistant 中的 Matter 集成无缝协作。由于所有连接均在本地进行，状态更新和设备控制都能在 Home Assistant 中即时完成。

{% my add_matter_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Matter 的信息。](/home-assistant/integrations/matter/)
