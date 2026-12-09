---
title: "Sugar Valley"
description: 使用 NeoPool 集成连接并控制您的 Sugar Valley 泳池控制器
ha_domain: sugar_valley
ha_integration_type: virtual
ha_supporting_domain: neopool
ha_supporting_integration: NeoPool
ha_release: 2026.12
ha_codeowners:
  - '@svasek'
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - light
  - number
  - select
  - sensor
  - switch
  - time
ha_iot_class: Local Polling
---

{% include integrations/supported_brand.md %}
