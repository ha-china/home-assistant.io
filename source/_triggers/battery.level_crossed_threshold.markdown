---
title: "电池电量越过阈值"
trigger: battery.level_crossed_threshold
domain: battery
description: "在一个或多个电池电量读数越过阈值后触发。"
related_triggers:
  - battery.level_changed
---

**电池电量越过阈值**（Battery level crossed threshold）触发器在电池电量越过您定义的区域时触发。烟雾探测器在使用数周后电量跌破 15%、扫地机器人返回充电座后电量升到 80% 以上、读数进入健康的电量范围，或读数脱离安全区域，这些情况都支持。

使用**电池电量越过阈值**可以在关键设备电量不足时自动发出警报、在设备充电完成时进行确认，或在电池供电的传感器电量足以可靠工作之前暂停自动化。

当您以多个实体为目标时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

{% include triggers/ui_header.md %}

要在自动化中使用**电池电量越过阈值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择您的电池供电设备所在的区域（例如客厅或花园）。您也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**电池电量越过阈值**。
6. 在**阈值类型**（Threshold type）下，配置读数必须进入才能触发触发器的区域：
   - 选择**高于**（Above）或**低于**（Below）并输入一个值，在读数越过该水平时触发。
   - 选择**在范围内**（In range）并输入下限和上限，在读数从外部进入该范围时触发。
   - 选择**在范围外**（Outside range）并输入下限和上限，在读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，您可以输入固定百分比（0–100%）、选择一个传感器实体，或选择一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。如果您还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**触发时机**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择**每个**（Each）、**第一个**（First）或**全部**（All），以控制以多个实体为目标时触发器的行为。
8. 在**至少持续**（For at least）下，设置读数必须超过阈值多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制读数必须进入才能触发触发器的区域：

    - **高于**（Above）或**低于**（Below）：输入一个值，在读数越过该水平时触发。
    - **在范围内**（In range）：输入下限和上限，在读数从外部进入该范围时触发。
    - **在范围外**（Outside range）：输入下限和上限，在读数离开该范围（越过任一边界）时触发。

    对于每种模式，您可以输入固定百分比（0–100%）、引用一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体。
Trigger when:
  description: |
    当以多个实体为目标时，控制触发器何时触发：

    - **每个**（Each）：任何目标实体每次越过阈值时都触发。
    - **第一个**（First）：仅在第一次越过时触发。
    - **全部**（All）：仅在所有目标实体都越过阈值后触发。

    这对应于 YAML 中的 `behavior` 字段。默认为**每个**（Each）。
  required: false
  default: Each
For at least:
  description: 读数必须超过阈值多长时间后触发器才触发。有助于避免因短暂波动而触发。例如，设置为 `0:30:00` 表示仅在读数超过阈值持续 30 分钟后才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**电池电量越过阈值**写作 `battery.level_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: battery.level_crossed_threshold
  target:
    entity_id: sensor.hallway_motion_sensor_battery
  options:
    threshold:
      type: below
      value:
        number: 15
{% endexample %}

只要走廊运动传感器电池跌破 15%，就会触发。

要在设备充电回到安全范围时触发：

{% example %}
trigger: |
  trigger: battery.level_crossed_threshold
  target:
    entity_id:
      - sensor.hallway_motion_sensor_battery
      - sensor.bedroom_smoke_detector_battery
  options:
    threshold:
      type: between
      value_min:
        number: 20
      value_max:
        number: 100
    behavior: all
{% endexample %}

当两个传感器都充电回到 20% 到 100% 的范围后触发一次。该范围包含两个边界。

要使用数字辅助元素作为可动态调整的阈值而无需编辑自动化：

{% example %}
trigger: |
  trigger: battery.level_crossed_threshold
  target:
    label_id: critical_sensors
  options:
    threshold:
      type: above
      value:
        entity: input_number.battery_replacement_threshold
    behavior: first
{% endexample %}

当第一个带有 `critical_sensors` 标签的传感器越过数字辅助元素的阈值时触发。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义读数必须进入才能触发触发器的区域。将 `type` 设置为以下之一：

    - `above` 或 `below`：提供 `value`，其中包含 `number` 键或 `entity` 键。
    - `between` 或 `outside`：提供 `value_min` 和 `value_max`，每个都包含 `number` 键或 `entity` 键。

    例如：

    ```yaml
    threshold:
      type: below
      value:
        number: 20
    ```
  required: true
  type: map
behavior:
  description: |
    当以多个实体为目标时，控制触发器何时触发。接受：

    - `each`：任何目标实体每次越过阈值时都触发。
    - `first`：仅在第一次越过时触发。
    - `all`：仅在所有目标实体都越过阈值后触发。
  required: false
  type: string
  default: each
for:
  description: |
    读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:30:00` 表示仅在读数超过阈值持续 30 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="battery level sensor" example="sensor.phone_battery" %}

{% include triggers/behavior.md %}

## 良好实践

- 使用带有电池设备类别的传感器。
- 如果您使用实体作为阈值，其实体单位必须是 `%`。如果单位不同或没有单位，触发器不会响应。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。
- **在范围内**（`between`）在读数从边界外移动到边界内时触发。**在范围外**（`outside`）在读数从边界内移动越过任一边界时触发。
- 如果您还想对两次越过之间的较小波动做出反应，可以将此触发器与[电池电量变化](/home-assistant/triggers/battery.level_changed/)触发器配合使用。
- 将此触发器与电池电量条件配合使用，以再次确认最终状态。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：烟雾探测器电池电量不足时发送紧急警报

烟雾探测器电池悄然失效是一种安全风险。此自动化会在家中任何烟雾探测器电量跌破 15% 的那一刻发送通知，让您在最关键的时刻到来之前有时间更换电池。

- **触发器**：电池电量越过阈值
  - **目标**：所有烟雾探测器实体（按标签）
  - **阈值类型**：低于 15%
  - **触发时机**：每个
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "烟雾探测器电池警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when smoke detector battery is critical"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        label_id: smoke_detectors
      options:
        threshold:
          type: below
          value:
            number: 15
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A smoke detector battery is below 15%. Replace it immediately."
{% endexample %}

{% enddetails %}

### 自动化：扫地机器人充满电时进行确认

扫地机器人充电需要一段时间。此自动化会在扫地机器人电量保持在 95% 以上至少 10 分钟后发送通知，这样您就知道它真正准备好了，而不只是短暂达到峰值。

- **触发器**：电池电量越过阈值
  - **目标**：扫地机器人电池实体
  - **阈值类型**：高于 95%
  - **触发时机**：每个
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "扫地机器人充满电通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when robot vacuum is fully charged"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        entity_id: sensor.robot_vacuum_battery
      options:
        threshold:
          type: above
          value:
            number: 95
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The robot vacuum is fully charged and ready to go."
{% endexample %}

{% enddetails %}

### 自动化：越过可调阈值时发出警报

使用数字辅助元素，这样您就可以从用户界面更改警报阈值，而无需编辑自动化。

- **触发器**：电池电量越过阈值
  - **目标**：花园摄像头电池实体
  - **阈值类型**：低于（实体：低电量阈值辅助元素）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "使用数字辅助元素作为阈值的 YAML 示例" %}

{% example %}
automation: |
  alias: "Garden camera low battery alert"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        entity_id: sensor.garden_camera_battery
      options:
        threshold:
          type: below
          value:
            entity: input_number.low_battery_alert_threshold
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Garden camera battery is below the configured alert level."
{% endexample %}

{% enddetails %}
