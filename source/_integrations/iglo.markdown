---
description: 将 iGlo 灯集成到 Home Assistant 的说明。
ha_release: 0.61
ha_domain: iglo
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**iGlo** {% term integration %} 允许你将 [iGlo 灯](https://www.youtube.com/watch?v=oHTS9ji_v-s) 集成到 Home Assistant 中。

要在你的安装中使用 iGlo 灯，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: iglo
    host: 192.168.1.10
```

{% configuration %}
host:
  required: true
  description: 用于连接该灯的 IP 地址。
  type: string
name:
  required: false
  description: 该灯的名称。
  default: iGlo Light
  type: string
port:
  required: false
  description: 用于连接该灯的端口。
  default: 8080
  type: integer
{% endconfiguration %}
