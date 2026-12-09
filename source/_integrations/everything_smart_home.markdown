---
title: "智能家居大全"
description: 使用 ESPHome 集成连接并控制您的 Everything Smart Home 设备
ha_release: 0.85
ha_domain: everything_smart_home
ha_integration_type: virtual
ha_supporting_domain: esphome
ha_supporting_integration: ESPHome
works_with:
  - local
ha_codeowners:
  - '@jesserockz'
  - '@kbx81'
  - '@bdraco'
  - '@arturpragacz'
ha_config_flow: true
ha_platforms:
  - alarm_control_panel
  - assist_satellite
  - binary_sensor
  - button
  - camera
  - climate
  - cover
  - date
  - datetime
  - diagnostics
  - event
  - fan
  - infrared
  - light
  - lock
  - media_player
  - number
  - radio_frequency
  - select
  - sensor
  - switch
  - text
  - time
  - update
  - valve
  - water_heater
ha_iot_class: Local Push
ha_dhcp: true
ha_zeroconf: true
---

[Everything Smart Home](https://everythingsmart.io/) 生产基于 ESPHome 构建的存在传感器，包括 Everything Presence Lite、Everything Presence One 和 Everything Presence Pro。

Everything Smart Home 设备可在本地工作，并与 Home Assistant 中的 [ESPHome](/home-assistant/integrations/esphome/) {% term integration %}（集成）无缝集成。由于所有连接均在本地完成，因此来自 Home Assistant 的状态更新和设备控制都能即时完成。

{% include integrations/supported_brand.md %}

## 与 Home Assistant 认证设备兼容

{% include integrations/device_list.html brand="everything-smart-home" %}
