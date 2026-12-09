---
description: 将 Thomson 路由器集成到 Home Assistant 的说明。
ha_release: 0.7
ha_domain: thomson
---

Thomson 生产的网络设备（品牌名为 SpeedTouch）一直持续到 2010 年，之后更名为 Technicolor。

此平台允许您通过查看连接到 [Thomson](https://www.technicolor.com/) 设备的设备来检测是否在家。

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: thomson
    host: YOUR_ROUTER_IP
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 192.168.1.1。
  required: true
  type: string
username:
  description: 具有管理员权限的用户名，通常为 *admin*。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
{% endconfiguration %}

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
