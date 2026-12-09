---
title: "恒温器已开启"
trigger: climate.turned_on
domain: climate
description: "当一个或多个恒温器开启时触发，无论其模式如何。"
related_triggers:
  - climate.turned_off
  - climate.hvac_mode_changed
---

**恒温器已开启**触发器在一个气候（climate）{% term entity %}开启并进入任何运行模式（如**制热**、**制冷**或**自动**）后触发。气候实体包括恒温器、空调、热泵和蒸发式冷气机。该触发器不关心设备切换到哪种具体模式，只检查它是否从**关闭**转换到任何活动模式。当你想要在气候实体变为活动状态时立即做出反应，无论它是在制热、制冷还是处于其他模式，都可以使用此触发器。

注意：用户界面将此触发器标记为"恒温器"，但它适用于所有气候实体。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器已开启**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的恒温器所在的区域（如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器已开启**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个恒温器时触发器的行为。
7. 在**至少持续**下，设置恒温器必须保持开启多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - **每个**（默认）：任何一个目标恒温器开启时都会触发。
    - **第一个**：仅当一组中的第一个开启时触发。
    - **全部**：仅在所有目标恒温器都开启后触发。
  required: false
For at least:
  description: 恒温器必须保持开启多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器已开启**被称为 `climate.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.turned_on
  target:
    entity_id: climate.living_room
{% endexample %}

每当 `climate.living_room` 从关闭转换到任何活动模式时，都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - `each`（默认）：任何一个目标恒温器开启时都会触发。
    - `first`：仅当第一个恒温器开启时触发。
    - `all`：仅在所有目标恒温器都开启后触发。
  required: false
  type: string
  default: each
for:
  description: |
    恒温器必须保持开启多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在恒温器保持开启 10 秒后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 当设备从**关闭**转换到任何运行模式（**制热**、**制冷**、**自动**、**除湿**、**仅送风**或**制热/制冷**）时，此触发器会触发。
- 在活动模式之间切换时，此触发器不会触发。例如，从**制热**切换到**制冷**不会触发此触发器。
- 要对特定模式变化或设备在模式之间切换做出反应，请改用**恒温器模式已更改**。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当第一台蒸发式冷气机启动时打开风扇

当多台蒸发式冷气机中的第一台开启并保持开启 10 秒后，以低速启动吊扇，以帮助将冷气更均匀地分布到整个房间。短暂的延迟确保冷气机已完全启动，而仅在第一台启动时触发可避免风扇多次启动。

- **触发器**：恒温器已开启
  - **目标**：多台蒸发式冷气机
  - **触发条件**：第一个
  - **至少持续**：10 秒
- **动作**：打开风扇

{% details "YAML example for running fans when first cooler starts" %}

{% example %}
automation: |
  alias: "Start fan when first cooler turns on"
  triggers:
    - trigger: climate.turned_on
      target:
        entity_id:
          - climate.bedroom_evaporative_cooler
          - climate.living_room_evaporative_cooler
      options:
        behavior: first
        for: "00:00:10"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_ceiling
      data:
        percentage: 30
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
