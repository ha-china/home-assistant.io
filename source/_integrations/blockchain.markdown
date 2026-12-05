---
description: 如何在 Home Assistant 中集成 Blockchain.com 数据的说明。
ha_release: 0.47
ha_domain: blockchain
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Blockchain.com** {% term integration %} 集成显示来自 [blockchain.com](https://blockchain.com) 的比特币钱包余额。

要将 Blockchain 传感器添加到您的安装中，请在 {% term "`configuration.yaml`" %} 文件中指定要监视的比特币地址列表。
{% include integrations/restart_ha_after_config_inclusion.md %}。传感器的状态将是所列所有地址余额的总和。

目前，仅支持原始的比特币地址格式。
例如，较新的 Segwit 和 Taproot 格式不受支持。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: blockchain
    addresses:
      - '1BMsHFczb2vY1BMDvFGWgGU8mkWVm5fupp'
      - '183J5pXWqYYsxZ7inTVw9tEpejDXyMFroe'
```

{% configuration %}
addresses:
  description: 要监视的比特币钱包地址列表。
  required: true
  type: [string, list]
{% endconfiguration %}
