---
description: 关于如何集成 KIWI 智能门锁和智能门禁的说明。
ha_release: 0.72
ha_domain: kiwi
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**KIWI** {% term integration %} 允许您打开 KIWI 智能门锁和智能门禁设备。
开始使用只需要一个 KIWI 账户。请在 [KIWI 网站](https://kiwi.ki/login/) 注册。

## 配置

要启用 KIWI {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
lock:
  - platform: kiwi
    username: mail@example.com
    password: mySecretPassword
```

{% configuration %}
username:
  required: true
  description: 您的 KIWI 账户的用户名。
  type: string
password:
  required: true
  description: 您的 KIWI 账户的密码。
  type: string
{% endconfiguration %}
