---
description: 在 Home Assistant 中设置 Leviton Decora Smart Wi-Fi 开关/调光器的说明。
ha_release: 0.51
ha_domain: decora_wifi
---

**Leviton Decora Wi-Fi** {% term integration %} 集成通过 MyLeviton API 将您的 [Leviton Decora Smart Wi-Fi](https://leviton.com/products/residential/smart-home/smart-switches) 调光器和开关连接到 Home Assistant。

## 支持的设备

以下设备已知可与该集成配合使用：

- [DW6HD1-BZ](https://leviton.com/products/dw6hd-1bz)（Decora Smart Wi-Fi 600W 调光器）
- [DW15P-1BW](https://leviton.com/products/dw15p-1bw)（Decora Smart Wi-Fi 插座）
- [DW15S-1BZ](https://leviton.com/products/dw15s-1bz)（Decora Smart Wi-Fi 15A 开关）
- [D215S-2RW](https://store.leviton.com/products/decora-smart-wi-fi-switch-2nd-gen-d215s-2rw)（Decora Smart Wi-Fi 15A 开关 - 第二代）
- [DN15S-1BW](https://leviton.com/products/dn15s-1bw)（Decora Smart 无零线开关），需通过 [MLWSB-1BW](https://leviton.com/products/mlwsb-1bw)（用于无零线开关和调光器的 Decora Smart Wi-Fi 桥接器）
- [D2MSD-1BW](https://leviton.com/products/d2msd-1bw)（Decora Smart 运动感应调光开关，Wi-Fi 第二代）

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您的 My Leviton 应用程序电子邮件地址。"
Password:
  description: "您的 My Leviton 应用程序密码。"
{% endconfiguration_basic %}

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
