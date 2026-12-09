---
title: "窗帘已打开"
trigger: cover.curtain_opened
domain: cover
description: "当一扇或多扇窗帘打开时触发。"
related_triggers:
  - cover.curtain_closed
---

当目标窗帘变为打开状态时，**窗帘已打开**触发器（trigger）会被触发。当你希望 Home Assistant 在窗帘一打开就立即做出反应时，可以使用它。

此触发器适用于照明、通知，以及需要在窗帘打开后立即运行的日常任务。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个已有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当...时** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **窗帘已打开**。
5. 选择你要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择窗帘所在的区域（area），例如客厅或卧室。你也可以选择楼层、设备、特定实体（entity）或标签（label）。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，输入窗帘必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多扇窗帘时，控制触发器何时触发。选择 **每个** 表示任意一扇目标窗帘打开时都会触发，**第一个** 表示仅在第一扇目标窗帘打开时触发，**全部** 表示仅在所有目标窗帘都打开后触发。默认值为 **每个**。
  required: false
For at least:
  description: 窗帘必须保持打开多长时间后触发器才会触发。默认值为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `cover.curtain_opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: cover.curtain_opened
  target:
    entity_id: cover.living_room_curtain
{% endexample %}

当 `cover.living_room_curtain` 变为打开状态时，此触发器会被触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多扇窗帘时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    窗帘必须保持打开多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="motorized curtain" example="cover.living_room_curtain" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用窗帘设备类（device class）的卷帘（cover）实体。
- 如果窗帘从 **不可用** 或 **未知** 状态恢复，该恢复不算作打开。
- **至少持续** 选项只有在窗帘在你设置的整个时间段内保持打开时，才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：日出后窗帘打开时关闭附近的灯

当房间内的日光足够时，此自动化会在窗帘打开后立即关闭附近的灯。

- **触发器**：窗帘已打开
  - **目标**：客厅窗帘
- **动作**：关闭灯
  - **目标**：客厅灯

{% details "窗帘打开时关闭附近灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the nearby light when the curtain opens"
  triggers:
    - trigger: cover.curtain_opened
      target:
        entity_id: cover.living_room_curtain
  conditions:
    - condition: sun
      after: sunrise
  actions:
    - action: light.turn_off
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

### 自动化：你不在家时窗帘打开则通知你

如果家中无人时窗帘状态发生变化，此自动化会发送通知，以便你确认这是否在预期之内。

- **触发器**：窗帘已打开
  - **目标**：客厅窗帘
  - **至少持续**：00:00:10
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "窗帘打开时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me if the curtain opens while I am away"
  triggers:
    - trigger: cover.curtain_opened
      target:
        entity_id: cover.living_room_curtain
      options:
        for: "00:00:10"
  conditions:
    - condition: state
      entity_id: person.morgan
      state: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Curtain changed"
        message: >
          The curtain opened while nobody was home.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
