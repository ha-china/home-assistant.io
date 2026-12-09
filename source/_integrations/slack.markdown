---
description: 关于如何向 Home Assistant 添加 Slack 通知的说明。
ha_release: pre 0.7
ha_domain: slack
---

**Slack** {% term integration %}（集成）允许你将 Home Assistant 的通知发送到 [Slack](https://slack.com/)。

![](/home-assistant/images/integrations/slack/slack-message.png)


## 设置

### Slack 应用

1. 在你的 Slack.com 账户下[创建一个新应用](https://api.slack.com/apps)。
2. 在侧边栏中 Features 标题下，点击 `OAuth & Permissions` 链接。

找到 `Features/OAuth and Permissions/Scopes/Bot Token Scopes`

3. 添加以下 OAuth 范围（scopes）：
  - `chat:write`
  - `dnd:read`
  - `channels:manage`
  - `channels:read`
  - `groups:read`
  - `groups:write`
  - `im:read`
  - `im:write`
  - `mpim:read`
  - `mpim:write`
  - 可选：添加 `chat:write.customize` 以修改你的 Slack 机器人的用户名和图标。

![](/home-assistant/images/integrations/slack/bot-token-scopes.png)

4. 向上滚动到 `OAuth Tokens & Redirect URLs`，并点击 `Install to Workspace`。

在 `Features/OAuth and Permissions/OAuth Tokens for Your Workspace` 中：

5. 复制 Bot User OAuth Token。在 Home Assistant 中设置时，将其用作“API 密钥”（API Key）

![](/home-assistant/images/integrations/slack/oauth-tokens-for-workspace.png)

6. 确保机器人用户已被添加到你希望其发布消息的频道中。这可以通过以下几种方式完成：

- 在频道中使用 `/invite @bot`
- 在消息中提及（@）该机器人用户，然后根据 Slackbot 的提示将其添加到频道。
- 频道设置 -> `Integrations` -> `Add apps`

#### 应用清单示例

你可以通过应用清单（App Manifest）轻松创建一个具有所需全部权限的机器人。

```yaml
display_information:
  name: Home Notifications
features:
  bot_user:
    display_name: Home Notifications
    always_online: false
oauth_config:
  scopes:
    bot:
      - incoming-webhook
      - chat:write
      - dnd:read
      - chat:write.customize
settings:
  org_deploy_enabled: false
  socket_mode_enabled: false
  token_rotation_enabled: false
```

### 集成设置

安装该集成时，请使用以下设置：

API 密钥：`xoxb-abc-def`
- Bot User OAuth Token（来自上面的第 5 步）

默认频道：`#channel`
- 当调用时未提供频道时，机器人将发布到的频道名称

图标/用户名：
- 可选 - 如果你希望为机器人用户设置一个在 Slack 中尚未设置的自定义名称/图标

![](/home-assistant/images/integrations/slack/slack-integration-setup.png)

## 使用

### 发送消息

发送消息最简单的方法之一是创建一个脚本。你可以在 GUI 中粘贴 YAML 并进行修改。

你可以将此脚本作为动作（action）调用。

1. 前往 Home Assistant 设置 > 自动化与场景 > 脚本 > 添加脚本
2. 点击右上角的三个点，选择“以 YAML 编辑”。粘贴以下内容。
3. 将 `YOUR_SLACK_TEAM` 更改为你的团队名称 `(*.slack.com)`

```yaml
alias: "Notify: Slack Notification Template"
sequence:
  - action: notify.YOUR_SLACK_TEAM
    data:
      message: "Fallback Text"
      target: "#test-channel" # Single channel target
      title: "Reminder"
      data:
        blocks:
          - type: section
            text:
              type: mrkdwn
              text: >-
                This is a mrkdwn section block *this is bold*, and ~this is
                crossed out~, and <https://google.com|this is a link>
```

使用有效的 Slack blocks 更新 blocks 数组。创建它的最简单方法是使用 [Slack Block Kit Builder](https://app.slack.com/block-kit-builder)。每条消息最多可包含 50 个 blocks。

创建此脚本的副本以用于不同的消息和不同的频道（例如：门在 #security 中被打开，灯在 #lights 中未关闭等）。

你还可以一次向多个目标（频道和/或用户）发送消息：

```yaml
alias: "Notify: Multiple Targets Message"
sequence:
  - action: notify.YOUR_SLACK_TEAM
    data:
      message: "Alert: Motion detected!"
      target: 
        - "#security"    # Channel by name
        - "C01234ABCD"   # Channel by ID
        - "U5678EFGH"    # Direct message to user by ID
      title: "Security Alert"
      data:
        blocks:
          - type: section
            text:
              type: mrkdwn
              text: "Motion detected in the backyard camera"
```

### 目标类型

`target` 字段接受单个值或值列表。每个目标可以是：

- 带有 `#` 前缀的频道名称（例如，`#general`）
- 不带 `#` 前缀的频道名称（例如，`general`）
- 频道 ID（例如，`C01234ABCD`）
- 用于私信的用户 ID（例如，`U5678EFGH`）

发送文件时，请确保按照“设置”部分所述配置了正确的权限。

### 图标

Slack 使用[此处](https://slack.com/intl/en-gb/help/articles/202931348-Use-emoji-and-reactions#add-emoji-to-your-messages)所示的标准表情符号集。或者，也可以使用公开可访问的 URL。

{% include integrations/config_flow.md %}

将创建一个传感器实体：

- **勿扰计时器**（Do Not Disturb Timer）：勿扰（Do Not Disturb）状态的剩余时间。

### Slack 动作数据

以下属性可以放置在动作的 `data` 键中以实现扩展功能：

| 属性              | 可选 | 描述                                                                                                                                                                                                                                                                                                                                     |
| ----------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `username`        | 是       | Slack 机器人的用户名。                                                                                                                                                                                                                                                                                                                  |
| `icon`            | 是       | Slack 机器人的图标。                                                                                                                                                                                                                                                                                                                      |
| `file`            | 是       | 随消息一起包含的文件；见下文。                                                                                                                                                                                                                                                                                                  |
| `blocks`          | 是       | [Slack blocks](https://api.slack.com/messaging/composing/layouts) 数组。*注意*：如果使用 `blocks`，它们将在 Slack 应用中**替代** `message` 显示。message 字段将用作通知文本，以及 Slack 无法显示 blocks 的其他任何地方。无论是否使用此字段，`message` 都是必需的。 |
| `blocks_template` | 是       | 与 `blocks` 相同，但支持[模板](/home-assistant/docs/templating/)。                                                                                                                                                                                                                             |
| `thread_ts`       | 是       | 将消息作为对指定父消息的回复发送。                                                                                                                                                                                                                                                                                     |

请注意，使用 `file` 将忽略 `blocks` 和 `blocks_template` 的所有使用（因为 Slack 不支持在随上传文件一起发送的消息中使用这些框架）。

要在 Slack 消息中包含本地文件，请在 `file` 键下使用以下属性：

| 属性      | 可选 | 描述                                                                                         |
| --------- | -------- | --------------------------------------------------------------------------------------------------- |
| `path`    | 否       | 已被[列入白名单](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)的本地文件路径。 |

要在 Slack 消息中包含远程文件，请在 `file` 键下使用以下属性：

| 属性       | 可选 | 描述                                                                              |
| ---------- | -------- | ---------------------------------------------------------------------------------------- |
| `url`      | 否       | 已被[列入白名单](/home-assistant/integrations/homeassistant/#allowlist_external_urls)的 URL。 |
| `username` | 是       | 如果 URL 受 HTTP Basic Auth 保护，则为可选的用户名。                         |
| `password` | 是       | 如果 URL 受 HTTP Basic Auth 保护，则为可选的密码。                         |

### 获取成员 ID

下面的一些示例使用了成员 ID。这是 Slack 分配给所有用户（成员和访客）的唯一字符串，而不是用户自己设置的用户名。要获取成员 ID：

1. 选择一个 Slack 用户（名称和个人资料图片均可）以打开其个人资料侧边栏。
2. 通过选择三个点打开上下文菜单。
3. 选择 **Copy member ID**（复制成员 ID）。

![](/home-assistant/images/integrations/slack/slack-member-id.png)

### 示例

从本地路径发送文件：

```yaml
message: Message that will be added as a comment to the file.
title: Title of the file.
data:
  file:
    path: /path/to/file.ext
```

从远程路径发送文件：

```yaml
message: Message that will be added as a comment to the file.
title: Title of the file.
data:
  file:
    url: "http://site.com/image.jpg"
```

从受 HTTP Basic Auth 保护的远程路径发送文件：

```yaml
message: Message that will be added as a comment to the file.
title: Title of the file.
data:
  file:
    url: "http://site.com/image.jpg"
    username: user
    password: pass
```

使用 block 框架：

```yaml
message: Fallback message for notifications or in case the blocks don't display anything.
title: Title of the file.
data:
  blocks:
    - type: section
      text:
        type: mrkdwn
        text: 'Danny Torrence left the following review for your property:'
    - type: section
      block_id: section567
      text:
        type: mrkdwn
        text: "<https://example.com|Overlook Hotel> \n :star: \n Doors had too many
          axe holes, guest in room 237 was far too rowdy, whole place felt stuck in
          the 1920s."
      accessory:
        type: image
        image_url: https://is5-ssl.mzstatic.com/image/thumb/Purple3/v4/d3/72/5c/d3725c8f-c642-5d69-1904-aa36e4297885/source/256x256bb.jpg
        alt_text: Haunted hotel image
    - type: section
      block_id: section789
      fields:
      - type: mrkdwn
        text: |-
          *Average Rating*
          1.0
```


通过将目标设置为用户的成员 ID，直接向该用户发送消息。


```yaml
message: "Hello there!"
target: "U12345"
title: "Hi"
data:
  blocks: []
```

向频道发送一条提及（@username，会以黄色高亮显示用户名）某用户的消息。

```yaml
message: "<@MEMBER_ID> your appointment starts soon"
target: "#general"
title: "Reminder"
data:
  blocks: []
```

作为对现有消息的回复发送消息。`thread_ts` 可以通过使用 [Bolt](https://slack.dev/bolt-python/tutorial/getting-started)、任何其他 Slack 库或直接使用 Slack API 的脚本来获取。

```yaml
message: "Here's some supplementary information that doesn't need to be present in the channel directly."
target: "#general"
data:
  thread_ts: "1684736481.064129"
```
