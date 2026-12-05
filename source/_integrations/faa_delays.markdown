---
description: 关于如何在 Home Assistant 中使用 FAA Delays 数据的说明
ha_release: 2021.3
ha_domain: faa_delays
---

**FAA Delays** {% term integration %} 集成基于 [FAA's National Airspace System Status](https://nasstatus.faa.gov/) 收集并显示美国机场的延误信息。

测量的数据包括：

- 地面延误
- 地面停止
- 到达/出发延误
- 关闭

{% include integrations/config_flow.md %}

## 支持的机场

输入的机场必须是美国机场的有效 IATA 机场代码。您可以在 [Airnav](https://airnav.com/airports/) 上查找 FAA 标识符来找到此代码。

## 附加延误信息

添加的每个机场将提供 5 个二进制传感器，每种延误类型对应一个。每个传感器中都有以属性形式列出的附加信息，具体取决于延误类型。每种延误类型都具有下面列出的属性：

- 地面延误
  - 平均延误时间
  - 延误原因
- 地面停止
  - 停止的预计结束时间
  - 延误原因
- 到达/出发延误
  - 最小延误时间
  - 最大延误时间
  - 延误趋势（增加/减少）
  - 延误原因
- 关闭
  - 关闭开始时间（begin）
  - 关闭结束时间（end）
