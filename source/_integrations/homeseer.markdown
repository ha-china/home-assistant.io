---
title: HomeSeer
description: 使用 Z-Wave 集成连接并控制您的 HomeSeer Z-Wave 设备
ha_release: '2023.4'
ha_iot_class: Local Push
ha_categories:
  - plugs_switches
  - lighting
ha_domain: homeseer
ha_integration_type: brand
works_with:
  - zwave
ha_platforms:
  - binary_sensor
  - light
  - sensor
  - switch
ha_iot_standard: zwave
ha_brand: true
---

[HomeSeer](https://homeseer.com/) 是 Works with Home Assistant 合作伙伴计划的成员，其 Z-Wave 产品已加入该计划。尽管 HomeSeer 提供自己的家庭自动化软件，但他们仍致力于确保其产品保持最新状态，并可在 Home Assistant 中直接使用。

HomeSeer 产品均通过 Z-Wave Plus 认证。其墙壁开关和调光器提供便捷的额外状态 LED，可以指示家中发生的事件，并支持双击操作来触发自动化和场景。其水阀在检测到漏水时会停止水流并通知您。

HomeSeer Z-Wave 设备可在本地工作，并与 Home Assistant 中的 Z-Wave 集成无缝协作（需要 Z-Wave 适配器）。由于所有连接均在本地进行，状态更新和设备控制都能在 Home Assistant 中即时完成。

### 固件更新

HomeSeer 会定期发布包含额外特性和功能的新固件，可通过加密的 OTA（Over-The-Air，空中升级）更新过程发送到设备。在 Home Assistant 中，您可以前往设备页面，使用“更新设备固件”选项从 HomeSeer 上传您设备的固件。

{% my add_zwave_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Z-Wave 的信息。](/home-assistant/integrations/zwave_js/)
