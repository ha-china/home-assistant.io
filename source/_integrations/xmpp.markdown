---
description: 有关如何向 Home Assistant 添加 XMPP 通知的说明。
ha_release: pre 0.7
ha_domain: xmpp
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**XMPP** {% term integration %} 集成允许您将通知从 Home Assistant 发送到 [XMPP](https://xmpp.org/) 账户。

## 配置

要在您的安装中启用 XMPP 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME  # e.g.,  jabber
    platform: xmpp
    sender: YOUR_JID
    password: YOUR_JABBER_ACCOUNT_PASSWORD
    recipient:
      - YOUR_RECIPIENT 1
      - YOUR_RECIPIENT 2
```

{% configuration %}
name:
  description: "设置可选参数 `name` 可以创建多个通知器。默认值为 `notify`。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
sender:
  description: "作为消息来源的 Jabber ID（JID）。请添加包含域名的 JID，例如 your_name@jabber.org。"
  required: true
  type: string
resource:
  description: "JID 的资源部分，例如 your_name@jabber.org/`HA-cabin`。"
  required: false
  type: string
  default: "`home-assistant`"
password:
  description: 您所提供 Jabber 账户的密码。
  required: true
  type: string
recipient:
  description: 接收通知的默认 Jabber ID（JID）。可以是单个 JID，也可以是多个接收者的 JID 列表。<br>这是您默认（在动作中未指定目标时）发送 Jabber 通知的地址。在动作的 target 字段中指定的任何 JID 都会覆盖此接收者内容。
  required: true
  type: [string, list]
tls:
  description: 强制使用 TLS。
  required: false
  type: boolean
  default: true
verify:
  description: 允许禁用 SSL 证书有效性检查，例如自签名证书。
  required: false
  type: boolean
  default: true
room:
  description: "聊天室名称（例如 example@conference.jabber.org）。如果设置了此项，将向聊天室发送消息而不是发送给接收者。"
  required: false
  type: string
title:
  description: 默认消息标题。若要将其设为空，请设置为 `""`。
  required: false
  type: string
  default: "Home Assistant"
{% endconfiguration %}

{% note %}
在 Home Assistant 0.81 之前，使用 `sleekxmpp` 连接 XMPP 服务器。`sleekxmpp` 在 1.3.2 版本时不支持高于 TLS v1 的版本。如果您运行自己的 XMPP 服务器（例如 Prosody、ejabberd），请确保允许使用 TLS v1。
Home Assistant 0.81 之后使用 `slixmpp`，它还支持 TLS v1.1 和 TLS v1.2。
{% endnote %}

所有 Jabber ID（JID）都必须包含域名。请确保密码与作为发送者提供的账户匹配。

您可以通过 Jabber 发送文本消息和图片以及其他文件。

### XMPP 文本消息

以下是一些如何设置脚本的示例，这些脚本可以从自动化中运行。

示例 1 展示了一条经典的纯文本消息。标题是可选的，但如果省略，它将被设置为组件的 `title` 配置变量。若要将其保持为空，请设置为 `""`。

```yaml
# Example script.yaml entry
1_send_jabber_message:
  alias: "Text only XMPP message"
  sequence:
    - action: notify.jabber  # from notify.NOTIFIER_NAME
      data:
        title: "Optional Title"
        message: "My funny or witty message"
```

### Jabber 图片消息

您可以通过 Jabber 的 HTTP 上传功能，从本地存储的文件或远程网络位置发送图片或文件。
要发送文件和图片，您的 XMPP 服务器必须支持 [XEP_0363](https://xmpp.org/extensions/xep-0363.html)。

{% note %}
请注意，图片会上传到您提供商的 Jabber 服务器上。它们以未加密的形式存放在那里，服务器管理员可以访问。通常图片会在几天后被删除。<br>
<br>
Home Assistant 支持 TLS 加密以确保传输加密。TLS 默认是强制的。您可以使用 [`tls`](#tls) 标志禁用它——但不建议这样做。
{% endnote %}

示例 2 仅发送一张图片，从 URL 获取。获取图片的 TLS 连接也未经验证（请谨慎使用）。

```yaml
# Example script.yaml entry
2_send_jabber_message_with_image_url:
  alias: "Send Image via Jabber from website"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          url: "https://www.graz.at:8443/webcam_neu/getimg.php"
          verify: false
```

示例 3 从本地路径发送图片。

```yaml
# Example script.yaml entry
3_send_jabber_message_with_local_image_path:
  alias: "Send Image via Jabber from local file"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          path: "/home/homeassistant/super_view.jpg"
```

### Jabber 文件消息


示例 4 发送一个从 GitHub 获取的文本文件，并将其重命名为 `Hass_Cheatsheet.txt`，以便在 Android 移动设备上查看，因为大多数设备不提供查看 `.md` 文件的应用程序。您还可以选择为 HTTP 上传添加以秒为单位的超时时间。

```yaml      
# Example script.yaml entry
4_send_jabber_message_with_file:
  alias: "Send text file via Jabber"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          url: "https://raw.githubusercontent.com/arsaboo/homeassistant-config/master/HASS%20Cheatsheet.md"
          path: "Hass_Cheatsheet.txt"
          timeout: 10
```

### 模板

示例 5 发送一张从 URL 获取的图片，以及一条带有 `title` 和 `message` 的附加文本消息。

```yaml
# Example script.yaml entry
5_send_jabber_message_with_image_and_text:
  alias: "Send Image and Text via Jabber"
  sequence:
    - action: notify.jabber
      data:
        title: "The Time is now"
        message: "{{ now() }}, templating works as well..."
        data:
          url: "https://github.com/home-assistant/home-assistant.io/raw/next/source/images/favicon-192x192.png"
```

示例 6 从模板化的 URL 发送图片。

```yaml
# Example script.yaml entry
6_send_jabber_message_with_image_from_url_template:
  alias: "Send Image from template URL via Jabber"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          url_template: "https://www.foto-webcam.eu/webcam/dornbirn/{{ now().year }}/{{ '%02d' % now().month }}/{{ '%02d' % now().day }}/{{ '%02d' % now().hour }}{{ (now().minute + 58) % 60 // 10}}0_hd.jpg"
```

文件的可能来源是有优先级的，只会选取其中一个。`url_template` 具有最高优先级；其次是 `url`，然后是 `path_template`，最后如果这些都没有定义，则使用 `path`。`path` 将用于消除对未知 URL 下载文件扩展名的猜测。只会保留文件扩展名，因为 Home Assistant 会将文件名更改为随机字符串以增加隐私保护。

要了解有关通知的更多信息，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
