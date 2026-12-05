---
description: 将 Melissa Climate 集成到 Home Assistant 的说明。
ha_release: 0.63
ha_domain: melissa
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Melissa** {% term integration %} 是连接 [Melissa Climate](https://seemelissa.com/) 空调控制的主要集成。

目前 Home Assistant 支持以下设备类型：

- Climate（空调）

如果配置了 Melissa 集成，climate 平台将自动进行配置。

## 配置

要设置 Melissa {% term integration %}，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
melissa:
  username: YOUR_MELISSA_USERNAME
  password: YOUR_PASSWORD
```

{% configuration %}
  username:
    description: 访问您的 Melissa 账户所需的用户名。
    required: true
    type: string
  password:
    description: 访问您的 Melissa 账户所需的密码。
    required: true
    type: string
{% endconfiguration %}
