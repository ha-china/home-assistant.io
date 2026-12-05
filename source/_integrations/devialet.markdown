---
description: 将 Devialet 设备集成到 Home Assistant 的说明。
ha_release: 2023.11
ha_domain: devialet
---

**Devialet** {% term integration %}（集成）允许您从 Home Assistant 控制 [Devialet](https://www.devialet.com) 无线音箱。

{% important %}

- 对于立体声设置，只需配置其中一个音箱即可。
- 请确保您的 Devialet 固件版本为 2.16.1 或更高版本，否则部分功能可能无法正常工作。
- 强烈建议为您的音箱分配固定的 IP 地址。

{% endimportant %}

{% include integrations/config_flow.md %}

## 已测试的型号

已知支持的设备：

- Phantom I
- Phantom II

## 关闭设备

媒体播放器的 `turn off` 按钮和 `media_player.turn_off` 动作将关闭指定系统中的所有设备。退出 OFF 模式只能通过按下每台设备上的物理按钮来实现。
