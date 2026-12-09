---
title: "电池电量不再低"
trigger: battery.no_longer_low
domain: battery
description: "在一个或多个电池传感器停止报告电池电量低之后触发。"
related_triggers:
  - battery.became_low
---

当电池传感器停止报告电池电量低时，**电池电量不再低**触发器就会触发。这种情况发生在更换电池之后，或者对于可充电设备，当电池充电回升到低电量阈值以上时。

使用**电池电量不再低**来确认设备在维护后已可再次使用、恢复在低电量状态下暂停的自动化，或记录设备电池恢复到健康水平的时间。

要查看所有电池{% term entities %}的状态概览，请打开{% my maintenance title="**维护**仪表盘" %}。该仪表盘可让您快速查看哪些电池需要更换。

{% include triggers/ui_header.md %}

要在自动化中使用**电池电量不再低**：

1. 前往{% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的电池供电设备所在的区域（例如走廊或花园）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**电池电量不再低**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，输入传感器必须保持报告正常电池水平多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个电池传感器作为目标时，控制触发器何时触发：

    - **每个**（默认）：每当任何目标传感器停止报告电池电量低时触发。
    - **第一个**：仅当第一个目标传感器停止报告电池电量低时触发。
    - **全部**：仅在所有目标传感器都停止报告电池电量低之后触发。
  required: false
  default: Each
For at least:
  description: 传感器必须保持报告正常电池水平多长时间后触发器才会触发。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**电池电量不再低**被称为 `battery.no_longer_low`。一个基本示例如下：

{% example %}
trigger: |
  trigger: battery.no_longer_low
  target:
    entity_id: binary_sensor.front_door_lock_battery
{% endexample %}

这会在 `binary_sensor.front_door_lock_battery` 停止报告电池电量低的瞬间触发。

要监控房间内的所有电池传感器，并在其中任何一个恢复正常水平时触发：

{% example %}
trigger: |
  trigger: battery.no_longer_low
  target:
    area_id: living_room
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个电池传感器作为目标时，控制触发器何时触发：

    - `each`：每当任何目标传感器停止报告电池电量低时触发。
    - `first`：仅当第一个目标传感器停止报告电池电量低时触发。
    - `all`：仅在所有目标传感器都停止报告电池电量低之后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须保持报告正常电池水平多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="low battery sensor" example="binary_sensor.phone_battery_low" %}

{% include triggers/behavior.md %}

## 良好实践

- 使用带有电池设备类别的二进制传感器实体。
- 何为"低"取决于设备及其集成。电池二进制传感器由设备或其集成控制，而不是由 Home Assistant 控制。
- 对于电池百分比传感器，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。
- 将此触发器与[电池电量变为低](/home-assistant/triggers/battery.became_low/)结合使用，可构建完整的低电量工作流程：在设备电量变低时发出警报，并在恢复正常时进行确认或记录。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：记录设备电池恢复健康的时间

更换电池或为设备充电后，了解传感器已恢复正常会很有用。当前门锁电池停止报告电量低时，此自动化会发送通知，确认更换成功。

- **触发器**：电池电量不再低
  - **目标**：前门锁电池实体
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a battery recovery notification" %}

{% example %}
automation: |
  alias: "Notify when front door lock battery is no longer low"
  triggers:
    - trigger: battery.no_longer_low
      target:
        entity_id: binary_sensor.front_door_lock_battery
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Front door lock battery is no longer low. Good to go."
{% endexample %}

{% enddetails %}
