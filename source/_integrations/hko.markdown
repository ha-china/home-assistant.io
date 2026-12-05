---
description: 关于如何将香港天文台（HKO）开放数据 API 集成到 Home Assistant 的说明。
ha_release: 2024.2
ha_domain: hko
---

**香港天文台**（Hong Kong Observatory）{% term integration %} 会从香港天文台的[开放数据 API](https://www.hko.gov.hk/en/abouthko/opendata_intro.htm) 获取香港特别行政区的气象数据。

目前 Home Assistant 支持以下平台：

- [天气](#weather-platform)

它会显示您所选位置的天气情况以及香港的 5 天天气预报。

{% include integrations/config_flow.md %}
