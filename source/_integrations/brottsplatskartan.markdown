---
description: 如何将 brottsplatskartan.se 集成到 Home Assistant 的说明。
ha_release: 0.85
ha_domain: brottsplatskartan
---

**Brottsplatskartan** {% term integration %} 集成可用于追踪某一区域内报告的事件。事件包括所有报告给 [Brottsplatskartan](https://brottsplatskartan.se) 的内容。该传感器仅统计当天的事件。

{% include integrations/config_flow.md %}

## 说明

### 区域

Brottsplatskartan 会捕获某个地区（例如 Stockholms län）内的所有事件。如果定义了区域（area）参数，则任何经纬度参数都会被忽略。

### 经纬度

使用经纬度监控某个区域时，半径固定为 5 公里。无法显式地将半径设置为其他值。
