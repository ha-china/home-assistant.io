---
title: "持久通知"
trigger: persistent_notification
domain: persistent_notification
description: "当添加、更新或移除持久通知时触发。"
related_triggers:
  - event
  - homeassistant
---

当你希望自动化对 Home Assistant 在侧边栏 **通知** 下显示的通知做出反应时，**持久通知**（Persistent notification）触发器非常有用。例如，当有人登录失败时，Home Assistant 会添加一条通知。使用此触发器，你可以将该通知转发到手机，以免错过。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 搜索并选择 **持久通知** 触发器。
5. 可选：在 **通知 ID** 中，输入要响应的通知的 ID。
   - 留空以响应所有通知。
6. 在 **更新类型** 下，选择要响应的更改：**已添加**、**已移除** 或 **已更新**。
   - **current** 也在列表中，但它不会使触发器做出反应。详情请参阅[须知](#good-to-know)。
   - 默认情况下，**已添加** 和 **已移除** 处于选中状态。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Notification ID:
  description: 要响应的通知的 ID。留空以响应所有通知。
  required: false
Update type:
  description: |
    要响应的更改：
    - **added**：添加了一条新通知。
    - **updated**：再次添加了具有相同 ID 的通知，替换了现有通知。
    - **removed**：一条通知被关闭。
    - **current**：不会使触发器做出反应。详情请参阅[须知](#good-to-know)。

    默认为 **added** 和 **removed**。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: persistent_notification`。一个基本示例如下所示：

{% example %}
trigger: |
  trigger: persistent_notification
  notification_id: http-login
  update_type:
    - added
    - updated
{% endexample %}

当 Home Assistant 添加或更新有关登录失败的通知时，此配置会运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `persistent_notification`。
  required: true
  type: string
notification_id:
  description: 要响应的通知的 ID。如果省略，触发器将响应所有通知。
  required: false
  type: string
update_type:
  description: 要响应的更改。可以使用 `added`、`updated` 和 `removed`。也接受 `current`，但它不会使触发器做出反应。如果省略，触发器将响应所有更改。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 须知

- 更新类型 **current** 不会使触发器做出反应。Home Assistant 仅使用它将当前通知列表发送到 UI。使用 **added** 来响应新通知。
- 当你添加一个 ID 已存在的通知时，它会替换现有通知。此时触发器会以更新类型 **updated** 做出反应，而不是 **added**。
- 当你一次性关闭所有通知时，触发器会为每条通知各做出一次反应。
- 触发器只对自动化启动之后的更改做出反应。Home Assistant 启动时，会在启动自动化之前设置集成。启动期间添加的通知不会使触发器做出反应。
- 有关此触发器传递给你的条件和动作的数据（例如 `trigger.notification.message`），请参阅[持久通知触发器](/home-assistant/docs/automation/trigger-data/#persistent-notification-triggers)。

{% include triggers/try_it.md %}

对于此触发器，使用[**创建持久通知**](/home-assistant/actions/persistent_notification.create/)动作创建一条通知，例如在 {% my tools_actions title="**设置** > **工具** > **动作**" %} 中。如果触发器具有 **通知 ID**，请在动作中使用相同的 ID。要测试 **removed**，请随后关闭该通知。

{% include triggers/more_examples.md %}

### 自动化：登录尝试失败时发送通知

当有人登录 Home Assistant 失败，或某个应用发送了带有无效身份验证的请求时，Home Assistant 会添加一条 ID 为 `http-login`、标题为 **Login attempt failed** 的通知。如果再次发生，Home Assistant 会更新该通知。此自动化会将该通知的消息发送到你的手机。消息中包含请求来源的地址。

- **触发器**：持久通知
  - **通知 ID**：`http-login`
  - **更新类型**：**added** 和 **updated**
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`{{ trigger.notification.message }}`

{% details "登录尝试失败时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when a login attempt fails"
  triggers:
    - trigger: persistent_notification
      notification_id: http-login
      update_type:
        - added
        - updated
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "{{ trigger.notification.message }}"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
