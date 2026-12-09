---
description: 有关如何将持久通知集成到 Home Assistant 的说明。
ha_release: 0.23
ha_domain: persistent_notification
---

**持久通知**（Persistent Notification）{% term integration %} 可用于在前端显示一条通知，该通知需要由用户手动关闭。

<p class='img'>
  <img src='/home-assistant/images/screenshots/persistent-notification.png' />
</p>

<a id="automation"></a>

{% include integrations/triggers.md %}

{% include integrations/actions.md %}

## 用作通知器

当 [Notify 集成](/home-assistant/integrations/notify/) 加载后，持久通知也可以用作预配置的通知器（notifier）。它以 `notify.persistent_notification` 的形式提供。这让你可以在需要通知器的功能中使用它，例如 [notify 动作组](/home-assistant/integrations/group/#notify-action-groups) 或 [Alert 集成](/home-assistant/integrations/alert/)。

你可以在 `data` 中放置以下属性以实现扩展功能：

- `notification_id`：如果提供了通知 ID，当已存在具有该 ID 的通知时，它将覆盖该通知。
