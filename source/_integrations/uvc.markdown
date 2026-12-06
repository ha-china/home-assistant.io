---
description: 在 Home Assistant 中集成 UVC 摄像头的说明。
ha_release: 0.13
ha_domain: uvc
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ubiquiti UniFi Video** {% term integration %} 允许您将 [UniFi Video Camera (UVC)](https://www.ui.com/products/#unifivideo) 集成到 Home Assistant 中。

该平台连接到 [UniFi NVR 软件](https://www.ui.com/download/unifi-video)，并自动发现/添加连接到 NVR 的任何摄像头。

### 设置

建议您在 NVR 软件中为此 {% term integration %} 创建一个新用户，并仅授予该用户运行所需的权限。

- API 密钥位于 NVR 软件中的 `User` -> `My account` -> `API Access`。
- 摄像头密码位于 NVR 软件中的 `Settings` -> `Camera Settings` -> `Camera Password`。

### 配置

要在您的安装中使用该 {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
camera:
  - platform: uvc
    nvr: IP_ADDRESS
    key: API_KEY
```

{% configuration %}
nvr:
  description: NVR（网络视频录像机）服务器的 IP 地址或主机名。
  required: true
  type: string
port:
  description: 用于访问 NVR 的端口号。
  required: false
  type: integer
  default: 7080
key:
  description: 可从 NVR 网页界面获取的 API 密钥。
  required: true
  type: string
password:
  description: 摄像头密码。
  required: false
  type: string
  default: ubnt
ssl:
  description: 是否使用 SSL/TLS 连接到 NVR。
  required: false
  type: boolean
  default: false
{% endconfiguration %}

{% important %}
使用 API_KEY 访问由 Ubiquiti NVR 软件控制的摄像头时，关联的用户账户必须在 NVR 软件中至少拥有管理员权限，才能将新摄像头添加到 Home Assistant 中。一旦实体（entity）在 Home Assistant 中创建完成，即可降低该用户账户的权限。
{% endimportant %}
