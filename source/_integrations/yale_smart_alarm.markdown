---
description: 有关如何将 Yale Smart Alarm 集成到 Home Assistant 的说明。
ha_release: 0.78
ha_domain: yale_smart_alarm
---

**Yale Smart Living** {% term integration %} 集成通过 Yale 的 API 提供 Yale Smart Alarm 系统和 Smart Hub 的连接功能。

目前 Home Assistant 支持以下设备类型：

- 报警控制面板
- 二进制传感器
- 按钮
- 锁
- 选择器
- 传感器
- 开关

{% include integrations/config_flow.md %}

## 报警控制面板

提供的动作为 `armed_away`、`armed_home` 和 `disarmed`。

操作报警系统无需输入代码。

## 二进制传感器

支持门窗接触传感器：

- 门窗处于打开或关闭状态。
- 接触传感器电池电量低。

## 按钮

支持按下紧急按钮以触发报警。请小心操作，因为再次按下并不会重置/关闭紧急模式。

## 锁

锁平台解锁时需要输入代码，但上锁时无需代码。

## 选择器

支持设置锁的音量，可用选项为 "High"、"Low" 和 "Off"。该实体仅适用于受支持的门锁。

## 传感器

支持烟雾探测器的温度传感器。

## 开关

支持启用/禁用门锁的自动上锁功能。该实体仅适用于受支持的门锁。

该 {% term integration %} 集成可以配置为提供一个默认代码（在未提供代码时使用），以及所需的代码位数。
