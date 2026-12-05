---
description: 有关如何在 Home Assistant 中设置 Pocket Casts 传感器的说明。
ha_release: 0.39
ha_domain: pocketcasts
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Pocket Casts** {% term integration %} 可让你在 [Pocket Casts](https://play.pocketcasts.com/) 上监控你最喜爱的播客中有多少集尚未播放。此集成需要 [Pocket Casts + Plus](https://www.pocketcasts.com/plus/) 订阅才能使用！

## 配置

要启用此传感器，请将以下行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: pocketcasts
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

{% configuration %}
username:
  description: 用于访问 PocketCasts 服务的用户名。
  required: true
  type: string
password:
  description: 给定用户名对应的密码。
  required: true
  type: string
{% endconfiguration %}
