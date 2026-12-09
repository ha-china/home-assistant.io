---
description: 将基于 DD-WRT 的路由器集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: ddwrt
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**DD-WRT** {% term integration %} 集成通过查看连接到基于 [DD-WRT](https://dd-wrt.com/) 的路由器的设备来提供设备存在检测。

要在您的安装中使用 DD-WRT 路由器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: ddwrt
    host: ROUTER_IP_ADDRESS
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: true
  type: string
username:
  description: 具有管理员权限的用户名，通常为 `admin`。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
ssl:
  description: 是否通过 HTTPS 连接。
  required: false
  type: boolean
  default: false
verify_ssl:
  description: 禁用 HTTPS 资源的 SSL/TLS 验证，例如用于自签名证书。
  required: false
  type: boolean
  default: true
wireless_only:
  description: 是否仅列出直接通过 Wi-Fi 连接到路由器的设备，还是也包括通过以太网或其他网络接入点连接的设备。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

默认情况下，Home Assistant 每 5 秒从 DD-WRT 获取一次已连接设备的信息。
有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
