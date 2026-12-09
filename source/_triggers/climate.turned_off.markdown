---
title: "温控器已关闭"
trigger: climate.turned_off
domain: climate
description: "当一个或多个温控器关闭时触发。"
related_triggers:
  - climate.turned_on
  - climate.hvac_mode_changed
---

**温控器已关闭**触发器（trigger）在一个气候（climate）{% term entity %}关闭后触发。气候实体包括温控器、空调、热泵和蒸发式冷气机。使用它可以在设备关闭的那一刻做出反应，无论是手动关闭、通过计划、通过{% term automation %}还是语音命令关闭的。

注意：界面将此触发器标记为"温控器"，但它适用于所有气候实体。

{% include triggers/ui_header.md %}

要在自动化中使用**温控器已关闭**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择温控器所在的区域（如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**温控器已关闭**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个温控器作为目标时触发器的行为。
7. 在**至少持续**下，设置温控器必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个温控器作为目标时，控制触发器何时触发：

    - **每个**（默认）：任何目标温控器关闭时都会触发。
    - **第一个**：仅当组中第一个温控器关闭时触发。
    - **全部**：仅在所有目标温控器都关闭后触发。
  required: false
For at least:
  description: 温控器必须保持关闭多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**温控器已关闭**被称为 `climate.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.turned_off
  target:
    entity_id: climate.living_room
{% endexample %}

每当 `climate.living_room` 转换为关闭状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个温控器作为目标时，控制触发器何时触发：

    - `each`（默认）：任何目标温控器关闭时都会触发。
    - `first`：仅当第一个温控器关闭时触发。
    - `all`：仅在所有目标温控器都关闭后触发。
  required: false
  type: string
  default: each
for:
  description: |
    温控器必须保持关闭多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 仅在温控器保持关闭 10 秒后触发，这有助于忽略意外切换或短暂断电。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 气候实体包括温控器、空调、热泵、蒸发式冷气机和其他 HVAC 设备。
- 此触发器在 HVAC 模式更改为**关闭**时触发。设备处于空闲状态时不触发（例如，温控器处于制热模式但未在主动加热时）。
- 使用此触发器可以在气候控制停止时关闭风扇或取暖器等辅助系统，以节省能源。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：所有温控器关闭时关闭风扇

当客厅区域的所有温控器关闭并保持关闭 5 分钟后，关闭吊扇以节省能源并减少噪音。延迟可防止风扇在短暂的手动调整期间关闭，而等待所有温控器关闭则确保完全关机。

- **触发器**：温控器已关闭
  - **目标**：客厅区域
  - **触发条件**：全部
  - **至少持续**：5 分钟
- **动作**：关闭风扇

{% details "YAML example for turning off fans when all thermostats stop" %}

{% example %}
automation: |
  alias: "Turn off fans when all thermostats off"
  triggers:
    - trigger: climate.turned_off
      target:
        area_id: living_room
      options:
        behavior: all
        for: "00:05:00"
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.living_room_ceiling
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
