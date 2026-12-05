---
description: 将 Hikvision 摄像头开关集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: hikvisioncam
related:
  - docs: /docs/configuration/
    title: 配置文件
---

此 **Hikvision** {% term integration %} 允许您控制 [Hikvision](https://www.hikvision.com/) 摄像头上的移动侦测设置。

{% important %}
目前仅支持使用默认的 HTTPS 端口。
{% endimportant %}

要在您的安装中使用 Hikvision 摄像头，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: hikvisioncam
    host: 192.168.1.32
```

在 Hikvision 摄像头设置中，您还需要进行一些更改：
- 在摄像头菜单中，导航到 Network >> Advanced Settings >> Integration Protocol。勾选 'Enable Hikvision-CGI' 复选框，并将 'Hikvision-CGI Authentication' 设置为 'digest/basic'。
- 确保摄像头用户拥有更改参数设置的权限。在菜单中导航到 System Settings >> User Management >> User Management。选择正确的用户，点击 'Modify' 并勾选 'Remote: Parameters Settings' 复选框。

{% configuration %}
host:
  description: 您的 Hikvision 摄像头的 IP 地址，例如 `192.168.1.32`。
  required: true
  type: string
port:
  description: 连接到您的 Hikvision 摄像头的端口。
  required: false
  default: 80
  type: integer
name:
  description: 此参数允许您覆盖摄像头的名称。
  required: false
  default: Hikvision Camera Motion Detection
  type: string
username:
  description: 访问您的 Hikvision 摄像头的用户名。
  required: false
  default: admin
  type: string
password:
  description: 访问您的 Hikvision 摄像头的密码。
  required: false
  default: 12345
  type: string
{% endconfiguration %}
