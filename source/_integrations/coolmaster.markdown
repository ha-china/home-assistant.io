---
description: 如何在 Home Assistant 中集成 CoolMasterNet 的说明。
ha_release: 0.88
ha_domain: coolmaster
---

**CoolMasterNet** {% term integration %} 让您可以通过 [CoolMasterNet](https://coolautomation.com/products/coolmasternet/) 控制 HVAC。

{% include integrations/config_flow.md %}

## 数据更新

该集成每 60 秒{% term polling polls %}一次 CoolMasterNet 设备。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
