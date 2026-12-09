---
description: 将 BT Smart Hub 路由器集成到 Home Assistant 的说明。
ha_release: 0.82
ha_domain: bt_smarthub
related:
  - docs: /docs/configuration/
    title: 配置文件
---

本{% term integration %}通过查看连接到基于 [BT Smart Hub](https://en.wikipedia.org/wiki/BT_Smart_Hub) 的路由器的设备来提供在线检测（presence detection）。
该路由器有时也被称为 BT Home Hub 6。

据反馈，Plusnet Hub Two 也可以与本集成配合使用。

## 配置

要在你的安装中使用 BT Smart Hub 路由器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bt_smarthub
```

{% configuration %}
host:
  description: 路由器的 IP 地址
  default: 192.168.1.254
  required: false
  type: string
smarthub_model:
  description: 你的 BT Smarthub 1 或 2 的型号。如果省略此选项，将尝试自动检测集线器型号。
  required: false
  type: integer
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
