---
description: 在 Home Assistant 中读取用户推送的说明
ha_release: 0.44
ha_domain: pushbullet
---

Home Assistant 目前支持以下设备类型：

- [传感器](#sensors)
- [通知](#notifications)

{% note %}
免费版每月[限制](https://docs.pushbullet.com/#push-limit)为 500 条推送。
{% endnote %}

## 前提条件

通知镜像（Notification Mirroring）允许用户在电脑上查看其 Android 设备的通知。必须先在应用中启用该功能，目前仅在 Android 平台上可用。更多信息请参阅 Pushbullet 博客上的[这篇公告](https://blog.pushbullet.com/2013/11/12/real-time-notification-mirroring-from-android-to-your-computer/)。

前往 [https://www.pushbullet.com/#settings/account](https://www.pushbullet.com/#settings/account) 获取您的 API 密钥/访问令牌。

{% include integrations/config_flow.md %}

## 传感器

设置集成后会创建以下传感器：

- 应用名称：发送推送的应用。
- 正文：通知消息正文。
- 通知 ID：通知的 ID。
- 标签：通知标签（如果发送的应用支持）。
- 包名：发送方包的名称。
- 接收者邮箱：推送目标的邮箱。
- 发送者邮箱：发送者的邮箱。
- 发送者设备 ID：发送者设备的 ID。
- 标题：推送的标题。
- 类型：推送的类型。

“正文”和“标题”默认启用。其余的可以在 UI 中启用。

## 通知

Pushbullet 通知平台向 [Pushbullet](https://www.pushbullet.com/) 发送消息，这是一项在您的手机、浏览器和朋友之间发送信息的免费服务。免费版每月[限制](https://docs.pushbullet.com/#push-limit)为 500 条推送。

### 用法

Pushbullet 是一个通知平台，因此可以通过调用 notify 动作来控制，[具体描述见此处](/home-assistant/integrations/notify/)。它会向 Pushbullet 账户中注册的所有设备发送通知。可以为 Pushbullet 提供一个可选的 **target** 参数，以指定特定账户的设备、联系人或频道。

| 类型    | 前缀     | 后缀                  | 示例                   |
| ------- | ---------- | ----------------------- | ------------------------- |
| 设备  | `device/`  | 设备昵称         | `device/iphone`           |
| 频道 | `channel/` | 频道标签             | `channel/my_home`         |
| 邮箱   | `email/`   | 联系人的邮箱地址 | `email/email@example.com` |
| 短信     | `sms/`     | 联系人的电话号码  | `sms/0612345678`          |

如果使用目标，您自己账户的邮箱地址相当于“发送到所有设备”。除邮箱外，所有目标在发送前都会进行验证（如果存在）。

#### 动作载荷示例

```yaml

  message: A message for many people
  target: 
    - device/telephone
    - email/hello@example.com
    - channel/my_home
    - sms/0612345678

```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

### URL 支持

```yaml
actions:
  - action: notify.NOTIFIER_NAME
    data:
      title: "Send URL"
      message: "This is an url"
      data:
        url: "google.com"
```

- `url`（*必填*）：随 Pushbullet 一起发送的页面 URL。

### 文件支持

```yaml
actions:
  - action: notify.NOTIFIER_NAME
    data:
      title: "Send file"
      message: "This is a file"
      data:
        file: /path/to/my/file
```

- `file`（*必填*）：随 Pushbullet 一起发送的文件。

### 文件 URL 支持

```yaml
actions:
  - action: notify.NOTIFIER_NAME
    data:
      title: "Send file"
      message: "This is a file URL"
      data:
        file_url:  https://cdn.pixabay.com/photo/2014/06/03/19/38/test-361512_960_720.jpg
```

- `file_url`（*必填*）：随 Pushbullet 一起发送的文件。

### 单一目标

```yaml
actions:
  - action: notify.NOTIFIER_NAME
    data:
      title: "Send to one device"
      message: "This only goes to one specific device"
      target: device/DEVICE_NAME
```

- `target`：接收通知的 Pushbullet 设备。

{% important %}
不要忘记[将外部目录加入允许列表](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)，以便 Home Assistant 可以访问它们。
{% endimportant %}
