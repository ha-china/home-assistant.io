---
description: 将 Notify.Events 服务与您的 Home Assistant 通知进行集成的说明。
ha_release: 0.112
ha_domain: notify_events
related:
  - docs: /docs/configuration/
    title: 配置文件
---

## 描述

[Notify.Events 服务](https://notify.events/) 是 **notify** 集成的一个 {% term integration %}（集成）。

该平台允许您快速配置在不同接收者之间分发消息，无论他们习惯于通过何种方式接收通知：

- [Telegram](https://telegram.org/)
- [Viber](https://viber.com/)
- [Slack](https://slack.com/)
- [Rocket.Chat](https://rocket.chat/)
- [Discord](https://discordapp.com/)
- Jabber / XMPP
- Webpush
- SMS
- VoiceCall

您可以在[这里](https://notify.events/features)找到完整支持的消息服务列表。

## 设置

要开始接收通知，您需要按照以下简单步骤操作：

1. 注册 [Notify.Events](https://notify.events/) 并创建一个频道（Channel）
2. 将 **Home Assistant** 来源添加到该频道，并获取您的 **token**
3. 通过在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容，将 Notify.Events 集成添加到您的安装中：

```yaml
notify_events:
  token: YOUR_TOKEN
```

{% configuration %}
token:
  description: 您的频道来源 token。
  required: true
  type: string
{% endconfiguration %}

现在您可以将 notify_events 集成作为 **notify 服务**的平台使用，在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}：

```yaml
# Example configuration.yaml entry

notify:
  - name: NOTIFIER_NAME (e.g. "events")
    platform: notify_events
```

{% configuration %}
name:
  description: "可选参数 `name` 允许创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
{% endconfiguration %}

### 大功告成！

现在您可以在 Home Assistant 中使用 `notify.events` 动作来：
- 发送任何通知或警报
- 按 `level` 和 `priority` 分发事件
- 附加**文件**和**图片**（本地或远程）
- ……并且继续使用您喜爱的消息服务来接收它们！

### 动作示例

```yaml
- action: notify.events
  data:
    message: "Backyard motion detected!"
    data:
      level: "warning"
      priority: "high"
      images:
        - name: "local_photo.jpg"
          path: "/tmp/backyard_cam/motion.jpg"
        - name: "remote_photo.jpg"
          url: "https://i.ibb.co/Jt1845X/motion.jpg"
```

### 消息可选参数

以下属性可以放置在 `data` 中以实现扩展功能。

| 属性       | 描述                                                                                                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`    | 消息标题。                                                                                                                                                                                       |
| `level`    | 对于在不同级别显示消息有所差异的接收者，将应用此级别。<br>可用值：`verbose`、`info`、`notice`、`warning`、`error`、`success`。                                                                    |
| `priority` | 对于支持优先级的接收者，消息将相应地高亮显示。<br>可用值：`lowest`、`low`、`normal`、`high`、`highest`。                                                                                          |
| `images`   | 要附加的图片数组（参见下方条目属性）。                                                                                                                                                           |
| `files`    | 要附加的文件数组（参见下方条目属性）。                                                                                                                                                           |
| `token`    | Notify.Events 频道 token（如果您想覆盖接收此消息的频道）。                                                                                                                                       |

images 和 files 的每个条目都具有以下属性：

| 属性                         | 必需     | 描述             |
| ---------------------------- | -------- | ---------------- |
| `path` 或 `url` 或 `content` | 是       | 文件来源。       |
| `name`                       | 否       | 结果文件名       |
| `mime_type`                  | 否       | 文件 MIME 类型   |

要有效地使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
