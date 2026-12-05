---
description: 将 Home Assistant 历史记录存储到 Graphite 中的说明。
ha_release: 0.13
ha_domain: graphite
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Graphite** {% term integration %} 会记录所有事件和状态变化，并将数据传送到 [graphite](http://graphiteapp.org/) 实例。

要启用此 {% term integration %}，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下几行。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
graphite:
```

{% configuration %}
host:
  description: 您的 graphite 主机的 IP 地址，例如 192.168.1.10。
  required: false
  type: string
  default: localhost
port:
  description: graphite 主机上的端口。
  required: false
  type: integer
  default: 2003
protocol:
  description: "通信协议类型：`tcp` 或 `udp`。"
  required: false
  type: string
  default: tcp
prefix:
  description: Prefix 是 graphite 中的指标前缀。
  required: false
  type: string
  default: ha
{% endconfiguration %}
