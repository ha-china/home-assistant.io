---
description: 如何将 Coinbase 传感器添加到 Home Assistant 的说明。
ha_release: 0.61
ha_domain: coinbase
---

**Coinbase** {% term integration %} 集成（integration）可让您从 [Coinbase](https://coinbase.com) 访问账户余额和汇率。

您需要在 Coinbase 的[用户设置](https://www.coinbase.com/settings/api)的 API 部分获取一个 API 密钥才能使用此集成。您的 API 密钥和密钥应分别为 `organizations/XXXXX/apiKeys/XXXXX` 和 `-----BEGIN EC PRIVATE KEY-----\nXXXXXXXXXXXXXXXXX\n-----END EC PRIVATE KEY-----\n` 的形式。创建 API 密钥时，强烈建议确保在 **API restrictions** 部分中仅勾选 **View** 复选框。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API Key:
  description: 由 Coinbase 生成的 API 密钥，此项为必填。
API Secret:
  description: 由 Coinbase 生成的 API 密钥，此项为必填。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Wallet balances to report:
  description: 用于创建账户钱包传感器的货币代码列表。
Exchange rates to report:
  description: 用于创建汇率传感器的可选货币列表。
Base currency for exchange rate sensors:
  description: 用作汇率传感器货币单位的货币。默认为美元（USD）。
Number of decimal places for exchange rates:
  description: 汇率传感器中计算的小数位数。当来自 Coinbase 的上游数据精度不足时，可能会返回较少的小数位数，这通常发生在汇率远大于基础货币的情况下，因此对计算不会有显著影响。
{% endconfiguration_basic %}
