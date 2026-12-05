---
description: 关于如何在 Home Assistant 中集成 Bizkaibus 出行时刻表数据的说明。
ha_release: 0.93
ha_domain: bizkaibus
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Bizkaibus** {% term integration %} 集成将为您显示所选站点下一班公交车的到站时间。

以下网站可以帮助您确定公交站点的 ID。您可以前往[此链接](https://apli.bizkaia.net/APPS/DANOK/TQ/DATOS_PARADAS/DATOS_Paradas.xml)，查看 STOP_ID 对应的 PR_CODE，以确认其是否正确。

要正确使用该传感器，所选线路必须停靠所选站点。

然后将数据添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: bizkaibus
    stopid: STOP_ID
    route: ROUTE_ID
```

{% configuration %}
stopid:
  description: 要获取信息的公交站点 ID。
  required: true
  type: string
route:
  description: 要获取信息的公交线路 ID。这与公交车编号相同，例如 `A3641`。
  required: true
  type: string
name:
  description: 此传感器的友好名称。
  required: false
  default: Next Bus
  type: string
{% endconfiguration %}

公共 RTPI 信息来自 [Bizkaibus API](https://apli.bizkaia.net/APPS/DANOK/TQWS/TQ.ASMX)。
