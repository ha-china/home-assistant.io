---
description: 将 CANDY HOUSE 的 Sesame 集成到 Home Assistant 的说明。
ha_release: 0.47
ha_domain: sesame
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Sesame 智能门锁**{% term integration %}（集成）允许您控制由 CANDY HOUSE, Inc. 制造的 [Sesame](https://candyhouse.co/) 智能门锁。

## Sesame 智能门锁版本

本文档介绍的集成仅适用于原始版 Sesame 门锁。

Sesame 智能门锁第 5 版和 Hub 第 3 版于 2025 年发布，可以通过 Matter 集成与 Home Assistant 集成。

## 配置

您的 Sesame 需要与单独购买的独立 [Wi-Fi Access Point](https://candyhouse.co/collections/frontpage/products/wi-fi-access-point) 配对。

您还需要在 [my.candyhouse.co](https://my.candyhouse.co/#/credentials) 上生成一个 API 密钥。

一旦您使用上述任一方式启用了远程访问，并且在 Sesame 应用中为该门锁的设置启用了 Integration - cloud 选项，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
lock:
  - platform: sesame
    api_key: YOUR_SESAME_API_KEY
```

{% configuration %}
api_key:
  description: 您的 Sesame 账户的 API 密钥。
  required: true
  type: string
{% endconfiguration %}
