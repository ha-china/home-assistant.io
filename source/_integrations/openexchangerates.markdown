---
description: 关于如何在 Home Assistant 中集成来自 https://openexchangerates.org 的汇率的说明。
ha_release: 0.23
ha_domain: openexchangerates
---

**Open Exchange Rates** {% term integration %} 将向您显示来自 [Open Exchange Rates](https://openexchangerates.org) 的当前汇率，该服务为 [170 种货币](https://openexchangerates.org/currencies) 提供实时汇率。免费账户仅支持以 USD 作为基准货币，每月允许 1000 次请求，并且每小时更新一次。

请[在此](https://openexchangerates.org/signup)获取您的 API 密钥。

{% include integrations/config_flow.md %}
