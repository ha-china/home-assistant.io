---
description: 将 Kraken.com 传感器集成到 Home Assistant 的说明。
ha_release: 2021.6
ha_domain: kraken
---

**Kraken** {% term integration %} 允许您监控 [kraken.com](https://www.kraken.com/) 上的汇率。
有关可交易资产对的列表，请查看[这篇 Kraken 支持文章](https://support.kraken.com/articles/kraken-markets)。

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Tracked Asset Pairs:
  description: "选择您想要跟踪的资产。此列表会自动更新为 kraken.com 上可交易资产的列表"
{% endconfiguration_basic %}

## 数据更新

该集成 {% term polling polls %} 每 60 秒轮询一次 kraken.com。
