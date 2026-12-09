---
description: 将 Aruba 路由器集成到 Home Assistant 的说明。
ha_release: 0.7
ha_domain: aruba
related:
  - docs: /docs/configuration/
    title: 配置文件
---

本 {% term integration %} 通过查看连接到 [Aruba Instant](https://www.arubanetworks.com/products/networking/aruba-instant/) 设备的设备来检测是否有人在家。

支持的设备（已测试）：

- Aruba AP-105
- Aruba AP-205
- Aruba AP-505
- Aruba AP-515
- Aruba IAP-315
- Aruba IAP-335
- Aruba Instant IAP-275

{% important %}
此设备跟踪器需要在路由器上启用 telnet。
{% endimportant %}

要在您的安装中使用此设备跟踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: aruba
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
  description: 具有管理员权限的用户的用户名，通常为 `admin`。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
