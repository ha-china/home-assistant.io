---
description: 在 Home Assistant 中设置 Alpha Vantage 的说明。
ha_release: '0.60'
ha_domain: alpha_vantage
related:
  - docs: /docs/configuration/
    title: Configuration file
---

**Alpha Vantage** {% term integration %} 使用 [Alpha Vantage](https://www.alphavantage.co) 来监控股票市场。此平台还提供汇率相关的详细信息。

要启用 `alpha_vantage` 平台，请将以下代码行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: alpha_vantage
    api_key: YOUR_API_KEY
    symbols:
      - symbol: GOOGL
        name: Google
    foreign_exchange:
      - name: USD_EUR
        from: USD
        to: EUR
```

必须配置股票代码或外汇，否则您将无法获取任何数据。

{% configuration %}
api_key:
  description: "来自 [Alpha Vantage](https://www.alphavantage.co) 的 API 密钥。"
  required: true
  type: string
symbols:
  description: 给定公司的股票市场代码列表。
  required: false
  type: map
  keys:
    name:
      description: 前端使用的传感器名称。
      required: false
      type: string
    currency:
      description: 前端使用的传感器名称。
      required: false
      type: string
      default: USD
    symbol:
      description: 给定公司的股票市场代码。
      required: true
      type: string
foreign_exchange:
  description: 货币列表。
  type: map
  required: false
  keys:
    name:
      description: 前端使用的传感器名称。
      required: false
      type: string
    from:
      description: 源货币。
      required: true
      type: string
    to:
      description: 目标货币。
      required: true
      type: string
{% endconfiguration %}

## API 信息

Alpha Vantage 提供两种 API 密钥层级，一种免费，一种付费。如果您使用的是免费版本，每天将限制为二十五次查询。该传感器每 5 分钟轮询一次，因此您每天只能获取前两小时的数据。这可以通过 `scan_interval` 变量进行配置。要查找所需的代码，您可以使用 API 的搜索功能。例如，试试[这个 SYMBOL_SEARCH 查询](https://www.alphavantage.co/query?function=SYMBOL_SEARCH&apikey=<your-api-key>&keywords=IBM)。

付费版本起步为每分钟 75 次查询，代码数量可相应大幅增加。

## 示例

在本节中，您将找到一些使用此传感器的实际示例。

### Google 以及比特币的汇率

```yaml
sensor:
  - platform: alpha_vantage
    api_key: YOUR_API_KEY
    symbols:
      - name: Google
        currency: USD
        symbol: GOOGL
    foreign_exchange:
      - from: BTC
        to: USD
        name: Bitcoin
```
