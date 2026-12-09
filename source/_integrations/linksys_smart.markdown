---
description: 将 Linksys Smart Wi-Fi 路由器集成到 Home Assistant 的说明。
ha_release: 0.48
ha_domain: linksys_smart
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Linksys Smart Wi-Fi** {% term integration %} 通过查看连接到基于 Linksys Smart Wi-Fi 的路由器上的设备来提供在线检测（presence detection）。

已测试的路由器：

- Linksys WRT3200ACM MU-MIMO Gigabit Wi-Fi Wireless Router
- Linksys WRT1900ACS Dual-band Wi-Fi Router
- Linksys EA6900 AC1900 Dual-Band Wi-Fi Router
- Linksys EA8300 Max-Stream AC2200 Tri-Band Wi-Fi Router

## 设置

要使此 {% term integration %} 正常工作，必须在路由器管理页面的本地管理访问（Local Management Access）部分禁用“通过无线访问（Access via wireless）”功能。如果未禁用“通过无线访问”，则会出现连接冲突，因为 Home Assistant 集成尝试传递用户 ID 和密码，但路由器只接受密码。

## 配置

要在您的 Home Assistant 安装中使用 Linksys Smart Wi-Fi 路由器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: linksys_smart
    host: 192.168.1.1
```

{% configuration %}
host:
  description: 路由器的主机名或 IP 地址，例如 `192.168.1.1`。
  required: true
  type: string
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
