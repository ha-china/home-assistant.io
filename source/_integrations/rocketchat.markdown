---
description: 关于如何将 Rocket.Chat 通知添加到 Home Assistant 的说明。
ha_release: 0.56
ha_domain: rocketchat
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Rocket.Chat** {% term integration %} 集成允许您从 Home Assistant 向您的 [Rocket.Chat](https://rocket.chat/) 实例发送消息。

## 配置

要将 Rocket.Chat 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - platform: rocketchat
    name: NOTIFIER_NAME
    url: https://rocketchat.example.com
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    room: YOUR_ROOM_NAME
```

- `name`（*可选*）：在前端显示的名称。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
- `url`（*必填*）：您的 Rocket.Chat 实例的 URL。
- `username`（*必填*）：Rocket.Chat 用户名。
- `password`（*必填*）：Rocket.Chat 密码。
- `room`（*必填*）：要发送消息到的聊天室名称。

### 脚本示例

```yaml
rocketchat_notification:
  sequence:
  - action: notify.NOTIFIER_NAME
    data:
      message: "Message to Rocket.Chat from Home Assistant!"
      data:
        emoji: ":smirk:"
```

#### 消息变量

- **message**（*必填*）：要显示的消息。
- **data**（*可选*）：包含 [Rocket.Chat 文档](https://developer.rocket.chat/apidocs/post-message)中定义的任意变量的字典。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
