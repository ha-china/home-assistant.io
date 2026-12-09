---
title: "电池开始充电"
trigger: battery.started_charging
domain: battery
description: "当一个或多个电池开始充电时触发。"
related_triggers:
  - battery.stopped_charging
  - battery.level_changed
  - battery.level_crossed_threshold
---

**电池开始充电**触发器（trigger）在电池供电的设备从非充电状态转变为正在充电状态时触发。当设备连接到电源（例如充电器、底座或 USB 线）时，即开始充电。使用此触发器可以确认设备何时已插入电源、启动应在设备充电期间运行的自动化（automation），或随时间记录充电会话。

{% include triggers/ui_header.md %}

要在自动化中使用**电池开始充电**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择设备所在的区域（area）（例如卧室或办公室）。你也可以选择设备、特定实体（entity）或标签。
5. 从该目标显示的触发器中，选择**电池开始充电**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个设备作为目标时触发器的行为。
7. 在**至少持续**下，设置设备必须持续充电多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个设备作为目标时，控制触发器何时触发：

    - **每个**（默认）：任何目标设备开始充电时都会触发。
    - **第一个**：仅在第一台开始充电的设备上触发。
    - **全部**：仅在所有目标设备都开始充电后触发。
  required: false
  default: Each
For at least:
  description: 设备必须持续充电多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**电池开始充电**表示为 `battery.started_charging`。一个基本示例如下：

{% example %}
trigger: |
  trigger: battery.started_charging
  target:
    entity_id: binary_sensor.phone_battery_charging
{% endexample %}

每当 `binary_sensor.phone_battery_charging` 开始充电时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个设备作为目标时，控制触发器何时触发：

    - `each`（默认）：任何目标设备开始充电时都会触发。
    - `first`：仅在第一台开始充电的设备上触发。
    - `all`：仅在所有目标设备都开始充电后触发。
  required: false
  type: string
  default: each
for:
  description: |
    设备必须持续充电多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:01:00` 表示仅在设备已充电 1 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="battery charging sensor" example="binary_sensor.phone_charging" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用带有电池充电设备类别（device class）的二进制传感器（binary sensor）。
- **电池开始充电**仅在设备从非充电状态转变为正在充电状态时触发。如果设备在 Home Assistant 启动时已经在充电，则触发器不会触发。
- 要在设备停止充电时做出反应，请使用[电池停止充电](/home-assistant/triggers/battery.stopped_charging/)。
- 要在电池电量越过特定百分比时触发，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：手机开始充电时通知

当你晚上插上手机充电时，此自动化会在你入睡之前确认手机已连接电源。

- **触发器**：电池开始充电
  - **目标**：手机电池实体
  - **触发条件**：每个
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a charging confirmation notification" %}

{% example %}
automation: |
  alias: "Notify when phone starts charging"
  triggers:
    - trigger: battery.started_charging
      target:
        entity_id: binary_sensor.phone_battery_charging
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your phone is now charging."
{% endexample %}

{% enddetails %}
