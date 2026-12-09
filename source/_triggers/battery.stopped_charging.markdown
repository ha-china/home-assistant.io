---
title: "电池停止充电"
trigger: battery.stopped_charging
domain: battery
description: "当一个或多个电池供电的设备停止充电时触发。"
related_triggers:
  - battery.started_charging
  - battery.level_changed
  - battery.level_crossed_threshold
---

**电池停止充电**触发器在电池供电的设备从正在充电转变为未充电时触发。设备在拔下电源、从充电座上移开，或充满电后充电器切断供电时，即停止充电。使用此触发器可以检测设备意外断开、确认充电周期完成，或启动应在设备就绪后运行的自动化。

{% include triggers/ui_header.md %}

要在自动化中使用**电池停止充电**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择设备所在的区域（例如卧室或办公室）。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**电池停止充电**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制目标为多个设备时触发器的行为。
7. 在**至少持续**下，设置设备必须保持未充电状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个设备时，控制触发器何时触发：

    - **每个**（默认）：任何目标设备停止充电时都会触发。
    - **第一个**：仅在第一台停止充电的设备上触发。
    - **全部**：仅在所有目标设备都停止充电后触发。
  required: false
  default: Each
For at least:
  description: 设备必须保持未充电状态多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**电池停止充电**表示为 `battery.stopped_charging`。一个基本示例如下：

{% example %}
trigger: |
  trigger: battery.stopped_charging
  target:
    entity_id: binary_sensor.phone_battery_charging
{% endexample %}

每当 `binary_sensor.phone_battery_charging` 停止充电时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个设备时，控制触发器何时触发：

    - `each`（默认）：任何目标设备停止充电时都会触发。
    - `first`：仅在第一台停止充电的设备上触发。
    - `all`：仅在所有目标设备都停止充电后触发。
  required: false
  type: string
  default: each
for:
  description: |
    设备必须保持未充电状态多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:01:00` 仅在设备已停止充电 1 分钟后才触发。这有助于避免短暂中断造成的误触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="battery charging sensor" example="binary_sensor.phone_charging" %}

{% include triggers/behavior.md %}

## 良好实践

- 使用带有电池充电设备类别的二进制传感器（binary sensor）。
- **电池停止充电**在设备被拔下和自然充满电时都会触发。如果你只想在电池充满时做出反应，请将此触发器与检查电池电量的条件结合使用。
- 要在设备开始充电时做出反应，请使用[电池开始充电](/home-assistant/triggers/battery.started_charging/)。
- 要在电池电量越过特定百分比时触发，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：平板电脑充电完成时通知

当你的平板电脑在夜间完成充电周期后，此自动化会通知你可以拔下电源，这有助于避免设备连接时间超过必要时长。

- **触发器**：电池停止充电
  - **目标**：平板电脑电池实体
- **条件**：电池电量高于 95%
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a charge complete notification" %}

{% example %}
automation: |
  alias: "Notify when tablet has finished charging"
  triggers:
    - trigger: battery.stopped_charging
      target:
        entity_id: binary_sensor.tablet_battery_charging
  conditions:
    - condition: numeric_state
      entity_id: sensor.tablet_battery
      above: 95
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your tablet is fully charged and ready to unplug."
{% endexample %}

{% enddetails %}
