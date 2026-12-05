---
description: 如何将您的 PoolSense 设备集成到 Home Assistant 中的说明。
ha_release: 0.113
ha_domain: poolsense
---

[PoolSense](https://www.proautomation.co/) 是一款智能泳池监测器，通过 SigFox 将数据发布到云端。PoolSense 免去了您修复泳池水质问题所花费的时间和精力。PoolSense 智能泳池监测器中的精准传感器会按固定时间间隔将数据发送到云服务器。

Home Assistant 目前支持以下信息：

- 氯含量
- pH 值
- 水温
- 电池
- pH 状态指示器
- 氯状态指示器

## 前提条件

您需要使用该设备配套的独立应用程序注册用户名和密码。

- [Google](https://play.google.com/store/apps/details?id=co.proautomation.app.poolSense)
- [Apple](https://apps.apple.com/app/id1288535609)

{% include integrations/config_flow.md %}

## 提示

建议您使用以下传感器创建自己的卡片：

- `sensor.poolsense_chlorine`
- `sensor.poolsense_ph`
- `sensor.poolsense_battery`
- `sensor.poolsense_temperature`
- `sensor.poolsense_last_seen`

将 `sensor.poolsense_ph_status` 和 `sensor.poolsense_chlorine_status` 保留为徽章（badge）。
