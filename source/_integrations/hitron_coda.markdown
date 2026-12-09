---
description: 将 Hitron CODA 路由器集成到 Home Assistant 的说明。
ha_release: 0.58
ha_domain: hitron_coda
---

**Rogers Hitron CODA** {% term integration %} 通过检查连接到 [Rogers Hitron CODA](https://www.rogers.com/customer/support/article/wi-fi-password-hitron-coda4582-cgn3amr-cgnm3552-cgn3acr-cgn3)
或 [Shaw Hitron CGNM](https://community.shaw.ca/docs/DOC-4066) 路由器的设备来提供设备在场检测（presence detection）。

要在你的安装中使用 Hitron 路由器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: hitron_coda
    host: !secret router_ip
    username: !secret router_username
    password: !secret router_password
    type: rogers
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 `192.168.0.1`。
  required: true
  type: string
username:
  description: 登录路由器所用的用户名（该用户应具有路由器 Web 界面的读取权限）。通常为 "cusadmin"。
  required: true
  type: string
password:
  description: 指定用户名的密码。通常为你的 Wi-Fi 密码。
  required: true
  type: string
type:
  description: 调制解调器的互联网服务提供商；"rogers" 或 "shaw"。默认为 "rogers"。
  required: false
  type: string
{% endconfiguration %}

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
