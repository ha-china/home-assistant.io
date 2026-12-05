---
description: 如何在 Home Assistant 中设置 browser 集成的说明。
ha_release: pre 0.7
ha_domain: browser
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Browser** {% term integration %} 提供了一个动作，用于在主机上的默认浏览器中打开 URL。

## 配置

要加载此集成，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下几行。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
browser:
```

{% include integrations/actions.md %}
