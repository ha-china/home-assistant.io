---
description: 保持您的 Mythic Beasts DNS 更新
ha_release: 0.85
ha_domain: mythicbeastsdns
related:
  - docs: /docs/configuration/
    title: 配置文件
---

通过 **Mythic Beasts DNS** {% term integration %}，您可以自动更新您在 [Mythic Beasts](https://www.mythic-beasts.com/) 上的动态 DNS 记录。

## 配置

要在您的安装中使用该 {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
mythicbeastsdns:
  host: YOUR_HOST
  domain: YOUR_DOMAIN
  password: YOUR_API_KEY
```

{% configuration %}
  host:
    description: 您想要设为动态的第一部分，即子域名。
    required: true
    type: string
  domain:
    description: 您的域名，例如 `example.com`。
    required: true
    type: string
  password:
    description: 您域名的密码。您可以在域名页面上点击“DNS API”来设置。
    required: true
    type: string
{% endconfiguration %}
