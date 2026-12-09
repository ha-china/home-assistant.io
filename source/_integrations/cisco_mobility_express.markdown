---
description: 将 Cisco Mobility Express 无线控制器集成到 Home Assistant 的说明。
ha_release: '0.90'
ha_domain: cisco_mobility_express
related:
  - docs: /docs/configuration/
    title: 配置文件
---

这是一个用于 [Cisco](https://www.cisco.com) Mobility Express 无线控制器的在线检测（presence detection）扫描器。

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: cisco_mobility_express
    host: CONTROLLER_IP_ADDRESS
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: 控制器的 IP 地址，例如 `192.168.10.150`。
  required: true
  type: string
username:
  description: 具有管理员权限的用户名。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
ssl:
  description: 使用 HTTPS 而不是 HTTP 进行连接。
  required: false
  type: boolean
  default: false
verify_ssl:
  description: 启用或禁用 SSL 证书验证。如果您使用自签名 SSL 证书且尚未安装用于验证的 CA 证书，请设置为 false。
  required: false
  default: true
  type: boolean
{% endconfiguration %}

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
