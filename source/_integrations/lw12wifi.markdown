---
description: 在 Home Assistant 中设置 Lagute LW-12 Wifi LED 控制器的说明。
ha_release: 0.71
ha_domain: lw12wifi
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**LAGUTE LW-12** {% term integration %} 支持 Lagute LW-12 Wifi LED 控制器。

## 配置

要启用这些灯，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下几行。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: lw12wifi
    host: IP_ADDRESS_CONTROLLER
```

{% configuration %}
host:
  description: 要控制的 LW-12 LED 灯带的主机名或 IP 地址。
  required: true
  type: string
port:
  description: 某些 LW-12 控制器固件版本监听不同的端口。
  required: false
  type: integer
  default: 5000
name:
  description: 在前端中使用的名称。
  required: false
  type: string
  default: LW-12 FC
{% endconfiguration %}
