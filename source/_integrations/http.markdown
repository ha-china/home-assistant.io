---
description: 配置为 Home Assistant 前端和 API 提供服务的 HTTP 服务器。
ha_release: pre 0.7
ha_domain: http
related:
  - docs: /docs/configuration/remote/
    title: 配置远程访问
---

**HTTP** {% term integration %} 集成为 Home Assistant 前端和 API 提供服务。您可以在 UI 中通过 {% my network title="**设置** > **系统** > **网络**" %} 管理 HTTP 服务器设置。

该集成支持以下实体（entity）类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)

## HTTP 服务器设置

要更改 Home Assistant 提供网页界面的方式，请前往 {% my network title="**设置** > **系统** > **网络**" %}，然后找到 **HTTP 服务器** 部分。

### UI 中的选项

{% options_ui %}
Server port:
  description: |
    Home Assistant 监听的端口。从 Home Assistant 2026.8 开始，Home Assistant Operating System 的默认端口为 `80`。对于 Home Assistant Container，默认端口仍为 `8123`。本页示例使用 `8123`；如果您的安装使用了其他端口，请将其替换为您配置的服务器端口。

    如果您的安装方式允许为 Home Assistant 设置环境变量，`SETUP_PORT` 会在启动时覆盖这些默认值。

    _注意_：如果您使用
    [Home Assistant Companion 应用](https://companion.home-assistant.io/)，请在更改此端口后更新应用中的 Home Assistant URL。
  required: true
Listen addresses:
  description: Home Assistant 绑定的 IP 地址。留空则监听所有网络接口。
  required: false
SSL certificate path:
  description: TLS 证书的绝对路径，例如 `/ssl/fullchain.pem`。
  required: false
SSL key path:
  description: TLS 私钥的绝对路径，例如 `/ssl/privkey.pem`。
  required: false
SSL peer certificate path:
  description: 用于签署客户端证书的证书颁发机构文件的绝对路径。如果设置了此项，本地安全连接将需要由其签署的客户端证书。
  required: false
Require client certificates for remote access:
  description: 默认情况下，SSL 对等证书仅适用于到 Home Assistant 的本地连接。启用此项后，通过 [Home Assistant Link](/home-assistant/integrations/cloud/) 进行的远程访问也需要客户端证书。需要设置 **SSL peer certificate path**。
  required: false
SSL profile:
  description: |
    [Mozilla 服务器端 TLS 配置文件](https://docs.tlsref.org/server-side-tls.html)，决定客户端可以使用哪些 TLS 版本和密码套件进行连接。每个配置文件以其遵循的指南版本命名。

    该配置文件仅影响通过 HTTPS 连接到 Home Assistant 的设备和应用，例如浏览器、Home Assistant 应用、壁挂平板、调用 webhook 的设备，以及播放来自 Home Assistant 的文字转语音或媒体的音箱。Home Assistant 对您的设备和服务发起的连接不受影响。

    - **Intermediate v6** 是推荐的选项，也是新安装的默认值。它接受使用当前密码套件的 TLS 1.2 和 TLS 1.3，因此几乎适用于所有设备和应用。
    - **Modern v6** 仅接受 TLS 1.3。只有在您确定所有连接到 Home Assistant 的设备都支持 TLS 1.3 时才选择此项。当前的浏览器都支持，但一些智能家居设备、较旧的音箱，以及 Android 10 之前的手机或平板不支持。
    - **Modern v4** 和 **Intermediate v4** 遵循过时的指南，保留给在配置文件分版本之前就使用它们的安装。

    使用当前配置文件可以连接的最旧客户端：

    | Profile | Chrome | Firefox | Safari | iOS | Android | Edge |
    | --- | --- | --- | --- | --- | --- | --- |
    | Intermediate v6 | 49 | 31 | 9 | 9 | 4.4 | 15 |
    | Modern v6 | 70 | 63 | 12.1 | 12.2 | 10 | 75 |

    **Modern v4** 和 **Intermediate v4** 接受与 **Intermediate v6** 相同的客户端，外加依赖它们仍允许的较旧密码套件的客户端。Modern v4 增加了 CBC 套件，使用 RSA 证书的 Windows 7 和 8.1 客户端需要这些套件。Intermediate v4 还允许 RSA 密钥交换和 DHE。
  required: false
Trust X-Forwarded-For:
  description: 当 Home Assistant 位于反向代理之后时，信任 `X-Forwarded-For` 请求头。
  required: false
Trusted proxies:
  description: 允许设置 `X-Forwarded-For` 的反向代理 IP 地址或 CIDR 网络。
  required: false
Enable IP banning:
  description: 在多次登录失败后自动封禁 IP 地址。
  required: false
Unlimited login attempts:
  description: 无论登录失败多少次，都不封禁 IP 地址。
  required: false
Login attempts before ban:
  description: IP 地址被封禁前的登录失败次数，范围为 1 到 1000。仅在 **Unlimited login attempts** 关闭时显示。
  required: true
CORS allowed origins:
  description: 允许发起跨域请求的来源。需包含协议，例如 `https://example.com`。
  required: false
Send X-Frame-Options:
  description: 发送 `X-Frame-Options` 请求头以帮助防止点击劫持。
  required: false
{% endoptions_ui %}

保存 HTTP 服务器设置会重启 Home Assistant。Home Assistant 重启后，会要求管理员确认新设置。如果 5 分钟内未确认，Home Assistant 会自动恢复到之前的设置。

## 从 YAML 迁移

在 Home Assistant 2026.8 之前，HTTP 集成是在 {% term "`configuration.yaml`" %} 中配置的。升级后 Home Assistant 首次启动时，您现有的 `http:` 配置块会被导入到 UI 中，并在 {% my repairs title="**设置** > **系统** > **修复**" %} 下产生一个修复问题，提醒您将其移除。

要完成迁移：

1. 前往 {% my network title="**设置** > **系统** > **网络**" %}。
2. 在 **HTTP 服务器** 部分，检查导入的值是否正确。如果 Home Assistant 要求您确认设置，请确认。
3. 从 {% term "`configuration.yaml`" %} 中移除 `http:` 配置块。
4. 重启 Home Assistant。

`http:` 配置块移除后，修复问题即会清除。有关迁移期间或之后可能出现的修复问题，请参阅[故障排除](#troubleshooting)。

## 反向代理

<a id="use_x_forwarded_for"></a>

使用反向代理时，请开启 **Trust X-Forwarded-For** 并将代理添加到 **Trusted proxies**。如果未设置这些选项，来自反向代理的请求将被阻止。

{% important %}
提供网络掩码时，必须使用网络地址（例如 `192.168.1.0/24`），而不是主机地址（例如 `192.168.1.50/24`）。
{% endimportant %}

{% note %}

**Trust X-Forwarded-For** 和 **Trusted proxies** 设置仅在 Home Assistant 位于传统反向代理（如 NGINX、Caddy、Traefik 或 HAProxy）之后时才适用。如果您使用 [Home Assistant Link](/home-assistant/integrations/cloud/) 进行远程访问，请求是通过安全隧道而非反向代理到达的。这些设置对云连接没有影响，您无需为远程访问配置它们。

{% endnote %}

### 反向代理或 CDN 后面的缓存

如果您的反向代理或内容分发网络（CDN）会缓存响应，请进行设置，确保浏览器在更新后始终获取最新的 Home Assistant 前端：

- 不要缓存 `404`（未找到）响应。
- 不要缓存 HTML 页面，例如主应用页面（`index.html`），或 service worker 文件（`/sw-modern.js` 和 `/sw-legacy.js`）。缓存的 service worker 会在更新后继续提供旧的前端。
- 不要缓存来自 `/api/` 或 `/auth/` 的响应。这些包含实时数据和登录页面，缓存它们可能导致显示过时的状态或无法登录。
- 可以缓存 `/frontend_latest/`、`/frontend_es5/` 和 `/static/` 下的文件。Home Assistant 已经告知浏览器将这些缓存最多一个月。

大多数反向代理和 CDN（如 NGINX 和 Cloudflare）默认不缓存 HTML。只有当您添加了自己的缓存规则时才需要检查这一点。

## API

在 `http` 集成之上，可以使用 [REST API](https://contributors.home-assistant.io/core/internals/rest-api/)、[Python API](https://contributors.home-assistant.io/core/integrations/api-library/) 和 [WebSocket API](https://contributors.home-assistant.io/core/internals/websocket-api/)。

`http` 平台并不是 Home Assistant 相关术语意义上的真正平台。Home Assistant 的 [REST API](/home-assistant/developers/rest_api/) 通过 HTTP 发送和接收消息。

## HTTP 传感器

要使用 HTTP [传感器](#sensor)或[二进制传感器](#binary-sensor)，您无需在 Home Assistant 中进行任何配置。所有配置都在设备本身上完成。这意味着您必须能够编辑目标 URL 或端点以及有效载荷。实体在第一条消息到达后创建。

如果您想使用 HTTP 传感器，请在 {% my profile_security title="**用户个人资料** > **安全**" %} 页面上创建一个[长期访问令牌（Long-Lived Access Token）](https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens)。

所有[请求](https://contributors.home-assistant.io/core/internals/rest-api/#post-apistatesentity_id)都需要发送到设备的端点，并使用 **POST**。

## IP 过滤与封禁

如果您想应用额外的 IP 过滤并自动封禁暴力破解尝试，请开启 **Enable IP banning**，并将 **Login attempts before ban** 设置为触发封禁前的最大尝试次数。首次封禁后，会在根配置文件夹中创建一个 `ip_bans.yaml` 文件。其中包含被封禁的 IP 地址以及添加时的 UTC 时间：

{% note %}

如果您使用 [Home Assistant Link](/home-assistant/integrations/cloud/) 进行远程访问，Home Assistant 看到的是远程客户端的源 IP 地址。封禁仅适用于该 IP 地址，其他云连接不受影响。

{% endnote %}

```yaml
203.0.113.42:
  banned_at: "2016-11-16T19:20:03"
```

添加封禁后，Home Assistant 前端会出现一条持久通知。

IP 封禁不会自动过期。要清除 IP 封禁，您可以：

- 从 `ip_bans.yaml` 中移除特定的 IP 条目。
- 删除整个 `ip_bans.yaml` 文件。下次发生封禁时会自动重新创建。

进行更改后，重启 Home Assistant 以使其生效。

## 托管文件

如果您想使用 Home Assistant 托管或提供静态文件，请在配置路径（`/config`）下创建一个名为 `www` 的目录。`www/` 中的静态文件可以通过以下 URL 访问：`http://your.domain:8123/local/`，例如 `audio.mp3` 可以通过 `http://your.domain:8123/local/audio.mp3` 访问。

{% important %}
如果您是首次创建 `www/` 文件夹，则需要重启 Home Assistant。
{% endimportant %}

{% caution %}
从 `www` 文件夹（`/local/` URL）提供的文件不受 Home Assistant 身份验证保护。如果 URL 已知，存储在此文件夹中的文件可以被任何人无需身份验证地访问。
{% endcaution %}

## 二进制传感器

HTTP 二进制传感器是在对其 URL 发出第一个请求时动态创建的。您无需先在配置中定义它。

传感器将在 Home Assistant 运行期间一直存在。Home Assistant 重启后，传感器将消失，直到再次被触发。

二进制传感器的 URL 如下例所示：

```bash
http://IP_ADDRESS:8123/api/states/binary_sensor.DEVICE_NAME
```

{% important %}
您应选择一个唯一的设备名称（DEVICE_NAME），以避免与其他设备冲突。
{% endimportant %}

JSON 有效载荷必须包含新的状态，并且可以包含友好名称。友好名称在前端中用于命名传感器。

```json
{"state": "on", "attributes": {"friendly_name": "Radio"}}
```

为了快速测试，`curl` 可以用来“模拟”一个设备。

```bash
$ curl -X POST -H "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"state": "off", "attributes": {"friendly_name": "Radio"}}' \
    http://localhost:8123/api/states/binary_sensor.radio
```

要检查传感器是否正常工作，请再次使用 `curl` 获取[当前状态](https://contributors.home-assistant.io/core/internals/rest-api/)。

```bash
$ curl -X GET -H "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN" \
       -H "Content-Type: application/json" \
       http://localhost:8123/api/states/binary_sensor.radio
{
    "attributes": {
        "friendly_name": "Radio"
    },
    "entity_id": "binary_sensor.radio",
    "last_changed": "16:45:51 05-02-2016",
    "last_updated": "16:45:51 05-02-2016",
    "state": "off"
}
```

要删除传感器，请使用 curl 发送 DELETE 请求

```bash
$ curl -X DELETE -H "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN" \
       http://localhost:8123/api/states/binary_sensor.radio
```

### 示例

在本节中，除了前面展示的 `curl` 之外，您还可以找到一些如何使用此传感器的实际示例。

#### 使用 Python request 模块

正如 [API](/home-assistant/developers/rest_api/) 页面已经展示的，使用 Python 和 [Requests](https://requests.kennethreitz.org/en/latest/) 模块与 Home Assistant 交互非常简单。

```python
response = requests.post(
    "http://localhost:8123/api/states/binary_sensor.radio",
    headers={
        "Authorization": "Bearer LONG_LIVED_ACCESS_TOKEN",
        "content-type": "application/json",
    },
    data=json.dumps({"state": "on", "attributes": {"friendly_name": "Radio"}}),
)
print(response.text)
```

#### 使用 `httpie`

[`httpie`](https://github.com/httpie/httpie) 是一个用户友好的命令行 HTTP 客户端。

```bash
$ http -v POST http://localhost:8123/api/states/binary_sensor.radio \
      'Authorization:Bearer LONG_LIVED_ACCESS_TOKEN' content-type:application/json state=off \
      attributes:='{"friendly_name": "Radio"}'
```

## 传感器

HTTP 传感器是在对其 URL 发出第一个请求时动态创建的。您无需先在配置中定义它。

传感器将在 Home Assistant 运行期间一直存在。Home Assistant 重启后，传感器将消失，直到再次被触发。

传感器的 URL 如下例所示：

```bash
http://IP_ADDRESS:8123/api/states/sensor.DEVICE_NAME
```

{% important %}
您应选择一个唯一的设备名称（DEVICE_NAME），以避免与其他设备冲突。
{% endimportant %}

JSON 有效载荷必须包含新的状态，并应包含计量单位和友好名称。友好名称在前端中用于命名传感器。

```json
{"state": "20", "attributes": {"unit_of_measurement": "°C", "friendly_name": "Bathroom Temperature"}}
```

为了快速测试，`curl` 可以用来“模拟”一个设备。

```bash
$ curl -X POST -H "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN" \
       -H "Content-Type: application/json" \
       -d '{"state": "20", "attributes": {"unit_of_measurement": "°C", "friendly_name": "Bathroom Temp"}}' \
       http://localhost:8123/api/states/sensor.bathroom_temperature
```

然后您可以再次使用 `curl` 获取[当前传感器状态](https://contributors.home-assistant.io/core/internals/rest-api/)，以验证传感器是否正常工作。

```bash
$ curl -X GET -H "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN" \
       -H "Content-Type: application/json" \
       http://localhost:8123/api/states/sensor.bathroom_temperature
{
    "attributes": {
        "friendly_name": "Bathroom Temp",
        "unit_of_measurement": "\u00b0C"
    },
    "entity_id": "sensor.bathroom_temperature",
    "last_changed": "09:46:17 06-02-2016",
    "last_updated": "09:48:46 06-02-2016",
    "state": "20"
}
```

更多示例请访问 [HTTP 二进制传感器](#examples)页面。

## 故障排除

### HTTP 服务器无法启动

如果某项已保存的设置导致 HTTP 服务器无法启动，例如 SSL 证书文件缺失或配置的端口已被占用，Home Assistant 会回退到上一个已知正常的配置，以便您重新获得访问权限。如果没有可用的正常配置，Home Assistant 将以您安装方式的默认 HTTP 设置启动，不使用 SSL。

要解决此问题，请查看日志以了解底层错误。然后，打开 {% my network title="**设置** > **系统** > **网络**" %} 下的 **HTTP 服务器** 部分，更正数值并保存。

### 关于 YAML 配置的修复问题

迁移到 UI 配置后，如果 {% term "`configuration.yaml`" %} 中仍保留 `http:` 配置块，Home Assistant 会产生一个修复问题：

- **The HTTP YAML configuration is deprecated** 在您的配置被导入后立即出现。
- **HTTP YAML configuration is ignored after migration** 在后续启动时，如果 `http:` 配置块仍然存在则会出现。
- **Failed to import HTTP YAML configuration** 在某个值无法导入时出现。Home Assistant 将以默认 HTTP 设置启动；请查看日志了解原因。

要清除前两个问题，请从 {% term "`configuration.yaml`" %} 中移除 `http:` 配置块并重启 Home Assistant。对于导入失败的情况，请在 {% my network title="**设置** > **系统** > **网络**" %} 下更正数值并保存。
