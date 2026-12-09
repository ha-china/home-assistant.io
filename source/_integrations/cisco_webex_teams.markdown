---
description: 将 Cisco Webex 通知添加到 Home Assistant 的说明。
ha_release: '0.40'
ha_domain: cisco_webex_teams
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Cisco Webex Teams** {% term integration %} 集成允许你将来自 Home Assistant 的丰富通知发送到 [Cisco Webex](https://www.webex.com/suite/messaging.html)（前身为 Cisco Spark 或 Cisco Webex Teams）。

要使用此通知平台，你需要一个应用（机器人）令牌。要获取令牌，请访问 [Cisco Webex for Developers](https://developer.webex.com/)。

- 详细说明可在 [Webex Teams 机器人文档](https://developer.webex.com/docs/bots)中标题为 **Creating a Webex Bot** 的章节中找到。

你还需要指定要发布消息的 `room_id`。可以通过以下三种方式之一找到 `room_id`：

1. 登录 [Cisco Webex for Developers](https://developer.webex.com/)，导航到 `Documentation`>`Webex Messaging`>`All APIs`>`Messages`，然后选择 List Messages。
2. 登录 [web.webex.com](https://web.webex.com/) 上的网页客户端，
    - 选择房间（或创建新房间），
    - 然后从 URL 中复制房间 ID。
3. 在 Webex 客户端中，按 Control+Shift+K（Windows）或 Command+Shift+K（macOS），这会自动将空间信息复制到剪贴板，你可以将其粘贴到记事本中，其中包含你的空间 ID。

{% important %}
你必须将机器人邮箱（格式为 `mybot@webex.bot`）添加为上述指定房间的参与者。
{% endimportant %}

要在你的安装中启用此平台，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: cisco_webex_teams
    token: YOUR_BOT_TOKEN
    room_id: CISCO_WEBEX_TEAMS_ROOMID
```

## 富文本格式

Webex 客户端可以通过一组白名单中的 HTML 标签渲染富文本。

例如，你可以配置自动化，以易于阅读的方式显示详细信息，如下所示：

<p class='img'>
<img src='/home-assistant/images/integrations/cisco_webex_teams/rich_formatting.png' />
在 macOS 客户端中显示的富文本。
</p>

以下是上述截图所对应的自动化：

```yaml

# Rich Text Example 1.
# Show a one line message with a red banner
- alias: "Notify On Build Failing"
  triggers:
    - trigger: webhook
      webhook_id: build_failed
  actions:
    - action: notify.cisco_webex_teams_notify
      data:
        message: "<blockquote class=danger>Build 0.89.5 compile failed."


# Rich Text Example 2.
# Show a title and multi-line message with a yellow banner, 
# with lists, a person mention and a link
- alias: "Notify On Build Unstable"
  triggers:
    - trigger: webhook
      webhook_id: build_unstable
  actions:
    - action: notify.cisco_webex_teams_notify
      data:
        title: "<strong>Build 0.89.6 is unstable.</strong>"
        message: "<blockquote class=warning>Version 0.89.6 failed verifications.
        
        <ul>
          <li> test_osx
          <li> test_win_lint

          <li>... and 4 more.
        </ul>
        <p><@personEmail:sparkbotjeeves@sparkbot.io></p>
        <p><small><i>View <a href='https://demo/testReport/'>Test Report</a></i></small><br></p>
        "

# Rich Text Example 3.
# Show a title and multi-line message with a blue banner, 
# with lists, a person mention and a link
- alias: "Notify On Build Passing"
  triggers:
    - trigger: webhook
      webhook_id: build_passed
  actions:
    - action: notify.cisco_webex_teams_notify
      data:
        title: "<strong>✅ Version 0.89.7 passed all tests and deployed to production!</strong>"
        message: "<blockquote class=info>Version 0.89.7 passed all verifications.
        
        <ul>
          <li> test_cov
          <li> test_osx
          <li> test_win
          <li> test_linux
          <li>... and 45 more.
        </ul>
        "
```

以下是允许的 HTML 标签和属性的列表：

| 标签                                       | 更多信息                                                                                                                                               |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<@personEmail:email@examplecompany.com>` | 用于通过电子邮件地址标记另一个 Webex Team 用户。                                                                                                   |
| `<a>`                                     | 定义超链接。允许属性 `href`。                                                                                                           |
| `<blockquote>`                            | 定义从另一个来源引用的部分。允许属性 `class`，其允许值为 `danger`、`warning`、`info`、`primary`、`secondary`。 |
| `<b>`                                     | 定义粗体文本。                                                                                                                                    |
| `<strong>`                                | 定义重要文本。                                                                                                                                 |
| `<i>`                                     | 定义斜体文本。                                                                                                                                    |
| `<em>`                                    | 定义强调文本。                                                                                                                                    |
| `<pre>`                                   | 定义预格式化文本。                                                                                                                              |
| `<code>`                                  | 定义一段计算机代码。                                                                                                                       |
| `<br>`                                    | 定义单个换行。                                                                                                                            |
| `<p>`                                     | 定义段落。                                                                                                                                    |
| `<ul>`                                    | 定义无序列表。                                                                                                                              |
| `<ol>`                                    | 定义有序列表。                                                                                                                              |
| `<li>`                                    | 定义列表项。                                                                                                                                    |
| `<h1>` 到 `<h3>`                          | 定义 HTML 标题。                                                                                                                                  |

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
token:
  description: 你的应用（机器人）令牌。
  required: true
  type: string
room_id:
  description: 房间 ID。
  required: true
  type: string
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
