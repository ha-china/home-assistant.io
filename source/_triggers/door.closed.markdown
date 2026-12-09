---
title: "门已关闭"
trigger: door.closed
domain: door
description: "在一扇或多扇门关闭时触发。"
related_triggers:
  - door.opened
---

**门已关闭**（Door closed）触发器在目标门变为关闭状态时触发。当你希望自动化仅在某扇门关上之后才运行时可以使用它，例如上锁、关灯或恢复其他例程。

此触发器对于需要等待明确结束状态的例程特别有用，例如电动门完成关闭过程，或后门完全关好后再上锁。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Door closed**。
5. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择门所在的区域，例如入口或走廊。你也可以选择楼层、设备、特定实体或标签。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，输入门必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多扇门时，控制触发器何时触发。选择 **Each** 表示任意一扇目标门关闭时都触发，**First** 表示仅在第一扇目标门关闭时触发，**All** 表示仅在所有目标门都关闭后触发。默认为 **Each**。
  required: false
For at least:
  description: 门必须保持关闭多长时间后触发器才触发。设为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `door.closed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: door.closed
  target:
    entity_id: binary_sensor.back_door
{% endexample %}

当 `binary_sensor.back_door` 关闭时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多扇门时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    门必须保持关闭多长时间后触发器才触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="door sensor or motorized door" example="binary_sensor.front_door" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用门磁传感器或设备类为门（door）的 cover 实体。
- 车库门有自己的触发器。要在车库门关闭时做出反应，请使用[车库门已关闭](/home-assistant/triggers/garage_door.closed/)。
- 如果实体从**不可用**（Unavailable）或**未知**（Unknown）状态恢复，该恢复不算作门关闭。
- **For at least** 选项仅在门在你设置的整个时间段内保持关闭时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：后门关闭 30 秒后上锁

此自动化会等待后门保持关闭 30 秒，然后将其上锁。这段短暂的延迟让你有时间进入屋内，而不会立即触发锁。

- **触发器**：门已关闭
- **目标**：后门传感器
- **For at least**：00:00:30
- **动作**：Lock lock

{% details "YAML example for locking the back door after it closes" %}

{% example %}
automation: |
  alias: "Lock back door after it closes"
  triggers:
    - trigger: door.closed
      target:
        entity_id: binary_sensor.back_door
      options:
        for: "00:00:30"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.back_door
{% endexample %}

{% enddetails %}

### 自动化：前门关闭后关闭走廊灯

如果你从前门搬东西进来时打开了附近的走廊灯，那么门再次关上后就没有理由让它一直亮着。此自动化会在前门保持关闭一分钟后关闭该灯。

- **触发器**：门已关闭
- **目标**：前门
- **For at least**：00:01:00
- **动作**：关闭灯

{% details "YAML example for turning off the hallway light" %}

{% example %}
automation: |
  alias: "Turn off hallway light after front door closes"
  triggers:
    - trigger: door.closed
      target:
        entity_id: binary_sensor.front_door
      options:
        for: "00:01:00"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
