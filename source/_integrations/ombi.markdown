---
description: 在 Home Assistant 中设置 Ombi 集成的说明。
ha_release: '0.100'
ha_domain: ombi
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ombi** {% term integration %} 会监控来自您的 [Ombi](https://ombi.io) 实例的数据。

## 设置

此 {% term integration %} 需要使用用户 `password` 或 `api_key` 对您的 Ombi 实例进行身份验证。

要找到您的 `api_key`，请打开 Ombi 网页界面。导航到 **Settings**，然后进入 **Ombi**，您应该就能看到您的 `api_key`。

如果您想使用 `password` 身份验证，只需使用您平时登录 Ombi 所用的相同 `password` 即可。或者，您也可以在 Ombi 中创建一个专用于 Home Assistant 的单独本地账户。为此，请打开 Ombi 网页界面，导航到 **User Management**，然后点击 **Add User To Ombi**。输入您想要的用户详细信息，并在配置此集成时使用相同的详细信息。

## 配置

如果要启用此 {% term integration %}，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
ombi:
  host: OMBI_HOST
  username: OMBI_USERNAME
  password: OMBI_PASSWORD
```

{% configuration %}
host:
  description: Ombi 所运行的主机名或 IP 地址。
  required: true
  type: string
username:
  description: 您的 Ombi 用户名。
  required: true
  type: string
password:
  description: 您的 Ombi 密码。[`password`](#password) 和 [`api_key`](#api_key) 不能同时指定。
  required: exclusive
  type: string
api_key:
  description: 您的 Ombi API 密钥。[`password`](#password) 和 [`api_key`](#api_key) 不能同时指定。
  required: exclusive
  type: string
port:
  description: Ombi 所运行的端口。
  required: false
  default: 5000
  type: integer
urlbase:
  description: 您的 Ombi 实例的基础 URL 路径。
  required: false
  type: string
ssl:
  description: 连接到 Ombi 时是否使用 SSL。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

## 配置完整示例

```yaml
# Example configuration.yaml entry
ombi:
  host: OMBI_HOST
  username: OMBI_USERNAME
  api_key: OMBI_API_KEY
  port: OMBI_PORT
  urlbase: ombi/
  ssl: true
```

{% include integrations/actions.md %}
