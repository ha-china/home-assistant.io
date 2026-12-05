---
description: 将 Foursquare API 接入 Home Assistant 的说明。
ha_release: 0.26
ha_domain: foursquare
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Foursquare** {% term integration %} 集成接受来自 Foursquare [Real-Time API](https://developer.foursquare.com/overview/realtime) 的推送，并提供一个让用户在 Swarm 上签到的动作。

要启用 Foursquare，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
foursquare:
  access_token: "<foursquare access token>"
  push_secret: "<foursquare push secret>"
```

{% configuration %}
access_token:
  description: Foursquare API 的访问令牌。
  required: true
  type: string
push_secret:
  description: Foursquare 在应用仪表盘中提供给您的推送密钥。
  required: true
  type: string
{% endconfiguration %}

## 获取访问令牌

在 [My Apps Page](https://foursquare.com/developers/apps) 上注册您的应用（APP）后，您会获得一个 `CLIENT_ID`，并且需要指定一个 `REDIRECT_URL`，它可以是您喜欢的任何 URL，但由于系统会通过 HTTP GET 请求将访问令牌发送到该 URL，因此它应该是一个会忽略 `access_token` HTTP GET 变量的 URL。一个不错的选择是使用您的 Home Assistant 的 URL。
在浏览器中访问以下 URL：

```txt
https://foursquare.com/oauth2/authenticate?client_id=CLIENT_ID&response_type=token&redirect_uri=YOUR_REGISTERED_REDIRECT_URI
```

并将 `CLIENT_ID` 和 `YOUR_REGISTERED_REDIRECT_URL` 更改为您的实际值。
您将看到一个 OAuth 请求落地页，询问您是否要将 Foursquare 账户连接到您新创建的应用。选择“是”。
之后，您将被重定向到您的 `REDIRECT_URL`，其中 `access_token` 作为 HTTP GET 变量传递。复制 = 之后的所有内容，并将其作为 `access_token` 粘贴到您的 {% term "`configuration.yaml`" %} 中。

### Real-Time API

该集成在 `/api/foursquare` 接受来自 Foursquare 的推送。该路由不需要身份验证。

Foursquare 签到事件可以直接用于触发自动化动作，例如：

```yaml
automation:
  - alias: "Trigger action when you check into a venue."
    triggers:
      - trigger: event
        event_type: foursquare.push
    actions:
      - action: script.turn_on
        target:
          entity_id: script.my_action
```

### 签到

要让用户签到，请使用 `foursquare/checkin` 动作。

参数：

- **venueId**（*必填*）：用户签到的 Foursquare 场所。
- **eventId**（*可选*）：用户签到参加的活动。
- **shout**（*可选*）：关于您签到的留言。此字段的最大长度为 140 个字符。
- **mentions**（*可选*）：签到中的提及。此参数是一个以分号分隔的提及列表。单个提及的格式为 "start,end,userid"，其中 start 是 shout 中代表该提及的第一个字符的索引，end 是 shout 中该提及之后第一个字符的索引，userid 是被提及用户的 userid。如果 userid 以 "fbu-" 为前缀，则表示被提及的是 Facebook 用户 ID。shout 中的字符索引从 0 开始。
- **broadcast**（*可选*）：“将此签到广播给谁。接受以逗号分隔的值列表：private（隐身模式）或 public（与好友分享）、Facebook（分享到 Facebook）、X（分享到 X）、followers（与关注者分享，仅限名人模式用户）。如果未找到有效值，默认为 public。”
- **ll**（*可选*）：用户位置的纬度和经度。仅当签到时您有 GPS 或其他设备报告的用户位置时才指定此字段。
- **llAcc**（*可选*）：用户纬度和经度的精度，单位为米。
- **alt**（*可选*）：用户位置的海拔高度，单位为米。
- **altAcc**（*可选*）：用户位置的垂直精度，单位为米。
