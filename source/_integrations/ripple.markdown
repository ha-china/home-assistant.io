---
description: 关于如何在 Home Assistant 中集成 ripple.com 数据的说明。
ha_release: 0.47
ha_domain: ripple
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ripple** {% term integration %} 集成显示来自 [Ripple.com](https://ripple.com) 的 Ripple 钱包余额。

要将 Ripple {% term integration %} 添加到您的安装中，请在 {% term "`configuration.yaml`" %} 文件中指定要监视的 ripple 地址。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ripple
    address: "r3kmLJN5D28dHuH8vZNUZpMC43pEHpaocV"
```

{% configuration %}
address:
  description: 要监视的 Ripple 钱包地址。
  required: true
  type: string
name:
  description: 前端中传感器使用的名称。
  required: false
  type: string
  default: Ripple Balance
{% endconfiguration %}
