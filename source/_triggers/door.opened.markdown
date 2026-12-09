---
title: "门已打开"
trigger: door.opened
domain: door
description: "当一个或多个门打开时触发。"
related_triggers:
  - door.closed
---

**门已打开**触发器会在目标门变为打开状态时作出反应。当你希望 Home Assistant 在有人打开前门、露台门或后门的那一刻作出响应时，可以使用它。

此触发器适用于入口照明、到家通知、安全检查，以及应在房间或建筑的进出状态发生变化时立即启动的自动化。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**门已打开**。
5. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择门所在的区域，例如玄关或走廊。你也可以选择楼层、设备、特定实体或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入门必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个门时，控制触发器何时触发。选择**每个**表示任一目标门打开时都触发，**第一个**表示仅在第一个目标门打开时触发，**全部**表示仅在所有目标门都打开后触发。默认为**每个**。
  required: false
For at least:
  description: 门必须保持打开多长时间后触发器才会触发。设为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `door.opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: door.opened
  target:
    entity_id: binary_sensor.front_door
{% endexample %}

当 `binary_sensor.front_door` 打开时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个门时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    门必须保持打开多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。所有可接受的格式请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="door sensor or motorized door" example="binary_sensor.front_door" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用门磁传感器或设备类为门（door）的门罩（cover）。
- 车库门有自己的触发器。要在车库门打开时作出反应，请使用[车库门已打开](/home-assistant/triggers/garage_door.opened/)。
- 如果实体从**不可用**或**未知**状态恢复，该恢复不算作门被打开。
- **至少持续**选项只有在门在你设置的整个时间段内保持打开时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：天黑后前门打开时打开入口灯

如果有人在日落后回家，此自动化会在前门打开时立即打开入口灯。它能在你正需要的地方提供照明，而不是让走廊一片漆黑。

- **触发器**：门已打开
- **目标**：前门传感器
- **动作**：打开灯

{% details "到家入口照明的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on entry light when front door opens after dark"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.front_door
  conditions:
    - condition: numeric_state
      entity_id: sun.sun
      attribute: elevation
      below: 0
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entryway
{% endexample %}

{% enddetails %}

### 自动化：离开家后后门打开时通知你

如果你离开家后后门打开了，你可能想立即知道。此自动化会等待 30 秒，然后发送通知，这样短暂的开合就不会造成不必要的提醒。

- **触发器**：门已打开
  - **目标**：后门
  - **至少持续**：00:00:30
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "离开家后后门警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when back door opens after leaving home"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.back_door
      options:
        for: "00:00:30"
  conditions:
    - condition: state
      entity_id: person.frenck
      state: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Back door opened"
        message: "The back door has been open for 30 seconds after you left home."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
