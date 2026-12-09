---
description: 关于如何向 Home Assistant 添加用户通知的说明。
ha_release: 0.7
ha_domain: notify
---

**Notify**（通知）{% term integration %} 可以向各种平台发送通知。要使用它，你必须至少设置一个通知目标（notifier）。请查看[集成列表](/home-assistant/integrations/#notifications)，找到适合你用例的集成。

如果你想向 Home Assistant 网页界面发送通知，可以使用[持久通知集成（Persistent Notification）](/home-assistant/integrations/persistent_notification/)。它作为一个自动配置的通知器提供。详情请参阅[其文档](/home-assistant/integrations/persistent_notification/)。

{% include integrations/building_block_integration.md %}

## Notify 实体状态

notify 实体的{% term state %}是一个时间戳，显示上次发送消息的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以你本地的日期和时间格式显示它。

此外，该实体还可能具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/actions.md %}

这些通知动作各有不同用途：

- **发送通知消息**（`notify.send_message`）：向选定的一个或多个 notify 实体目标发送消息。当通知目的地可作为 notify 实体使用时，请使用此动作。
- **发送持久通知**（`notify.persistent_notification`）：在 Home Assistant 通知面板中创建一条通知。
- **发送通知**（`notify.notify`）：Home Assistant 能找到的第一个 notify 动作的简写形式。因此目的地并未被明确选择，消息可能不会发送到你期望的位置。当目的地很重要时，请选择特定的动作或 notify 实体。

## 伴侣应用通知

一种常见的通知集成方式是通过适用于 Android 或 iOS 的 Home Assistant Companion（伴侣）应用。如果你的手机可作为 notify 实体使用，请使用**发送通知消息**动作并选择该手机作为目标。一些较旧的设置可能仍提供特定于手机的动作，例如 `notify.mobile_app_your_phone_name`。有关许多自定义选项，请参阅 [Companion 应用文档](https://companion.home-assistant.io/docs/notifications/notifications-basic)。

使用这些集成中的任何一个时，可视化自动化编辑器中的**消息**字段是将要发送的主要文本。其他字段是可选的，一些集成还支持额外的**数据**或**目标**信息来自定义动作。更多详情请参阅其集成文档。

通知也可以通过 [notify 动作组](/home-assistant/integrations/group/#notify-action-groups)发送。这些组允许你通过单次调用向多个设备发送通知，或者只需在一个地方进行更改即可更新接收通知的设备。

## 通知自动化示例

当 Home Assistant 在恰当的时刻发送通知时，通知最为有用，例如当有事情需要你关注时，或者当你希望消息在界面中保持可见时。下面的示例展示了在自动化中使用通知动作的两种常见方式。

{% include docs/paste_yaml_tip.md %}

### 自动化：车库门保持打开时发送通知

当车库门已打开 10 分钟时，此自动化会向你的手机发送一条消息。

- **触发器**：状态改变
  - **实体**：车库门（`binary_sensor.garage_door`）
  - **到**：On
  - **持续至少**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：车库门已打开 10 分钟。

{% details "车库门通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the garage door stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.garage_door
      to: "on"
      for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The garage door has been open for 10 minutes.
{% endexample %}

{% enddetails %}

### 自动化：检测到漏水时显示持久通知

当漏水传感器检测到水分时，此自动化会在 Home Assistant 界面中显示一条通知。

- **触发器**：状态改变
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：On
- **动作**：发送持久通知
  - **标题**：检测到漏水
  - **消息**：厨房漏水传感器检测到水分。

{% details "漏水通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a kitchen leak notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: notify.persistent_notification
      data:
        title: "Water leak detected"
        message: "The kitchen leak sensor detected moisture."
{% endexample %}

{% enddetails %}

## 测试通知动作

设置好[通知器](/home-assistant/integrations/#notifications)后，在**工具**中测试其动作。

1. 前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}。
2. 在**动作**下拉菜单中，选择你要测试的动作，例如**发送通知消息**或**发送持久通知**。
3. 如果你正在测试 `notify.send_message`，请使用**实体**、**设备**、**区域**、**楼层**或**标签**选择一个或多个目标。
4. 在**消息**中输入通知文本。
5. 选择**执行动作**。
