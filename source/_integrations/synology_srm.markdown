---
description: 将 Synology SRM 路由器集成到 Home Assistant 的说明。
ha_release: 0.87
ha_domain: synology_srm
related:
  - docs: /docs/configuration/
    title: 配置文件
---

此{% term integration %}允许您通过查看连接到 [Synology SRM](https://www.synology.com/srm) 路由器的设备来检测是否有人在家。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: synology_srm
    host: 192.168.1.254
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: Synology SRM 路由器的主机名或 IP 地址，例如 `192.168.1.1` 或 `router.mydomain.local`
  required: true
  type: string
port:
  description: 连接到 Synology SRM 路由器的端口。
  required: false
  default: 8001
  type: integer
username:
  description: 具有管理员权限的用户名。
  required: false
  default: admin
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
ssl:
  description: 使用 HTTPS 而不是 HTTP 进行连接。
  required: false
  default: true
  type: boolean
verify_ssl:
  description: 启用或禁用 SSL 证书验证。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

有关在 SRM 上创建多个管理员的说明，请参阅 [Synology 知识中心](https://kb.synology.com/en-id/SRM/tutorial/Create_multiple_administrator_accounts_on_Synology_Router)。

已知支持的型号列表：

- RT1900ac
- RT2600ac
- MR2200ac
- RT6600ax

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
