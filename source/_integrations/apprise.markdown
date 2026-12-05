---
description: 有关如何使用 Apprise 将通知从 Home Assistant 发送到 140 多个通知服务的说明。
ha_release: 0.101
ha_domain: apprise
related:
  - docs: /docs/configuration/
    title: 配置文件
---

Apprise 集成将 Home Assistant 连接到[超过 140 个通知服务](https://appriseit.com/services/)，包括 Amazon SNS、Discord、Telegram、Slack、Microsoft Teams、Twilio 等等。单个 Apprise 配置可以同时将警报路由到多个服务，因此您的自动化保持简洁且不依赖于特定提供商。

## 配置

要使用 Apprise 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中，并重启 Home Assistant。
{% include integrations/restart_ha_after_config_inclusion.md %}

### 直接 URL

最简单的设置方式。将一个或多个 Apprise URL 直接添加到您的配置中。访问 [Apprise 服务目录](https://appriseit.com/services/)以查找适合您服务的 URL 格式：

```yaml
notify:
  - name: NOTIFIER_NAME
    platform: apprise
    url: YOUR_APPRISE_URL
```

您可以传入一个列表来同时通知多个服务：

```yaml
notify:
  - name: NOTIFIER_NAME
    platform: apprise
    url:
      - YOUR_FIRST_URL
      - YOUR_SECOND_URL
```

`url` 下列出的每个服务在每次动作调用时都会一起收到通知。如果您需要根据情况选择性地通知不同的服务，请改用配置文件方式，它支持基于标签的定向通知。

### 配置文件

要通知多个服务或使用基于标签的路由，请将您的服务 URL 存储在一个单独的文件中并引用它：

```yaml
notify:
  - name: NOTIFIER_NAME
    platform: apprise
    config: /config/apprise.yml
```

然后创建 `/config/apprise.yml` 并列出您的服务：

```yaml
# /config/apprise.yml
urls:
  - tgram://BOT_TOKEN/CHAT_ID:
      tag: telegram
  - mailtos://YOUR_USER:YOUR_PASSWORD@smtp.gmail.com:
      tag: email
```

### 远程 Apprise API

如果您运行自托管的 [Apprise API](https://appriseit.com/api/) 实例，可以将 `config` 选项直接指向它。当您管理多个 Home Assistant 安装并希望将通知服务定义集中在一处时，这非常有用：

```yaml
notify:
  - name: NOTIFIER_NAME
    platform: apprise
    config: https://apprise.example.com/get/YOUR_PROFILE_KEY
```

您还可以在同一个条目中同时使用 `url` 和 `config`，并且可以在任一选项中定义任意数量的服务。有关 YAML 和纯文本配置文件格式的详细信息，请参阅 [Apprise 配置文档](https://appriseit.com/config/)。

## 配置选项

{% configuration %}
name:
  description: 通知器将绑定到动作 `notify.NAME`。
  required: false
  type: string
  default: notify
url:
  description: >-
    一个或多个指向通知服务的 Apprise URL。接受单个 URL 字符串或 URL 字符串列表。所有列出的服务在每次调用时都会收到通知。
  required: false
  type: list
config:
  description: >-
    指向 Apprise 配置文件或远程 Apprise API 端点的路径或 URL。
  required: false
  type: string
{% endconfiguration %}

## 发送通知

Home Assistant 重启后，使用您定义的通知服务从自动化中发送通知：

```yaml
- action: notify.NOTIFIER_NAME
  data:
    title: "Motion detected"
    message: "Front door camera triggered."
```

### 基于标签的定向

使用配置文件时，您可以为服务分配标签，并使用 `target` 字段来控制谁接收每条消息。默认情况下，Apprise 只通知未分配标签的服务。使用 `target` 来触达带有标签的服务：

```yaml
- action: notify.NOTIFIER_NAME
  data:
    message: "Security alert: front door opened."
    target: "security"
```

`target` 中多个标签的组合方式：

- 列表会发送到带有列表中_任意_值标签的每个服务（OR 逻辑）。
- 空格分隔的字符串只发送到带有_所有_列出标签的服务（AND 逻辑）。
- 保留标签 `all` 会通知每个服务，无论是否带有标签。

```yaml
# OR logic: notify anything tagged "security" or "family"
- action: notify.NOTIFIER_NAME
  data:
    message: "Alert."
    target:
      - "security"
      - "family"
```

```yaml
# AND logic: notify only services tagged BOTH "security" AND "family"
- action: notify.NOTIFIER_NAME
  data:
    message: "Alert."
    target: "security family"
```

## 故障排除

如果通知未发送，请在您的 {% term "`configuration.yaml`" %} 中为 Apprise 组件启用调试日志：

```yaml
logger:
  default: info
  logs:
    homeassistant.components.apprise: debug
```

重启后，您的 Home Assistant 日志将显示 Apprise 加载了哪些配置文件、它如何解析标签，以及每条通知是否成功分发。这使您可以轻松发现无效的 URL 或连接问题。
