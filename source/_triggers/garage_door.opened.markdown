---
title: "车库门已打开"
trigger: garage_door.opened
domain: garage_door
description: "当一个或多个车库门打开时触发。"
related_triggers:
  - garage_door.closed
---

**车库门已打开**触发器在目标车库门变为打开状态时触发。当你希望 Home Assistant 在车库门开始打开或被检测为打开时立即做出响应，可以使用此触发器。

此触发器适用于：到家时打开灯光、在无人在家时车库打开发送警报，以及启动依赖于车库通行权限的日常流程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Garage door opened**。
5. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择车库门所在的区域，例如车库或车道。你也可以选择楼层、设备、特定实体（entity）或标签。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，输入触发器触发前车库门必须保持打开的时长。保持为零则立即触发。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个车库门时，控制触发器何时触发。选择 **Each** 表示每次任一目标车库门打开时都触发，**First** 表示仅在第一个目标车库门打开时触发，**All** 表示仅在所有目标车库门都打开后才触发。默认为 **Each**。
  required: false
For at least:
  description: 触发器触发前车库门必须保持打开的时长。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `garage_door.opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: garage_door.opened
  target:
    entity_id: cover.garage_door
{% endexample %}

当 `cover.garage_door` 打开时触发。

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
    触发器触发前车库门必须保持打开的时长。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="garage door sensor or motorized garage door" example="cover.garage_door" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用带有车库门设备类别的车库门接触传感器，或带有车库设备类别的车库门卷帘（cover）。
- 如果实体从**不可用（Unavailable）**或**未知（Unknown）**状态恢复，该恢复不计为车库门打开。
- **For at least** 选项仅在车库门在你设置的整个时间段内保持打开时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：天黑后车库门打开时打开车库入口灯

如果你在日落后回家，此自动化会在车库门打开时立即打开车库入口附近的灯。

- **触发器**：车库门已打开
  - **目标**：车库门
- **动作**：打开灯

{% details "YAML example for turning on the garage entry light" %}

{% example %}
automation: |
  alias: "Turn on the garage entry light when the garage door opens after dark"
  triggers:
    - trigger: garage_door.opened
      target:
        entity_id: cover.garage_door
  conditions:
    - condition: numeric_state
      entity_id: sun.sun
      attribute: elevation
      below: 0
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garage_entry
{% endexample %}

{% enddetails %}

### 自动化：无人在家时车库门打开则通知你

如果所有人都离开后车库门打开，此自动化会立即发送通知，以便你查看发生了什么。

- **触发器**：车库门已打开
  - **目标**：车库门
- **条件**：数值状态
  - **实体**：Home 地理位置区域（zone）
  - **低于**：1
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for notifying you when the garage door opens away from home" %}

{% example %}
automation: |
  alias: "Notify if the garage door opens while nobody is home"
  triggers:
    - trigger: garage_door.opened
      target:
        entity_id: binary_sensor.garage_door_contact
  conditions:
    - condition: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Garage door opened"
        message: "The garage door opened while nobody was home."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
