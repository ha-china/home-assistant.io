---
description: 在 Home Assistant 中集成来自 https://currencylayer.com/ 的汇率的说明。
ha_release: 0.32
ha_domain: currencylayer
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Currencylayer** {% term integration %} 会向你显示来自 [Currencylayer](https://currencylayer.com/) 的当前汇率，该服务提供 [170 种货币](https://currencylayer.com/currencies) 的实时汇率。免费账户仅限以 USD 作为基础货币，每月允许 250 次请求，并且每日更新。

## 设置

从[此处](https://currencylayer.com/product)获取你的 API 密钥。

## 配置

要启用此传感器，请将以下行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: currencylayer
    api_key: YOUR_API_KEY
    base: USD
    quote:
      - EUR
      - INR
```

{% configuration %}
api_key:
  description: "来自 [Currencylayer](https://currencylayer.com/) 的 API 密钥。"
  required: true
  type: string
quote:
  description: 报价货币或目标货币的符号。
  required: false
  type: [string, list]
  default: Exchange rate
base:
  description: 基础货币的符号。
  required: false
  type: string
  default: USD
{% endconfiguration %}
