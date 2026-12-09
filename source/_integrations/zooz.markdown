---
title: Zooz
description: 使用 Z-Wave 集成连接并控制您的 Zooz Z-Wave 系列设备
ha_release: '2025.7'
ha_iot_class: Local Push
ha_categories:
  - plugs_switches
  - lighting
  - sensors
ha_domain: zooz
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

[Zooz](https://www.getzooz.com/) Z-Wave 设备可在本地运行，并与 Home Assistant 中的 Z-Wave 集成无缝协作（需要 Z-Wave 适配器）。由于所有连接均在本地进行，状态更新和设备控制可在 Home Assistant 中即时完成。

{% my add_zwave_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Z-Wave 的信息。](/home-assistant/integrations/zwave_js/)

## 经 Home Assistant 认证可用的设备

{% include integrations/device_list.html brand="zooz" %}

## 其他支持的设备

除认证设备外，以下设备同样受支持：

- [ZEN53 DC Motor Controller](https://www.getzooz.com/zooz-zen53-dc-motor-controller/)
- [ZSE41 Open / Close XS Sensor](https://www.getzooz.com/zooz-zse41-open-close-xs-sensor/)
