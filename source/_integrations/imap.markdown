---
description: 将 IMAP 未读邮件集成到 Home Assistant 的说明。
ha_release: 0.25
ha_domain: imap
---

**IMAP** {% term integration %} 集成会监视你的 [IMAP 服务器](https://en.wikipedia.org/wiki/Internet_Message_Access_Protocol)。它可以报告未读邮件的数量，并发送可用于触发自动化的自定义事件。还可以使用其他搜索条件，如下例所示。

{% include integrations/config_flow.md %}

### 支持 App Passwords 的 IMAP 服务

### Microsoft 365 和 Live IMAP 服务

Microsoft 已移除在不使用现代验证的情况下访问 IMAP 时对直接使用（应用）密码的支持。你可以创建应用密码（App password），但只允许通过经 Microsoft 授权的启用 OAUTH2 的邮件客户端，或通过 Microsoft Entra ID（学校或企业）中的应用注册来访问。

IMAP 集成不支持 OAUTH2 身份验证流程。这意味着很遗憾，无法将 Home Assistant IMAP 与 Microsoft 365 的学校和企业 IMAP 服务以及（免费的）个人 Microsoft Live IMAP 服务一起使用。

### Google Gmail IMAP 服务

如果你要使用 Gmail，必须在你的 Gmail 账户上启用两步验证。启用后，你需要创建一个[应用密码（App Password）](https://support.google.com/mail/answer/185833)。

1. 前往你的 [Google 账户](https://myaccount.google.com/)
2. 选择**安全性**
3. 在“登录 Google 的方式”下选择**两步验证**。
4. 登录你的账户。
5. 在两步验证页面底部，点击**应用密码**。
6. 为你的应用取一个对你有意义的名称（例如 Home Assistant IMAP）。
7. 点击**创建**，然后记下你的 16 位应用密码并妥善保存（保存时请去除空格）。
8. 点击**完成**。
9. 使用上方的 My 按钮将 IMAP 集成添加到你的 Home Assistant 实例。根据需要输入以下信息：

    - 用户名：你的 Gmail 电子邮件登录名
    - 密码：你的 16 位应用密码（不含空格）
    - 服务器：`imap.gmail.com`
    - 端口：`993`

10. 点击**提交**。
11. 如果需要，将你的集成分配到一个“区域（Area）”，然后点击**完成**。

恭喜，你现在拥有一个统计 Gmail 账户中未读邮件数量的传感器。从这里开始，你可以基于检测到新邮件时通过事件总线传来的数据创建更多传感器。

### 配置 IMAP 搜索

默认情况下，此集成会统计未读邮件。通过配置搜索字符串，你可以统计其他结果，例如：

- `ALL` 统计文件夹中的所有邮件
- `FROM`、`TO`、`SUBJECT` 查找文件夹中的邮件（参见 [IMAP RFC 了解所有标准选项](https://tools.ietf.org/html/rfc3501#section-6.4.4)）
- [Gmail 的 IMAP 扩展](https://developers.google.com/gmail/imap/imap-extensions)允许原始 Gmail 搜索，例如 `X-GM-RAW "in: inbox older_than:7d"` 可显示收件箱中超过一周的邮件。请注意，原始 Gmail 搜索会忽略你的文件夹配置，并搜索你账户中的所有邮件！


### 选择 IMAP 服务器支持的字符集

某些 IMAP 服务（如 Yahoo）要求配置 `US-ASCII` 字符集。

### 选择要包含在 IMAP 事件中的邮件数据

默认情况下，IMAP 事件不会包含 `text` 或 `headers` 邮件数据。如果你希望包含它们（`text`、`headers` 或两者），你必须在选项流程中手动选择它们。
处理 `text` 数据的另一种方法是使用 `imap.fetch` 动作。在这种情况下，`text` 不会受大小限制。

### 选择备用 SSL 加密套件列表或禁用 SSL 验证

如果默认的 IMAP 服务器设置不起作用，你可以尝试设置备用 SSL 加密套件列表。
SSL 加密套件列表选项允许你选择此端点接受的 SSL 加密套件列表：`default`（_系统默认_）、`modern` 或 `intermediate`（_灵感来自 [Mozilla Security/Server Side TLS](https://wiki.mozilla.org/Security/Server_Side_TLS)_）。

如果你使用自签名证书，可以关闭 SSL 验证。

### 启用 IMAP-Push

如果你的 IMAP 服务器支持，IMAP-Push 默认处于启用状态。如果你使用的 IMAP 服务不可靠、会周期性断开连接并导致问题，你可以考虑关闭 IMAP-Push。这将回退为轮询 IMAP 服务器。

### 故障排除

电子邮件提供商可能会限制报告的邮件数量。即使你设置了 `IMAP search` 来减少结果数量，该数量也可能低于限制（Yahoo 至少为 10,000）。如果你没有收到预期的事件，且不希望清理收件箱或已配置的文件夹，可以为特定发件人设置一个邮件过滤器，将邮件移入新文件夹。然后创建一个新的配置条目，或修改现有条目以使用所需的文件夹。

### 使用事件

当新邮件到达或在定义的搜索命令范围内有邮件被移除时，`imap` 集成将发送一个可用于触发自动化的自定义[事件](/home-assistant/docs/automation/trigger/#event-trigger)。
也可以基于[事件数据](/home-assistant/docs/automation/trigger-data/#event-triggers)创建模板 [`binary_sensor` 或 `sensor`](/home-assistant/integrations/template/#trigger-based-template-binary-sensors-buttons-numbers-selects-and-sensors)。

下表显示了 `trigger.event.data` 附带的属性。该数据是一个字典，包含如下所示的键。

表中显示的属性也可作为自定义事件数据模板的变量使用。[示例](/home-assistant/integrations/imap/#example---custom-event-data-template)展示了如何将其用作事件过滤器。

{% note %}
`text` 属性在模板中作为变量使用时不受大小限制。
{% endnote %}

{% configuration_basic %}
server:
  description: IMAP 服务器名称
username:
  description: IMAP 用户名
search:
  description: IMAP 搜索配置
folder:
  description: IMAP 文件夹配置
text:
  description: 邮件的正文 `text`。默认情况下，只有正文的前 2048 字节可用；其余部分将被截断。你可以增加正文的最大文本大小，但不建议这样做，并且永远无法保证完整的邮件文本可用。更好的做法是使用自定义事件数据模板，它可以解析整个邮件，不受大小限制。渲染结果将作为属性 `custom` 添加到事件数据中，供自动化使用。如果在选项流程中明确选择，则会包含 `text`。
sender:
  description: 邮件的 `sender`（发件人）
subject:
  description: 邮件的 `subject`（主题）
date:
  description: 发送 `date` 的 `datetime` 对象
headers:
  description: 以字典形式表示的邮件 `headers`（标头）。由于标头可能出现多次，其值是可迭代的。如果在选项流程中明确选择，则会包含 `headers`。
custom:
  description: 保存自定义事件数据[模板](/home-assistant/docs/templating)的结果。所有属性都可作为模板中的变量使用。
initial:
  description: 如果这是收到的最后一封邮件的初始事件，则返回 `True`。当搜索范围内的邮件被移除且收到的最后一封邮件未发生变化时，会生成一个 `imap_content` 事件，并将 `initial` 属性设置为 `False`。请注意，如果触发邮件未设置 `Message-ID` 标头，则 `initial` 属性将始终设置为 `True`。
parts:
  description: 返回一个字典，包含多部分邮件中的可用部分。字典的键可通过 `part` 选项传递给 `fetch` 动作，以便你接收邮件特定部分的内容。
uid:
  description: 邮件的最新 `uid`。
{% endconfiguration_basic %}

自定义事件的 `event_type` 应设置为 `imap_content`。下面的配置展示了如何在模板 `sensor` 中使用事件数据。

如果事件中使用的默认最大邮件大小（2048 字节）对你的需求来说太小，你可以增加此最大大小。

{% warning %}
增加默认最大邮件大小（2048 字节）可能会对性能产生负面影响，因为事件数据也会被 `recorder` 记录。如果事件数据总大小超过最大事件大小（32168 字节），该事件将被跳过。
{% endwarning %}

```yaml
template:
  - trigger:
      - trigger: event
        event_type: "imap_content"
        id: "custom_event"
    sensor:
      - name: imap_content
        state: "{{ trigger.event.data['subject'] }}"
        attributes:
          Entry: "{{ trigger.event.data['entry_id'] }}"
          UID: "{{ trigger.event.data['uid'] }}"
          Message: "{{ trigger.event.data['text'] }}"
          Server: "{{ trigger.event.data['server'] }}"
          Username: "{{ trigger.event.data['username'] }}"
          Search: "{{ trigger.event.data['search'] }}"
          Folder: "{{ trigger.event.data['folder'] }}"
          Sender: "{{ trigger.event.data['sender'] }}"
          Date: "{{ trigger.event.data['date'] }}"
          Subject: "{{ trigger.event.data['subject'] }}"
          Initial: "{{ trigger.event.data['initial'] }}"
          To: "{{ trigger.event.data['headers'].get('Delivered-To', ['n/a'])[0] }}"
          Return-Path: "{{ trigger.event.data['headers'].get('Return-Path',['n/a'])[0] }}"
          Received-first: "{{ trigger.event.data['headers'].get('Received',['n/a'])[0] }}"
          Received-last: "{{ trigger.event.data['headers'].get('Received',['n/a'])[-1] }}"
```

{% include integrations/actions.md %}

## 示例 - 后处理

下面的示例按 `entry_id` 过滤事件触发器，获取邮件并将其存储在 `message_text` 中。然后将事件中的邮件标记为已读，最后添加一条包含邮件主题的通知。`seen` 动作的 `entry_id` 可以是模板或字面字符串。在 UI 模式下，你也可以从列表中选择所需的条目。

```yaml
alias: "imap fetch and seen example"
description: "Fetch and mark an incoming message as seen"
triggers:
  - trigger: event
    event_type: imap_content
    event_data:
      entry_id: 91fadb3617c5a3ea692aeb62d92aa869
conditions:
  - condition: template
    value_template: "{{ trigger.event.data['sender'] == 'info@example.com' }}"
actions:
  - action: imap.fetch
    data:
      entry: 91fadb3617c5a3ea692aeb62d92aa869
      uid: "{{ trigger.event.data['uid'] }}"
    response_variable: message_text
  - action: imap.seen
    data:
      entry: 91fadb3617c5a3ea692aeb62d92aa869
      uid: "{{ trigger.event.data['uid'] }}"
  - action: persistent_notification.create
    data:
      message: "{{ message_text['subject'] }}"
```

如果你想处理邮件的某个部分，请使用 `fetch_part` 动作，并指定 `part` 选项。

```yaml
alias: "imap fetch and seen example"
description: "Fetch and mark an incoming message as seen"
triggers:
  - trigger: event
    event_type: imap_content
    event_data:
      entry_id: 91fadb3617c5a3ea692aeb62d92aa869
conditions:
  - condition: template
    value_template: "{{ trigger.event.data['sender'] == 'info@example.com' }}"
  - condition: template
    value_template: "{{ trigger.event.data['parts'].get('1') }}"
  - condition: template
    value_template: "{{ trigger.event.data['parts']['1'].get('content_type') == 'text/plain' }}"
actions:
  - action: imap.fetch_part
    data:
      entry: 91fadb3617c5a3ea692aeb62d92aa869
      uid: "{{ trigger.event.data['uid'] }}"
      part: "1"
    response_variable: message_text
  - action: imap.seen
    data:
      entry: 91fadb3617c5a3ea692aeb62d92aa869
      uid: "{{ trigger.event.data['uid'] }}"
  - action: persistent_notification.create
    data:
      message: "{{ message_text['part_data'] | base64_decode }}"
```


## 示例 - 关键词识别

以下示例展示了如何使用 IMAP 邮件内容传感器扫描邮件主题中的文本，在本例中，是来自 APC SmartConnect 服务的邮件，用于告知 UPS 是否正在使用电池供电。

```yaml
template:
  - trigger:
      - trigger: event
        event_type: "imap_content"
        id: "custom_event"
        event_data:
          sender: "no-reply@smartconnect.apc.com"
          initial: true
    sensor:
      - name: house_electricity
        state: >-
          {% if 'UPS On Battery' in trigger.event.data["subject"] %}
            power_out
          {% elif 'Power Restored' in trigger.event.data["subject"] %}
            power_on
          {% endif %}
```

## 示例 - 使用模板传感器从邮件中提取格式化文本

此示例展示了如何从邮件中提取数字或其他格式化数据，以将模板传感器的值更改为从邮件中提取的值。在本例中，我们将从一封（来自 Georgia Power 的）邮件中提取用电量、费用和账单金额，并使用针对我们已设置好的 IMAP 邮件传感器运行的模板传感器将其放入传感器值中。所用邮件正文的示例如下：

```text
Yesterday's Energy Use:                             76 kWh
Yesterday's estimated energy cost:                  $8
Monthly Energy use-to-date for 23 days:             1860 kWh
Monthly estimated energy cost-to-date for 23 days:  $198

To view your account for details about your energy use, please click here.
```

下面是模板传感器，它从我们的 IMAP 邮件传感器（名为 sensor.energy_email）的邮件正文中提取信息，生成 3 个传感器，分别用于用电量、每日费用和账单周期总额。

```yaml
template:
  - trigger:
      - trigger: event
        event_type: "imap_content"
        id: "custom_event"
        event_data:
          sender: "no-reply@smartconnect.apc.com"
    sensor:
      - name: "Previous Day Energy Use"
        unit_of_measurement: "kWh"
        state: >
        {{ trigger.event.data["text"]
          | regex_findall_index("\*Yesterday's Energy Use:\* ([0-9]+) kWh") }}
      - name: "Previous Day Cost"
        unit_of_measurement: "$"
        state: >
          {{ trigger.event.data["text"]
            | regex_findall_index("\*Yesterday's estimated energy cost:\* \$([0-9.]+)") }}
      - name: "Billing Cycle Total"
        unit_of_measurement: "$"
        state: >
          {{ trigger.event.data["text"]
            | regex_findall_index("\ days:\* \$([0-9.]+)") }}
```

通过对上面定义的正则表达式进行少量修改，类似的结构可以从其他邮件的正文中解析出其他类型的数据。

## 示例 - 自定义事件数据模板

我们可以定义一个自定义事件数据模板来帮助过滤事件。例如，如果我们想要允许多个发件人，这会非常方便。
我们定义以下模板，当 `sender` 的一部分为 `@example.com` 时返回 true：

{% raw %}

```jinja2
{{ "@example.com" in sender }}
```

{% endraw %}

如果发件人被允许，这将渲染为 `True`。结果将作为 `trigger.event.data["custom"]` 添加到事件数据中。

下面的示例仅在发件人地址匹配时，才将模板传感器的状态设置为邮件的主题。

```yaml
template:
  - trigger:
      - trigger: event
        event_type: "imap_content"
        id: "custom_event"
        event_data:
          custom: true
    sensor:
      - name: event filtered by template
        state: '{{ trigger.event.data["subject"] }}'
```

## 移除 IMAP 服务

此集成遵循标准的配置条目移除流程。

{% include integrations/remove_device_service.md %}
