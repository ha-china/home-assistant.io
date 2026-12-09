---
title: "车库门已关闭"
trigger: garage_door.closed
domain: garage_door
description: "当一个或多个车库门关闭时触发。"
related_triggers:
  - garage_door.opened
---

**车库门已关闭**触发器在目标车库门变为关闭状态时触发。当你希望自动化在继续执行之前等待车库门完成关闭时，可以使用它。

此触发器适用于停车后关灯、车库关闭后恢复安防例程，以及确认关闭周期已完成等场景。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Garage door closed**。
5. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择车库门所在的区域，例如车库或车道。你也可以选择楼层、设备、特定实体或标签。
6. 在 **Trigger when** 下（参见[行为（Behavior）](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，输入车库门必须保持关闭多长时间后触发器才会触发。保持为零则立即触发。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个车库门时，控制触发器何时触发。选择 **Each** 表示每次任一目标车库门关闭时都触发，**First** 表示仅在第一个目标车库门关闭时触发，**All** 表示仅在所有目标车库门都关闭后才触发。默认为 **Each**。
  required: false
For at least:
  description: 车库门必须保持关闭多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `garage_door.closed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: garage_door.closed
  target:
    entity_id: cover.garage_door
{% endexample %}

当 `cover.garage_door` 关闭时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个车库门时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    车库门必须保持关闭多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长（Durations in automations and scripts）](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="garage door sensor or motorized garage door" example="cover.garage_door" %}

{% include triggers/behavior.md %}

## 良好实践

- 使用带有车库门（garage door）设备类的车库门接触传感器，或带有车库门（garage）设备类的车库门卷帘。
- 如果实体从**不可用（Unavailable）**或**未知（Unknown）**状态恢复，该恢复不计为车库门关闭。
- **For at least** 选项仅在车库门在你设置的整个时间段内保持关闭时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：车库门关闭 2 分钟后关闭车库灯

卸完车上的物品后，此自动化会给你留出一点时间走进屋内，然后关闭车库灯。

- **触发器**：车库门已关闭
  - **目标**：车库门
  - **For at least**：00:02:00
- **动作**：关闭灯

{% details "关闭车库灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the garage lights after the garage door has been closed for 2 minutes"
  triggers:
    - trigger: garage_door.closed
      target:
        entity_id: cover.garage_door
      options:
        for: "00:02:00"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.garage_lights
{% endexample %}

{% enddetails %}

### 自动化：车库门关闭后锁上内部入口门锁

如果你把车库作为主要入口，此自动化可以在车库门完成关闭后锁上内部入口门。

- **触发器**：车库门已关闭
  - **目标**：车库门
- **动作**：上锁门锁

{% details "锁上内部入口门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the interior entry door after the garage door closes"
  triggers:
    - trigger: garage_door.closed
      target:
        entity_id: binary_sensor.garage_door_contact
  actions:
    - action: lock.lock
      target:
        entity_id: lock.garage_entry_door
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
