---
description: Matrix 聊天机器人支持
ha_release: 0.69
ha_domain: matrix
related:
  - docs: /docs/configuration/
    title: 配置文件
---

本 {% term integration %} 允许您向 Matrix 房间发送消息，并对 Matrix 房间中的消息作出响应。对命令的响应是通过在某个已配置的命令被触发时触发一个事件来实现的。

目前 Home Assistant 支持以下设备类型：

- [通知](#notifications)

## 配置

要启用 Matrix {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
matrix:
  homeserver: https://matrix.org
  username: "@my_matrix_user:matrix.org"
  password: supersecurepassword
  rooms:
    - "#hasstest:matrix.org"
  commands:
    - word: my_command
      name: my_command
```

{% configuration %}
username:
  description: "Home Assistant 用于登录的 Matrix 用户名。*注意*：您必须在此处指定完整的 Matrix ID，包括 homeserver 域名，例如 '@my_matrix_bot:matrix.org'。另请注意，'@' 字符在 YAML 中有特殊含义，因此必须始终将其放在引号中。"
  required: true
  type: string
password:
  description: "您的 Matrix 账户密码。仅在尚未存储有效访问令牌时使用。请参阅[身份验证](#authentication)。"
  required: true
  type: string
homeserver:
  description: "您的 homeserver 的完整 URL。如果您使用默认的 matrix.org homeserver，则为 'https://matrix.org'。"
  required: true
  type: string
verify_ssl:
  description: 验证 homeserver 的证书。
  required: false
  type: string
  default: true
rooms:
  description: "机器人应加入并在其中监听命令（见下文）的房间列表。虽然您可以按命令为单位限制某个命令适用的房间列表（见下文），但仍必须在此处列出所有应接收命令的房间。房间可以通过其内部 ID（例如 '!cURbafjkfsMDVwdRDQ:matrix.org'）或其任何别名（例如 '#matrix:matrix.org'）来指定。"
  required: false
  type: [string]
  default: empty
commands:
  description: "机器人应监听的命令列表。当某个命令被触发（通过其 *word* 或 *expression*，见下文）时，会触发一个事件，您可以使用自动化来处理该事件。每个命令由以下可能的配置选项组成："
  required: false
  type: map
  default: empty
  keys:
    word:
      description: "指定机器人应监听的单词。如果您在此处指定 'my_command'，机器人将处理任何以 '!my_command' 开头的消息。"
      required: false
      type: string
    expression:
      description: "指定机器人应监听的正则表达式（Python regexp 语法）。机器人将处理任何匹配该正则表达式的消息。"
      required: false
      type: string
    reaction:
      description: "指定机器人应监听的 emoji 表情回应。机器人将处理任何被以此 emoji 回应的消息。"
      required: false
      type: string
    name:
      description: "命令的名称。它将是该命令触发时所触发事件的一个属性。"
      required: true
      type: string
    rooms:
      description: "机器人应监听此命令的房间列表。如果未提供，则使用主配置中的 *rooms* 列表。请注意，此列表中的每个房间也必须出现在主 *rooms* 配置中。"
      required: false
      type: [string]
      default: empty
{% endconfiguration %}

{% warning %}
为防止在响应命令时出现无限循环，您必须为 Matrix 集成使用一个单独的账户。
{% endwarning %}

### 身份验证

集成使用配置中的用户名和密码登录。登录成功后，它会将 homeserver 返回的访问令牌保存到配置目录中 {% term "`configuration.yaml`" %} 文件旁边一个名为 `.matrix.conf` 的文件中。

每次重启时，集成会首先尝试已保存的访问令牌，只有当 homeserver 拒绝该令牌时才使用密码登录。该文件仅在首次成功登录后才会创建，因此在全新安装时它尚不存在是正常现象。

由于 `.matrix.conf` 以点开头，某些备份和文件复制工具会跳过它。在备份、迁移或重建安装时请包含该文件，以便集成保持其会话。

#### 使用访问令牌设置身份验证

某些 homeserver 不允许账户使用密码登录。例如，使用 Matrix Authentication Service 并配合外部单点登录提供商、且已关闭密码登录的 homeserver。

在这种情况下，集成无法使用单点登录，但可以使用您自行创建的访问令牌：

{% important %}

**账户被未授权访问的风险**

访问令牌授予对 Matrix 账户的完全访问权限。如果令牌泄露，任何获得它的人都可以以此账户读取和发送消息，直到该令牌被撤销。

为降低此风险：

- 像保管密码一样安全地保管该令牌。
- 如果令牌曾经泄露，请在您的 homeserver 上结束该会话并创建一个新令牌。
{% endimportant %}
1. 在您的 homeserver 上，为 Home Assistant 使用的 Matrix 账户创建一个访问令牌。具体方法取决于您的 homeserver：

   - 在使用 [Matrix Authentication Service](https://element-hq.github.io/matrix-authentication-service/) 的 homeserver 上，管理员可以使用 [`mas-cli manage issue-compatibility-token`](https://element-hq.github.io/matrix-authentication-service/reference/cli/manage.html#manage-issue-compatibility-token) 命令创建一个长期有效的兼容性令牌。该命令接受 Matrix ID 的本地部分，例如 `my_matrix_bot`，而不是完整的 Matrix ID。令牌只显示一次，因此请立即复制。
   - 在没有 Matrix Authentication Service 的 Synapse homeserver 上，管理员可以使用[以用户身份登录](https://element-hq.github.io/synapse/latest/admin_api/user_admin_api.html#login-as-a-user)管理 API。默认情况下，它返回的令牌不会过期。
    
2. 在您的配置目录中创建或编辑 `.matrix.conf` 文件。每个 Matrix ID 对应一个条目：

   ```json
   {
     "@my_matrix_bot:example.com": "YOUR_ACCESS_TOKEN"
   }
   ```

   如果该文件已存在，请只更改属于您的 Matrix ID 的值，文件的其余部分保持不变。请确保 Home Assistant 能够读取该文件。

3. 保留配置中的 `password` 选项。它是必需的，但在访问令牌有效期间不会被使用。如果账户没有密码，您可以输入任意文本作为其值。

4. 重启 Home Assistant 并发送一条测试消息。需要完整重启，因为集成只在启动时读取 `.matrix.conf`。

### 事件数据

当某个命令被触发时，会触发一个 `matrix_command` 事件。该事件在 `name` 字段中包含命令的名称。

如果该命令是单词命令，`data` 字段将包含命令参数的列表，即该单词后面的所有内容，按空格分割。如果该命令是表达式命令，`data` 字段将包含匹配该消息的正则表达式的[分组字典](https://docs.python.org/3.6/library/re.html?highlight=re#re.match.groupdict)。

### 完整配置示例

此示例还使用了 [Matrix `notify` 平台](#notifications)。

```yaml
# The Matrix integration
matrix:
  homeserver: https://matrix.org
  username: "@my_matrix_user:matrix.org"
  password: supersecurepassword
  rooms:
    - "#hasstest:matrix.org"
    - "#someothertest:matrix.org"
  commands:
    - word: testword
      name: testword
      rooms:
        - "#someothertest:matrix.org"
    - expression: "My name is (?P<name>.*)"
      name: introduction
    - reaction: 👍
      name: thumbsup

notify:
  - name: matrix_notify
    platform: matrix
    default_room: "#hasstest:matrix.org"

automation:
  - alias: "Respond to !testword"
    triggers:
      - trigger: event
        event_type: matrix_command
        event_data:
          command: testword
    actions:
      - action: notify.matrix_notify
        data:
          message: "It looks like you wrote !testword"

  - alias: "Respond to an introduction"
    triggers:
      - trigger: event
        event_type: matrix_command
        event_data:
          command: introduction
    actions:
      - action: notify.matrix_notify
        data:
          message: "Hello {{trigger.event.data.args['name']}}"

  - alias: "Respond to a reaction in a thread"
    triggers:
      - trigger: event
        event_type: matrix_command
        event_data:
          command: thumbsup
    actions:
      - action: notify.matrix_notify
        data:
          message: "I saw that {{trigger.event.data.args['reaction']}} -- glad you appreciated this!"
          data:
            thread_id: "{{trigger.event.data.thread_parent}}"

  - alias: "React to a command"
    triggers:
      - trigger: event
        event_type: matrix_command
        event_data:
          command: testword
    actions:
      - action: matrix.react
        data:
          reaction: "✅"
          room: "{{trigger.event.data.room}}"
          message_id: "{{trigger.event.data.event_id}}"
```

此配置将：

- 在房间 "#someothertest:matrix.org" 中监听 "!testword"（且*仅*在该房间中）。如果遇到这样的消息，它将向 "#hasstest:matrix.org" 频道回复 "It looks like you wrote !testword"，并在原始消息上添加 ✅ 表情回应。
- 在两个房间中监听任何匹配 "My name is <任意字符串>" 的消息，并向 "#hasstest:matrix.org" 回复 "Hello <该字符串>"。
- 在两个房间中监听被 👍 回应的消息，并在会话线程中回复 "I saw that 👍 -- glad you appreciated this!"

## 通知

`matrix` 平台允许您将 Home Assistant 的通知发送到 [Matrix](https://matrix.org/) 房间。房间可以是直接聊天，也可以是群聊。

要在您的安装中启用 Matrix 通知，您首先需要配置 [Matrix 集成](#configuration)。然后，将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: matrix
    default_room: ROOM_ID_OR_ALIAS
```

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
default_room:
  description: 在未提供其他目标时，所有消息将发送到的房间。
  required: true
  type: string
{% endconfiguration %}

目标房间必须预先创建，房间 ID 可以从房间设置对话框中获取。房间默认具有形如 `"!<randomid>:homeserver.tld"` 的规范 ID，但也可以分配形如 `"#roomname:homeserver.tld"` 的别名。请确保在 YAML 中为房间 ID 或别名使用引号，以转义特殊字符（`!` 和 `#`）。根据各个房间的策略，发送通知的账户可能需要被邀请加入该房间。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

### 消息格式

Matrix 支持使用[有限的 HTML 子集](https://spec.matrix.org/v1.2/client-server-api/#mroommessage-msgtypes)发送消息。要指定消息格式，请将其添加到通知的 `data` 中。

支持的格式为：`text`（默认）和 `html`。

```yaml
# Example of notification as HTML
actions:
  - action: notify.matrix_notify
    data:
      message: >-
        <h1>Hello, world!</h1>
      data:
        format: "html"
```

### 房间提及

在消息中添加 `@room` 并不能保证房间中的每个人都会收到可听见的通知。
Matrix 具有可以识别此文本的旧版通知规则，但通知行为还取决于房间权限以及每个接收者的通知设置。

本集成不会发送 [Matrix 提及规范](https://spec.matrix.org/v1.16/client-server-api/#user-and-room-mentions)中描述的结构化 `m.mentions` 元数据。
这适用于 `matrix.send_message` 和 Matrix 通知平台。
支持的消息选项为 `format`、`images` 和 `thread_id`；在 `data` 中添加 `m.mentions` 不会将其转发给 Matrix。
使用 HTML 格式化也无法启用结构化提及。

如果消息到达时没有提醒，请检查机器人的房间通知权限，以及接收客户端的房间通知和声音设置。
Home Assistant 无法强制接收者的客户端播放声音。

### 通知中的图片

可以在通知中发送图片。为此，请在通知的 `data` 中添加一个路径列表。

```yaml
# Example of notification with images
actions:
  - action: notify.matrix_notify
    data:
      message: "Test with images"
      data:
        images:
          - /path/to/picture.jpg
```

{% important %}
如果您需要在通知中包含来自外部文件夹的文件，您必须[将该源文件夹列为允许的目录](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

```yaml
configuration.yaml
...
homeassistant:
  allowlist_external_dirs:
    - /tmp
```

{% endimportant %}

### 在会话线程中回复

`matrix_command` 事件将包含一个 `event_id` 字段，表示所接收消息的消息标识符。
它还将包含一个 `thread_parent` 字段，其中包含该会话线程父消息的消息标识符。
如果消息位于某个会话线程中，`thread_parent` 将是该线程根消息的标识符。如果消息
不在会话线程中，`thread_parent` 将与 `event_id` 相同。

要在会话线程中回复，请在发送回复消息时将根消息的正确消息标识符传入 `data.thread_id`。例如：

```yaml
action: notify.matrix_notify
data:
  message: "Reply message goes here"
  data:
    thread_id: "{{ trigger.event.data.thread_parent }}"
```

{% include integrations/actions.md %}

## 故障排除

### Home Assistant 停止发送 Matrix 消息

#### 症状："Login failed, both token and username/password are invalid"

消息不再发送到您的 Matrix 房间，并且 {% my logs title="**Settings** > **System** > **Logs**" %} 显示消息 `Login failed, both token and username/password are invalid`。

#### 描述

homeserver 拒绝了已保存的访问令牌，而使用密码登录也失败了。在发生以下任一情况时，已保存的访问令牌会失效：

- Matrix 账户的会话或设备在 homeserver 上被结束，例如在所有地方登出该账户。
- 文件 `.matrix.conf` 被删除。
- homeserver 结束了长时间不活跃的会话。

通常，集成随后会使用密码重新登录。在不允许密码登录的 homeserver 上，这是不可能的，因此集成将保持登出状态，直到您提供新的访问令牌。

#### 解决方法

- 如果您的 homeserver 允许密码登录，请检查 {% term "`configuration.yaml`" %} 文件中的 `username` 和 `password` 选项，然后重启 Home Assistant。
- 如果您的 homeserver 不允许密码登录，请创建一个新的访问令牌并将其保存到 `.matrix.conf` 中，如[不允许密码登录的 homeserver](#homeservers-that-dont-allow-password-sign-in) 中所述。
