---
description: 有关如何在 Home Assistant 中集成 Worx Landroid WG796E.1 或 WG797E 作为传感器的说明。
ha_release: 0.54
ha_domain: worxlandroid
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Worx Landroid** {% term integration %} 集成可让您获取 Worx Landroid WG796E.1 或 WG797E 的当前状态、电池电量和错误状态。

要在您的安装中使用 Worx Landroid 割草机器人，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: worxlandroid
    host: 192.168.0.10
    pin: 1234
```

{% configuration %}
host:
  description: 割草机器人的 IP 地址或主机名。
  required: true
  type: string
pin:
  description: 割草机器人的 PIN 码。
  required: true
  type: string
allow_unreachable:
  description: 允许割草机器人超出 Wi-Fi 范围而不引发错误。
  required: false
  type: boolean
  default: true
{% endconfiguration %}
