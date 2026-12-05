---
description: 将 Salda Smarty 2X/3X/4X P/V 通风系统集成到 Home Assistant 的说明。
ha_release: 0.95
ha_domain: smarty
---

**Salda Smarty** {% term integration %} 集成让您可以从 Home Assistant 控制 Salda [Smarty](http://www.salda.lt/en/products/category/compact-counter-flow-units) 通风设备。您需要一个 [MB-GATEWAY](http://www.salda.lt/en/products/item/5637227077) 或类似设备来连接到您的本地网络。

目前 Home Assistant 支持以下设备类型：

- 按钮（Button）
- 风扇（Fan）
- 传感器（Sensor）
- 开关（Switch）

该集成包含一个风扇平台，用于查看和控制通风速度；一个开关平台，用于控制 Boost 状态（将风扇速度临时提升到最大值，持续 10 分钟后恢复到之前的速度）；一个按钮平台，用于重置滤网计时器；以及一个传感器平台，用于读取：

- 室外空气温度
- 排风温度
- 送风温度
- 排风风扇转速（rpm）
- 送风风扇转速（rpm）
- 报警
- 警告
- 滤网更换计时器

{% include integrations/config_flow.md %}
