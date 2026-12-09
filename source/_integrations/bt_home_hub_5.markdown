---
description: 将 BT Home Hub 5 路由器集成到 Home Assistant 的说明。
ha_release: 0.22
ha_domain: bt_home_hub_5
related:
  - docs: /docs/configuration/
    title: 配置文件
---

此{% term integration %}通过查看连接到基于 [BT Home Hub 5](https://en.wikipedia.org/wiki/BT_Home_Hub) 路由器的设备来提供设备在场检测（presence detection）。

要在您的安装中使用 BT Home Hub 5 路由器，请将以下内容添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bt_home_hub_5
    host: 192.168.1.254
```

{% configuration %}
host:
  description: 路由器的 IP 地址。
  required: false
  default: 192.168.1.254
  type: string
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
