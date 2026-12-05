---
description: 将 iAlarm 报警系统集成到 Home Assistant 的说明。
ha_release: '2021.5'
ha_domain: ialarm
---

**iAlarm** {% term integration %} 提供与 [Antifurto365](https://www.antifurtocasa365.it/) iAlarm 报警系统的连接，并且已确认也可与 Meian 和 Emooluxr 品牌的报警系统配合使用。
最新的 iAlarm-XR 报警系统不受支持。

该平台支持以下操作：

- `alarm_control_panel.alarm_arm_away`
- `alarm_control_panel.alarm_arm_home`
- `alarm_control_panel.alarm_disarm`

{% include integrations/config_flow.md %}
