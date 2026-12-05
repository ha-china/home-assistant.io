---
description: 将 LeaOne 设备集成到 Home Assistant 的说明。
ha_release: 2024.2
ha_domain: leaone
---

将 LeaOne 健康设备集成到 Home Assistant 中。

LeoOne 以 Xiaogui 和 BAGAIL 品牌生产蓝牙体重秤和其他健康设备。

## 支持的设备

- 蓝牙体重秤 TZC4（公制）
- 蓝牙体重秤 TZC4（英制）
- 蓝牙体重秤 QJ-J（公制）

LeaOne 集成无法自动发现设备，因为 LeaOne 的蓝牙设计使用了非标准的发现机制。

{% include integrations/config_flow.md %}
