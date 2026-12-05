---
description: 在 StatsD 中记录事件。
ha_release: 0.12
ha_domain: statsd
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**StatsD** {% term integration %} 可以将所有状态变化传输到外部的 [StatsD](https://github.com/etsy/statsd) 实例。

要在您的安装中使用 `statsd` {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
statsd:
```

{% configuration %}
host:
  description: "您的 StatsD 主机的 IP 地址，例如 192.168.1.10。"
  required: true
  default: localhost
  type: string
port:
  description: 要使用的端口。
  required: false
  default: 8125
  type: integer
prefix:
  description: 要使用的前缀。
  required: false
  default: "`hass`"
  type: string
rate:
  description: 采样率。
  required: false
  default: 1
  type: integer
log_attributes:
  description: 记录状态和属性的变化。这会更改默认的统计路径。
  required: false
  default: false
  type: boolean
value_mapping:
  description: 将非数值映射为数值。
  required: false
  type: list
{% endconfiguration %}

完整示例：

```yaml
# Example configuration.yaml entry
statsd:
  prefix: home
  rate: 5
  value_mapping:
    cooling: 1
    heating: 10
```

StatsD 支持多种[后端](https://github.com/etsy/statsd/blob/master/docs/backend.md)。
