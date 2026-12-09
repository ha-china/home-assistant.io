---
title: "SwitchBot Matter"
description: 使用 Matter 集成连接并控制您的 SwitchBot Matter 设备
ha_release: '2025.6'
ha_iot_class: Local Push
ha_categories:
  - blinds_curtains
  - sensors
  - security_safety.locks_access
ha_domain: switchbot
ha_integration_type: brand
works_with:
  - matter
ha_platforms:
  - binary_sensor
  - cover
  - lock
  - sensor
  - switch
ha_iot_standard: matter
ha_brand: true
---

{% include integrations/wwha.md url="https://www.switch-bot.com/" %}

## 与 Home Assistant 兼容认证的设备

SwitchBot Matter 设备已通过其 Matter 网关之一获得认证：[SwitchBot Hub 2](https://www.switch-bot.com/products/switchbot-hub-2) 或 [Hub 3](https://www.switch-bot.com/products/switchbot-hub-3)。部分设备还通过基于 Wi-Fi 的 Matter 作为独立设备获得认证。

### 通过 Matter 网关

{% include integrations/device_list.html brand="SwitchBot" protocol="Vendor Hub / Bridge" %}

### 基于 Wi-Fi 的 Matter（独立设备，无需网关）

{% include integrations/device_list.html brand="SwitchBot" protocol="Matter over WiFi" %}

## 其他支持的设备

除已认证的设备外，以下设备也受支持：

- [SwitchBot Lock Ultra](https://www.switch-bot.com/products/switchbot-lock-ultra)（通过 Matter 网关）
- [SwitchBot Motion Sensor](https://www.switch-bot.com/products/motion-sensor)（通过 Matter 网关）
- [SwitchBot Multitasking Robot K11+](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11)（基于 Wi-Fi 的 Matter）
