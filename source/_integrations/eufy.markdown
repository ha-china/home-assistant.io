---
description: 关于如何将 EufyHome 设备集成到 Home Assistant 的说明。
ha_release: 0.68
ha_domain: eufy
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**EufyHome** {% term integration %} 是将 EufyHome 产品线下的 [eufy](https://eufy.com/) 设备集成到 Home Assistant 的主要集成。

目前 Home Assistant 支持以下设备类型：

- 灯
- 开关

在将 EufyHome 集成添加到您的 {% term "`configuration.yaml`" %} 文件后，支持的设备将被自动发现。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
eufy:
  username: EMAIL_ADDRESS
  password: PASSWORD
```

其中用户名和密码是在 EufyHome 应用中配置的。另外，无法被发现的 EufyHome 设备也可以通过静态方式进行配置。

```yaml
eufy:
  devices:
    - address: 192.168.1.10
      access_token: 1234567890abcdef
      type: T1012
      name: Smart Light
    - address: 192.168.1.11
      access_token: abcdef1234567890
      type: T1201
      name: Smart Switch
```

`access_token` 可以通过运行以下命令获取：

```bash
$ curl -H "Content-Type: application/json" \
   -d '{"client_id":"eufyhome-app", "client_Secret":"GQCpr9dSp3uQpsOMgJ4xQ", "email":"USERNAME", "password":"PASSWORD"}' \
   https://home-api.eufylife.com/v1/user/email/login
```

将 USERNAME 和 PASSWORD 替换为 EufyHome 的用户名和密码。这将生成一个 `access_token`。然后运行：

```bash
$ curl -H token:TOKEN -H category:Home \
   https://home-api.eufylife.com/v1/device/list/devices-and-groups
```

将 TOKEN 替换为上一步命令生成的 `access_token`。这将为每台设备提供 local_code。
