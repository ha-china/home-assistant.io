---
description: 将 cmus 音乐播放器集成到 Home Assistant 的说明。
ha_release: 0.23
ha_domain: cmus
---

**cmus** {% term integration %} 集成允许您从 Home Assistant 控制远程或本地机器上的 [cmus](https://cmus.github.io/) 音乐播放器。

要将 cmus 添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

在本地运行时如下所示：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: cmus
```

如果 cmus 运行在远程服务器上：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: cmus
    host: IP_ADDRESS_OF_CMUS_PLAYER
    password: YOUR_PASSWORD
```

{% configuration %}
host:
  description: 运行 cmus 的机器的主机名或 IP 地址。注意，如果配置了远程 cmus，该实例必须配置为监听远程连接，这还需要设置密码。
  required: inclusive
  type: string
password:
  description: 您的 cmus 播放器的密码。
  required: inclusive
  type: string
port:
  description: cmus 套接字的端口。
  required: false
  default: 3000
  type: integer
name:
  description: 您希望在 Home Assistant 中为 cmus 播放器指定的名称。
  required: false
  default: cmus
  type: string
{% endconfiguration %}
