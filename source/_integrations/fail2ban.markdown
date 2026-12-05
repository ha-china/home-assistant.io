---
description: 将 fail2ban 传感器集成到 Home Assistant 的说明。
ha_release: 0.57
ha_domain: fail2ban
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Fail2Ban** {% term integration %} 集成允许将在 [fail2ban](https://www.fail2ban.org/wiki/index.php/Main_Page) 中被封禁的 IP 显示在 Home Assistant 前端中。

{% important %}
此集成仅适用于 {% term "Home Assistant Container" %}。遗憾的是，它无法与 {% term "Home Assistant Operating System" %} 一起使用。
{% endimportant %}

{% important %}

您的系统必须安装并正确配置 `fail2ban`，此传感器才能工作。此外，必须将 `fail2ban` 日志文件挂载到 Home Assistant 容器中才能读取它。

{% endimportant %}

## 配置

要启用此传感器，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: fail2ban
    jails:
      - ssh
      - hass-iptables
```

{% configuration %}
jails:
  description: 要显示的已配置 jail 的列表。
  required: true
  type: list
name:
  description: 传感器的名称。
  required: false
  type: string
  default: fail2ban
file_path:
  description: fail2ban 日志的路径。
  required: false
  type: string
  default: /var/log/fail2ban.log
{% endconfiguration %}

### Docker 环境下的 Fail2Ban

{% important %}

这些步骤假设您已经在 NGINX 后面运行 Home Assistant Docker，并且可以从外部访问。同时还假设 Docker 使用 `--net='host'` 标志运行。

{% endimportant %}

对于我们这些使用 Docker 的用户来说，上面的教程可能还不够。以下步骤专门介绍了在 NGINX 后面的 Docker 中运行 Home Assistant 时，如何设置 `fail2ban` 和 Home Assistant。此设置在 unRAID 服务器上使用 linuxserver.io 的 [SWAG](https://github.com/linuxserver/docker-swag) 进行了测试。

#### 设置 HTTP 日志记录器

在您的 {% term "`configuration.yaml`" %} 文件中，向 `logger` 集成添加以下内容，以确保 Home Assistant 将失败的登录尝试打印到日志中。

```yaml
logger:
  logs:
    homeassistant.components.http.ban: warning
```

#### 编辑 `jail.local` 文件

接下来，我们需要编辑上面链接的 Let's Encrypt Docker 中附带的 `jail.local` 文件。注意，在本教程中，我们只实现 `[hass-iptables]` jail。

编辑 `/mnt/user/appdata/letsencrypt/fail2ban/jail.local` 并将以下内容追加到文件末尾：

```txt
[hass-iptables]
enabled = true
filter = hass
action = iptables-allports[name=HASS]
logpath = /hass/home-assistant.log
maxretry = 5
```

#### 为 Home Assistant jail 创建过滤器

现在我们需要为 `fail2ban` 创建一个过滤器，以便它能够正确解析日志。这是通过 `failregex` 完成的。在 `/mnt/user/appdata/letsencrypt/fail2ban` 的 `filter.d` 目录中创建一个名为 `hass.local` 的文件，并添加以下内容：

```txt
[INCLUDES]
before = common.conf

[Definition]
failregex = ^%(__prefix_line)s.*Login attempt or request with invalid authentication from <HOST>.*$

ignoreregex =

[Init]
datepattern = ^%%Y-%%m-%%d %%H:%%M:%%S
```

#### 映射日志文件目录

首先，我们需要确保 fail2ban 日志可以传递给 Home Assistant，并且 Home Assistant 日志可以传递给 fail2ban。启动 Let's Encrypt Docker 时，您需要添加以下参数（根据您的设置调整路径）：

```txt
/mnt/user/appdata/home-assistant:/hass
```

这会将 Home Assistant 配置目录映射到 Let's Encrypt Docker，使 `fail2ban` 能够解析日志中的失败登录尝试。

现在对 Home Assistant Docker 执行相同的操作，但这次我们将把 `fail2ban` 日志目录映射到 Home Assistant，以便 fail2ban 传感器可以读取该日志：

```txt
/mnt/user/appdata/letsencrypt/log/fail2ban:/fail2ban
```


#### 将客户端 IP 发送给 Home Assistant

默认情况下，Home Assistant 看到的 IP 地址将是容器的 IP（类似于 `172.17.0.16`）。这意味着对于任何失败的登录尝试，假设您已正确配置 `fail2ban`，被记录为封禁的将是 Docker 的 IP，而原始 IP 仍然可以继续尝试。我们需要 `fail2ban` 识别原始 IP 才能正确封禁它。

首先，我们必须将以下内容添加到位于 `/mnt/user/appdata/letsencrypt/nginx/site-confs/default` 的 NGINX 配置文件中。

```bash
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
```

此代码段应添加在您的 Home Assistant 配置中，因此您会得到类似以下的内容：

```bash
server {
    ...
    location / {
        proxy_pass http://192.168.0.100:8123;
        proxy_set_header Host $host;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location /api/websocket {
        proxy_pass http://192.168.0.100:8123/api/websocket;
        proxy_set_header Host $host;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
    ...
}
```

将其添加到 NGINX 配置后，允许 Home Assistant 解析 `X-Forwarded-For` 标头。转到 {% my network title="**Settings** > **System** > **Network**" %}。在 **HTTP server** 部分，打开 **Trust X-Forwarded-For**，并将 NGINX 反向代理的 IP 地址或 CIDR 网络添加到 **Trusted proxies** 中。

至此，在重启 Let's Encrypt 和 Home Assistant 容器后，Home Assistant 应该能够正确记录任何失败登录尝试的原始 IP。完成并验证后，我们可以进行最后一步。

#### 添加 fail2ban 传感器

现在我们已经为 Docker 正确完成了所有设置，可以使用以下内容将传感器添加到 {% term "`configuration.yaml`" %} 中：

```yaml
sensor:
  - platform: fail2ban
    jails:
      - hass-iptables
    file_path: /fail2ban/fail2ban.log
```

假设您已遵循所有步骤，您应该会在前端看到一个 fail2ban 传感器：`sensor.fail2ban_hassiptables`。

### 其他调试提示

如果在遵循这些步骤后，您仍无法使 `fail2ban` 传感器正常工作，可以尝试以下一些可能有帮助的步骤：

- 在 `[hass-iptables]` 条目中添加 `logencoding = utf-8`
- 确保您添加到 `filter.d/hass.local` 的 `failregex` 与 `home-assistant.log` 中的输出相匹配
- 尝试通过添加以下条目来更改 `filter.d/hass/local` 中的 datepattern（根据您的需要调整 datepattern）。[来源](https://github.com/fail2ban/fail2ban/issues/174)
    ```txt
    [Init]
    datepattern = ^%%Y-%%m-%%d %%H:%%M:%%S
    ```
