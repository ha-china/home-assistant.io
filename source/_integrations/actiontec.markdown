---
description: 如何将 Actiontec 路由器集成到 Home Assistant 的说明。
ha_release: 0.7
ha_domain: actiontec
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Actiontec** {% term integration %} 允许您通过查看连接到 [Actiontec](https://www.actiontec.com/) 设备的设备来检测存在。

支持的设备（已测试）：

- MI424WR (Verizon FIOS)

{% important %}
此设备跟踪器需要在路由器上启用 telnet。
{% endimportant %}

要在您的安装中使用此设备跟踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: actiontec
    host: YOUR_ROUTER_IP
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: true
  type: string
username:
  description: 具有管理权限的用户的用户名，通常为 `admin`。
  required: true
  type: string
password:
  description: 您指定管理员帐户的密码。
  required: true
  type: string
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
