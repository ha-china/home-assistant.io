---
description: 如何为 Home Assistant 配置 SpaceAPI 的说明。
ha_release: '0.70'
ha_domain: spaceapi
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Space API** {% term integration %}（集成）允许 Hackerspace 和 Makerspace 通过 [SpaceAPI](https://spaceapi.io/) 向 Web 应用或任何其他应用程序公开信息。它通过在 Home Assistant 上公开一个承载 SpaceAPI 所用 JSON 负载的 API 来实现这一点。

## 配置

要在你的安装中设置 `spaceapi` {% term integration %}（集成），请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
spaceapi:
  space: HACKERSPACE_NAME
  logo: URL_FOR_LOGO
  url: URL
  location:
    address: ADDRESS
  contact:
    email: EMAIL_ADDRESS
  issue_report_channels:
    - email
  state:
    entity_id: binary_sensor.front_door
```

{% configuration %}
space:
  description: Hackerspace 的名称。
  required: true
  type: string
logo:
  description: 可公开访问的 logo URL。
  required: true
  type: string
url:
  description: Hackerspace 网站的 URL。
  required: true
  type: string
location:
  description: Hackerspace 的位置。
  required: false
  type: map
  keys:
    address:
      description: Hackerspace 的实际地址。
      required: true
      type: string
spacefed:
  description: 一个标志，表示该 Hackerspace 是否使用 SpaceFED，这是一种联合登录方案，让来访的黑客可以使用其所属空间的凭据来使用本空间的 Wi-Fi。
  required: false
  type: map
  keys:
    spacenet:
      description: 根据你的空间是否支持 [spacenet](https://spacefed.net/index.php/Category:Howto/Spacenet) 设置为 true 或 false
      required: true
      type: boolean
      default: false
    spacesaml:
      description: 根据你的空间是否使用 [SpaceSAML](https://spacefed.net/index.php?title=Spacesaml) 设置为 true 或 false
      required: true
      type: boolean
      default: false
contact:
  description: Hackerspace 的联系信息。至少需要填写一项。
  required: true
  type: map
  keys:
    phone:
      description: Hackerspace 的电话号码。
      required: false
      type: string
    sip:
      description: Hackerspace 的 VoIP（网络电话）SIP URI。
      required: false
      type: string
    keymasters:
      description: 携带钥匙并可根据请求打开空间的人员。必须指定其中一个字段。
      required: false
      type: list
      keys:
        name:
          description: 钥匙保管人的真实姓名。
          required: false
          type: string
        irc_nick:
          description: 如果可用，可在 IRC 中直接使用此昵称联系该人员。要使用的 IRC 频道在 contact/irc 字段中定义。
          required: false
          type: string
        phone:
          description: 钥匙保管人的电话号码。
          required: false
          type: string
        email:
          description: 钥匙保管人的电子邮箱地址。
          required: false
          type: string
        twitter:
          description: 钥匙保管人的 X 用户名。
          required: false
          type: string
    irc:
      description: Hackerspace 的 IRC 频道
      required: false
      type: string
    twitter:
      description: Hackerspace 的 X 账号。
      required: false
      type: string
    facebook:
      description: Hackerspace 的 Facebook URL。
      required: false
      type: string
    identica:
      description: Hackerspace 的 Identi.ca 或 StatusNet 账号。
      required: false
      type: string
    foursquare:
      description: Hackerspace 的 Foursquare ID。
      required: false
      type: string
    email:
      description: Hackerspace 的电子邮箱地址。
      required: true
      type: string
    ml:
      description: Hackerspace 的邮件列表。
      required: false
      type: string
    jabber:
      description: Hackerspace 的公开 Jabber/XMPP 多用户聊天室。
      required: false
      type: string
    issue_mail:
      description: 用于问题报告的单独电子邮箱地址。
      required: false
      type: string
issue_report_channels:
  description: "*已移除*。SpaceAPI V15 不再支持此项。问题报告的渠道。有效值为 `email`、`issue_mail`、`twitter` 或 `ml`"
  required: false
  type: list
state:
  description: Hackerspace 的当前状态。
  required: true
  type: list
  keys:
    entity_id:
      description: "表示空间当前是开放还是关闭的二进制传感器的 `entity_id`。如果该二进制传感器不可用，则提供的状态将为 false。"
      required: true
      type: string
    icon_open:
      description: 可公开访问的、表示空间开放状态的图标 URL。
      required: false
      type: string
    icon_closed:
      description: 可公开访问的、表示空间关闭状态的图标 URL。
      required: false
      type: string
feeds:
  description: 用户可以获取你的空间更新的订阅源。
  required: false
  type: map
  keys:
    blog:
      description: 你的 Hackerspace 的博客。
      required: false
      type: map
      keys:
        type:
          description: 订阅源的类型，例如 rss、atom、ical
          required: false
          type: string
        url:
          description: 订阅源 URL
          required: true
          type: string
    wiki:
      description: 你的 Hackerspace 的 wiki。
      required: false
      type: map
      keys:
        type:
          description: 订阅源的类型，例如 rss、atom、ical
          required: false
          type: string
        url:
          description: 订阅源 URL
          required: true
          type: string
    calendar:
      description: 你的 Hackerspace 的日历。
      required: false
      type: map
      keys:
        type:
          description: 订阅源的类型，例如 rss、atom、ical
          required: false
          type: string
        url:
          description: 订阅源 URL
          required: true
          type: string
    flicker:
      description: 你的 Hackerspace 的 Flicker 流。
      required: false
      type: map
      keys:
        type:
          description: 订阅源的类型，例如 rss、atom、ical
          required: false
          type: string
        url:
          description: 订阅源 URL
          required: true
          type: string
cache:
  description: "*已移除*。SpaceAPI V15 不再支持此项。指定关于 SpaceAPI 端点缓存的选项。如果你想避免成百上千个应用程序实例抓取你的状态，请使用此项。"
  required: false
  type: map
  keys:
    schedule:
      description: 缓存更新周期。有效值为 m.02 | m.05 | m.10 | m.15 | m.30 | h.01 | h.02 | h.04 | h.08 | h.12 | d.01 |
      required: true
      type: string
projects:
  description: 你的项目站点（指向 GitHub、wiki 或项目托管位置的链接）。
  required: false
  type: list
radio_show:
  description: "*已移除*。SpaceAPI V15 不再支持此项。你的 Hackerspace 可能播出的广播节目列表。"
  required: false
  type: list
  keys:
    name:
      description: 广播节目的名称。
      required: true
      type: string
    url:
      description: 广播节目的流媒体 URL。
      required: true
      type: string
    type:
      description: 流编码器。有效值为 mp3 或 ogg
      required: true
      type: string
    start:
      description: 使用 ISO 8601 标准指定开始时间。
      required: true
      type: string
    end:
      description: 使用 ISO 8601 标准指定结束时间。
      required: true
      type: string
sensors:
  description: 要公开的传感器列表。
  required: false
  type: list
  keys:
    temperature:
      description: 温度传感器列表。
      required: true
      type: string
    humidity:
      description: 湿度传感器列表。
      required: true
      type: string
{% endconfiguration %}

尽管 SpaceAPI 支持许多其他传感器，但此 {% term integration %}（集成）仅支持温度和湿度。

## 访问 API

配置完成后，SpaceAPI 端点可通过以下地址访问：

```text
https://[DOMAIN_OR_IP_WITH_PORT]/api/spaceapi
```

将 `[DOMAIN_OR_IP_WITH_PORT]` 替换为你的 Home Assistant 实例的域名或 IP 地址及端口（例如：`http://192.168.1.100:8123/api/spaceapi` 或 `https://homeassistant.local:8123/api/spaceapi`）。

### API 版本

此 {% term integration %}（集成）实现了 SpaceAPI **版本 13**（v0.13）。

### 公开访问与 CORS

SpaceAPI 端点无需身份验证即可公开访问。这是有意为之，因为 SpaceAPI 是一种向公众共享 Hackerspace 状态信息的标准。同时也允许跨域请求（<abbr title="Cross-Origin Resource Sharing">CORS</abbr>），因此 Web 应用可以直接从浏览器查询该端点。

### 测试端点

你可以使用 curl 测试你的 SpaceAPI 端点：

```bash
curl http://YOUR_HOME_ASSISTANT_URL:8123/api/spaceapi
```

响应将是一个符合 SpaceAPI v0.13 规范的 JSON 负载，包含关于你的 Hackerspace 的信息，包括状态、位置、联系方式和传感器数据。

## 示例

在本节中，你可以找到一些关于如何使用此集成的实际示例。

### Eastermundigen

[Eastermundigen](https://www.eastermundigen.ch/)（瑞士的一个 Hackerspace）的一个可能的配置条目如下所示。

```yaml
# Example configuration.yaml entry
spaceapi:
  space: Eastermundigen
  logo: https://eastermundigen.ch/logo.png
  url: https://eastermundigen.ch
  location:
    address: "Steinbruchweg 16, 3072 Ostermundigen, Schweiz"
  contact:
    phone: "+41311111111"
    twitter: "@eastermundigen"
    email: "info@eastermundigen.ch"
  issue_report_channels:
    - email
  state:
    entity_id: "binary_sensor.front_door"
    icon_open: https://eastermundigen.ch/open.png
    icon_closed: https://eastermundigen.ch/close.png
  sensors:
    temperature:
      - "sensor.temperature_in"
      - "sensor.temperature_out"
    humidity:
      - "sensor.humidity_in"
      - "sensor.humidity_out"
```
