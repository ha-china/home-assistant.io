---
description: 有关如何在 Home Assistant 中集成 Ukraine Alarm 的说明。
ha_release: 2022.6
ha_domain: ukraine_alarm
---

**Ukraine Alarm** {% term integration %} 使用 siren.pp.ua API（[Ukraine Alarm](https://www.ukrainealarm.com/) 网络服务的公共封装）来提供防空警报通知。该 {% term integration %} 会为您在乌克兰所选区域创建 8 个二进制传感器：

- Air
- Air (red)
- Air (yellow)
- Artillery
- Chemical
- Nuclear
- Urban Fights
- Unknown

## 空袭警报级别

该服务会报告空袭警报的危险级别，其中红色为较严重级别，黄色为较轻级别：

- 只要该区域有空袭警报处于活动状态，无论是否报告了级别，**Air** 都会开启。
- 当红色级别的空袭警报处于活动状态时，**Air (red)** 会开启。
- 当黄色级别的空袭警报处于活动状态时，**Air (yellow)** 会开启。

该服务可能会同时报告一个区域的两种级别，此时两个传感器都会开启。该服务会为每种警报类型附加级别，但只有空袭警报的级别才有意义，因此其他传感器不受其影响。

警报检查间隔设置为 10 秒，以避免 API 过载，同时仍能足够快速地做出反应。

{% include integrations/config_flow.md %}

## 限制

为避免达到 API 速率限制，您最多可以监控 5 个区域。
