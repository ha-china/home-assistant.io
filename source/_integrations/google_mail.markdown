---
description: 在 Home Assistant 中使用 Google Mail 的说明。
ha_release: '2023.2'
ha_domain: google_mail
api: Gmail API
api_link: https://console.cloud.google.com/apis/library/gmail.googleapis.com
---

**Google Mail** {% term integration %} 允许你将 [Google Mail](https://mail.google.com) 连接到 Home Assistant。该集成添加了一个动作，让你可以设置外出度假时的邮件自动回复。同时还添加了一个 `notify` 动作，允许你以纯文本起草或发送邮件。

## 前提条件

你需要配置开发者凭据，以允许 Home Assistant 访问你的 Google 账户。
这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Sheets](/home-assistant/integrations/google_sheets) 和 [YouTube](/home-assistant/integrations/youtube) 所需的凭据相同。
它们与之前为 [Google Calendar](/home-assistant/integrations/google) 推荐的*设备授权（Device Auth）*凭据不同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

## 发送邮件

此集成添加的 `notify` 动作以你在同意屏幕上选择的电子邮件地址命名。例如，名为 "example@gmail.com" 的电子邮件地址将显示为 `notify.example_gmail_com`。

以下属性可以放置在动作的 `data` 键中，以实现扩展功能：

- `cc`: 抄送收件人列表。
- `bcc`: 密送收件人列表。
- `from`: 默认为当前已认证的用户。通常仅适用于用户对共享邮箱具有委托访问权限的 Google Workspace 账户。
- `send`: 默认为 `true`。将其设置为 `false` 可改为创建草稿。在这种情况下不需要收件人。
- `alias_from`: 显示给收件人的名称，代替你的电子邮件地址。要使用此选项，你还必须设置 `from`。

以下是发送电子邮件的完整动作：

```yaml
action: notify.example_gmail_com
data:
  message: "test"
  title: "test email"
  target:
    - "example2@gmail.com"
  data:
    cc:
      - "example3@gmail.com"
    bcc:
      - "example4@gmail.com"
    from: "example@gmail.com"
    alias_from: "Example alias"
```

{% include integrations/actions.md %}

## 视频教程

本视频教程讲解了如何在 Home Assistant 中设置 Gmail，以及如何创建仪表盘和自动化来发送邮件并切换外出自动回复通知。

<lite-youtube videoid="IHKliqSFZvM" videotitle="How To send e-mail PERFECTLY using Gmail in Home Assistant - Tutorial" posterquality="maxresdefault"></lite-youtube>

## 故障排除

如果你的凭据出现错误，可以在[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials/)用户界面中删除它们。
