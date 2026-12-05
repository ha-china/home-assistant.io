---
description: 将 Opple 灯具集成到 Home Assistant 的说明。
ha_release: '0.80'
ha_domain: opple
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Opple** {% term integration %} 允许您控制 Opple 智能灯具的状态。

该平台支持所有支持 Wi-Fi 的 Opple 灯具，或可以通过 App 控制的灯具。

要在您的安装中使用 Opple 灯具，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: opple
    name: LIGHT_NAME
    host: IP_ADDRESS
```

{% configuration %}
name:
  description: 显示此灯具时使用的名称。
  required: false
  type: string
  default: opple light
host:
  description: "您的 Opple 灯具的 IP 地址，例如 `192.168.0.21`。"
  required: true
  type: string
{% endconfiguration %}
