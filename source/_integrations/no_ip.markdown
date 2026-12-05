---
description: 让你的计算机在 NO-IP.com 动态 DNS 中保持注册。
ha_release: 0.57
ha_domain: no_ip
related:
  - docs: /docs/configuration/
    title: 配置文件
---

通过 **No-IP.com** {% term integration %}，你可以将当前的 IP 地址与你的 [NO-IP.com](https://www.noip.com) 主机名或域名保持同步。

请注意，它不会确认你的主机名（免费域名需要定期确认）；你仍需手动完成此操作。

要在你的安装中使用该 {% term integration %}，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
no_ip:
  domain: subdomain.domain.com
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
```

{% configuration %}
  domain:
    description: 你的完全限定域名（FQDN）。
    required: true
    type: string
  username:
    description: 为此 DDNS 记录生成的用户名。
    required: true
    type: string
  password:
    description: 为此 DDNS 记录生成的密码。
    required: true
    type: string
  timeout:
    description: API 调用的超时时间（秒）。
    required: false
    type: integer
    default: 10
{% endconfiguration %}
