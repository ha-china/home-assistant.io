---
description: 将 Abode 家庭安防集成到 Home Assistant 的说明。
ha_release: 0.52
ha_domain: abode
---

**Abode** {% term integration %} 允许您将 Abode 家庭安防系统集成到 Home Assistant 中，并使用其报警系统和传感器来触发自动化。

请访问 [Abode 网站](https://goabode.com/) 了解有关 Abode Security 的更多信息。

Home Assistant 目前支持以下 {% term device %} 类型：

- **报警控制面板**：报告当前报警状态，可用于布防和撤防系统。
- **二进制传感器**：报告 `Quick Actions`、`Door Contacts`、`Connectivity` {% term sensors %}（遥控器、键盘和状态指示器）、`Moisture` 传感器以及 `Motion` 或 `Occupancy` 传感器。
- **摄像头**：报告 `Camera` 设备，并会下载并显示最新拍摄的静态图像。可以使用 [`camera.turn_off`](/home-assistant/integrations/camera/#action-turn-off) 和 [`camera.turn_on`](/home-assistant/integrations/camera/#action-turn-on) {% term actions %} 来关闭和开启。
- **卷帘**：报告 `Secure Barriers`，可用于打开和关闭卷帘。
- **锁**：报告 `Door Locks`，可用于锁定和解锁门锁。
- **灯**：报告 `Dimmer` 灯，可用于调光或开关灯。
- **开关**：报告可开关的 `Power Switch` 和 `Water Valve` 设备。还报告在 Abode 系统中设置的 `Automations`，并允许您激活或停用它们。
- **传感器**：报告 `Temperature`、`Humidity` 和 `Light` 传感器。

{% include integrations/config_flow.md %}

## 事件

Abode 可以触发多个 {% term events %}。
它们归入以下事件：

- **abode_alarm**：当 Abode 触发报警事件时触发。包括烟雾、一氧化碳、紧急和防盗报警。
- **abode_alarm_end**：当 Abode 触发报警结束事件时触发。
- **abode_automation**：当 Abode 触发自动化时触发。
- **abode_panel_fault**：当 Abode 主机出现故障时触发。包括断电、电池电量低、防拆开关、轮询失败和信号干扰等事件。
- **abode_panel_restore**：当面板故障恢复时触发。
- **abode_disarm**：当报警撤防时触发。
- **abode_arm**：当报警布防（在家或离家）时触发。
- **abode_arm_fault**：当报警布防（在家或离家）且存在故障时触发。包括门窗未关、电池电量低、备用连接故障。存在故障时不会触发 abode_arm。
- **abode_test**：当传感器处于测试模式时触发。
- **abode_capture**：当捕获图像时触发。
- **abode_device**：当设备发生更改/添加/删除时触发。

所有 {% term events %} 都包含以下字段：

| 字段 | 描述 |
| ----- | ----------- |
| `device_id` | 事件的 Abode 设备 ID。 |
| `device_name` | 事件的 Abode 设备名称。 |
| `device_type` | 事件的 Abode 设备类型。 |
| `event_code` | 事件的事件代码。 |
| `event_name` | 事件的名称。 |
| `event_type` | 事件的类型。 |
| `event_utc` | 事件的 UTC 时间戳。 |
| `user_name` | 触发事件的 Abode 用户（如适用）。 |
| `app_type` | 触发事件的 Abode 应用（例如 Web 应用、iOS 应用等）。 |
| `event_by` | 触发事件的键盘用户。 |
| `date` | 事件的日期，格式为 `MM/DD/YYYY`。 |
| `time` | 事件的时间，格式为 `HH:MM AM`。 |

已知事件代码的唯一列表定义在
[events.csv](https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/helpers/events.csv)
中，推断出的事件组及其事件代码范围定义在
[timeline.py](https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/helpers/timeline.py) 中。

{% include integrations/actions.md %}
