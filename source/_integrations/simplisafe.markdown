---
description: 将 SimpliSafe 集成到 Home Assistant 的说明。
ha_release: 0.81
ha_domain: simplisafe
---

**SimpliSafe** {% term integration %} 可将 [SimpliSafe 家庭安防](https://simplisafe.com)（V2 和 V3）系统集成到 Home Assistant 中。支持多个 SimpliSafe 账户。

目前 Home Assistant 中支持以下设备类型：

- **警报控制面板**：报告当前警报状态，可用于布防和撤防系统。
- **一氧化碳探测器**：报告一氧化碳传感器状态*。
- **摄像头**：报告移动侦测。
- **门铃**：报告检测事件。
- **入口传感器**：报告当前入口传感器状态*。
- **防冻传感器**：报告防冻传感器温度*。
- **玻璃破碎传感器**：报告玻璃破碎传感器状态*。
- **锁**：报告 `Door Locks`，可用于上锁和解锁。
- **移动传感器**：报告检测到的移动*。
- **警笛**：报告警笛状态*。
- **烟雾探测器**：报告烟雾传感器状态*。
- **烟雾+一氧化碳探测器**：报告烟雾和一氧化碳传感器状态*。
- **水浸传感器**：报告水浸传感器状态*。

\* 传感器状态仅适用于 SimpliSafe V3 系统，并且每 30 秒更新一次，因此 Home Assistant 中显示的信息可能会有延迟。如果默认的 30 秒 {% term polling %} 间隔对于自动化来说太长，可以在 SimpliSafe 应用中启用秘密警报（secret alert），这样 Home Assistant 会自动将启用了秘密警报的二进制传感器设备的状态设置为已触发。不过，由于 SimpliSafe 实现秘密警报的方式，您只能在设备被触发时收到推送通知，而无法在警报解除时收到通知。

## SimpliSafe 套餐

SimpliSafe 提供多种[监控套餐](https://support.simplisafe.com/articles/alarm-events-monitoring/what-are-the-service-plan-options/6344794a013ba90af0bce6a4)。所有套餐（包括免费套餐）都应能与此集成配合使用。

{% include integrations/config_flow.md %}

## 获取授权码

{% important %}
您的 SimpliSafe 账户必须启用多因素认证（MFA），以下说明才能生效。如果未启用 MFA，您将永远无法收到正确的授权码！
{% endimportant %}

SimpliSafe 通过其网页应用对用户进行身份验证。由于技术限制，添加该集成时需要手动执行一个步骤。有关详细指导，请参阅 [the `simplisafe-python` documentation on authentication](https://simplisafe-python.readthedocs.io/en/latest/usage.html#authentication) 中的第 6 步。

{% include integrations/actions.md %}

## 系统事件

每个 SimpliSafe 系统都提供一个系统事件 {% term entity %}，用于捕获来自您的安防系统的事件，并具有以下属性：

- `event_type`，始终为以下之一：
  - **自动测试**（`automatic_test`）
  - **设备测试**（`device_test`）
  - **秘密警报触发**（`secret_alert_triggered`）
  - **传感器配对并命名**（`sensor_paired_and_named`）
  - **用户发起的测试**（`user_initiated_test`）。
- `changed_by`：触发该事件的 PIN 码（如适用）。
- `info`：以更详细方式描述事件的人类可读字符串。
- `sensor_name`：触发该事件的传感器（如适用）。
- `sensor_serial`：触发该事件的传感器的序列号（如适用）。
- `sensor_type`：触发该事件的传感器的类型（如适用）。

### 自动化示例：检测秘密警报事件

Home Assistant 已经使用 SimpliSafe 秘密警报作为触发器来开启二进制传感器。但是，如果您想手动监听这些事件，或者调整此示例以监听其他类型的系统事件，可以执行以下操作：

1. 在 SimpliSafe 应用中为该设备启用秘密警报。
2. 记下该设备的序列号。
    - 您可以在设置警报的页面左上角看到它。
3. 在您的系统事件实体上使用 **Event received** 触发器，并添加一个条件来匹配传感器序列号：

  ```yaml
  triggers:
    - trigger: event.received
      target:
        entity_id: event.YOUR_SYSTEM_EVENTS_ENTITY
      options:
        event_type:
          - secret_alert_triggered
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.sensor_serial == 'abc123xyz' }}"
  ```


## 摄像头事件

每个受支持的 SimpliSafe 摄像头（报告 `camera_motion_detected`）和门铃（报告 `doorbell_detected`）也提供自己的事件 {% term entity %}。

### 自动化示例：门铃通知

{% example %}
automation: |
  - alias: "Notify me when the doorbell rings"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.YOUR_DOORBELL
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.YOUR_PHONE
        data:
          message: "Someone is at the front door."
{% endexample %}


## `SIMPLISAFE_NOTIFICATION` 事件

`SIMPLISAFE_NOTIFICATION` 事件代表会出现在 SimpliSafe 网页和移动应用消息部分中的系统通知。收到时，它们会附带包含以下键的事件数据：

- `category`：通知类别（例如 `error`）
- `code`：该通知的 SimpliSafe 代码
- `message`：通知的实际文本
- `timestamp`：通知的 UTC 时间戳

请注意，当 Home Assistant 重启时，对于 SimpliSafe 网页和移动应用中仍处于活动状态的任何通知，`SIMPLISAFE_NOTIFICATION` 事件将再次触发。为避免这种情况，可以 (a) 在网页/移动应用中清除它们，或者 (b) 使用警报控制面板提供的 `clear_notifications` 按钮。

## 移除集成

SimpliSafe 集成遵循标准的集成移除流程——无需额外的步骤。

{% include integrations/remove_device_service.md %}
