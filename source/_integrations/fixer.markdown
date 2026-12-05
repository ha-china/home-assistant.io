---
description: 关于如何在 Home Assistant 中集成来自 Fixer.io 的汇率的说明。
ha_release: 0.23
ha_domain: fixer
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Fixer** {% term integration %} 将显示来自 [Fixer.io](https://fixer.io/) 的当前汇率，该服务使用[欧洲中央银行（ECB）](https://www.ecb.europa.eu)的数据。

要了解可用[货币](https://fixer.io/symbols)的概览。

## 设置

您需要创建一个 [API 密钥](https://apilayer.com/marketplace/fixer-api#pricing)。免费账户仅支持 EUR 作为基础货币，每月允许 100 次请求，并且每小时更新一次。

## 配置

要启用此 {% term integration %}，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: fixer
    api_key: YOUR_API_KEY
    target: CHF
```

{% configuration %}
api_key:
  description: 您在 [Fixer.io](https://fixer.io/) 的 API 密钥。
  required: true
  type: string
target:
  description: 目标货币的符号。
  required: true
  type: string
name:
  description: 在前端使用的名称。
  required: false
  type: string
  default: Exchange rate
{% endconfiguration %}

有关 API 的详细信息，请参阅 [Fixer.io 文档](https://fixer.io/documentation)。
