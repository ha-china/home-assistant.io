---
description: 在 Home Assistant 中设置 zodiac 集成的说明。
ha_release: 0.116
ha_domain: zodiac
---

**Zodiac** {% term integration %} 集成用于跟踪当前的星座。

{% include integrations/config_flow.md %}

## 传感器

该集成提供一个传感器，将返回以下状态之一：
`aries`、`taurus`、`gemini`、`cancer`、`leo`、`virgo`、`libra`、`scorpio`、`sagittarius`、`capricorn`、`aquarius`、`pisces`。

该传感器还公开以下属性：

- `element`：`fire`、`air`、`earth`、`water`
- `modality`：`cardinal`、`fixed`、`mutable`
