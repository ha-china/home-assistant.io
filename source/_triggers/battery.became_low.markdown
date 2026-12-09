---
title: "电池电量变低"
trigger: battery.became_low
domain: battery
description: "在一个或多个电池传感器报告电池电量低后触发。"
related_triggers:
  - battery.no_longer_low
---

当电池传感器报告电池电量低时，**电池电量变低**触发器就会触发。

使用**电池电量变低**可以在设备离线之前发送警报、暂停依赖电池供电传感器的自动化，或者记录哪些设备需要关注。将其与区域或标签目标结合使用，可以同时监控一个房间或整个家中所有电池供电的设备。

要直观查看所有电池状态，请打开 {% my maintenance title="**维护**仪表盘" %}。

{% include triggers/ui_header.md %}

要在自动化中使用**电池电量变低**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择电池供电设备所在的区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**电池电量变低**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，输入传感器必须持续报告电池电量低多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个电池传感器作为目标时，控制触发器何时触发：

    - **每个**（默认）：任何目标传感器报告电池电量低时都会触发。
    - **第一个**：仅在第一个目标传感器报告电池电量低时触发。
    - **全部**：仅在所有目标传感器都报告电池电量低后才触发。
  required: false
  default: Each
For at least:
  description: 传感器必须持续报告电池电量低多长时间后触发器才会触发。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**电池电量变低**表示为 `battery.became_low`。一个基本示例如下：

{% example %}
trigger: |
  trigger: battery.became_low
  target:
    entity_id: binary_sensor.front_door_lock_battery
{% endexample %}

这会在 `binary_sensor.front_door_lock_battery` 报告电池电量低的那一刻触发。

要监控一个房间内的所有电池传感器，并且仅在该区域内的每个传感器都报告电池电量低后才触发：

{% example %}
trigger: |
  trigger: battery.became_low
  target:
    area_id: living_room
  options:
    behavior: all
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个电池传感器作为目标时，控制触发器何时触发：

    - `each`：任何目标传感器报告电池电量低时都会触发。
    - `first`：仅在第一个目标传感器报告电池电量低时触发。
    - `all`：仅在所有目标传感器都报告电池电量低后才触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须持续报告电池电量低多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="low battery sensor" example="binary_sensor.phone_battery_low" %}

{% include triggers/behavior.md %}

## 小贴士

- 使用带有电池设备类别的二进制传感器实体。
- 使用标签将不同区域中电池供电的设备分组，然后将该标签作为目标，即可通过单个自动化监控所有设备。
- 对于电池电量百分比传感器，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。
- 将此触发器与通知动作结合使用，可在任何传感器电量不足时立即在手机上收到推送通知。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当某个区域内的任何传感器电量不足时收到通知

位于信箱或花园棚屋等隐蔽位置的传感器可能会在你不注意时耗尽电池。此自动化会在你花园中的任何电池传感器报告电量低时立即发送通知，以便你在其停止响应之前更换电池。

- **触发器**：电池电量变低
  - **目标**：花园区域
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a low battery notification" %}

{% example %}
automation: |
  alias: "Notify when a garden sensor battery is low"
  triggers:
    - trigger: battery.became_low
      target:
        area_id: garden
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          {{ trigger.entity_id }} is reporting a low battery.
          Time to replace it.
{% endexample %}

{% enddetails %}
