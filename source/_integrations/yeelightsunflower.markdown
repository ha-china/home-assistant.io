---
description: 在 Home Assistant 中设置 Yeelight Sunflower 网关和灯泡的说明。
ha_release: 0.39
ha_domain: yeelightsunflower
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Yeelight Sunflower** {% term integration %} 允许您通过 Home Assistant 控制 Yeelight Sunflower 灯泡。

{% note %}
"Yeelight Sunflower" 灯泡与 "Yeelight WiFi" 灯泡并不相同。
{% endnote %}

要启用您的灯具，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: yeelightsunflower
    host: 192.168.1.59
```

{% configuration %}
host:
  description: 您的 Yeelight Sunflower 网关的 IP 地址。
  required: true
  type: string
{% endconfiguration %}

{% note %}
当网关加载后，您的灯具将显示为设备，其实体名称中会包含它们的 Zigbee ID。
{% endnote %}
