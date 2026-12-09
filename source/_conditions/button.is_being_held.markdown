---
title: "按钮正被按住"
condition: button.is_being_held
domain: button
description: "测试一个或多个按钮是否正被按住。"
---

**按钮正被按住**条件在按钮被按住时通过。它会检查具有按钮设备类别的事件实体（[event entities](/home-assistant/integrations/event/)），例如遥控器或墙壁开关上的按钮。用它来检查在其他事情发生时某个按钮是否被按住。例如，你可以为按钮赋予第二个功能，使其仅在你按住另一个按钮时运行。

从按钮报告**长按开始**（`long_press_start`）事件的那一刻起，直到它报告任何其他事件（例如**长按结束**（`long_press_end`）或集成特有的事件类型）为止，按钮都算作被按住。按住状态也会在开始 30 秒后结束，即使按钮仍被按住。

{% include conditions/ui_header.md %}

要在自动化中使用**按钮正被按住**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**若同时满足（And if）**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择你要检查的按钮事件实体。你也可以选择设备、区域、楼层或标签。
5. 从为该目标显示的条件中，选择**按钮正被按住**。
6. 在**条件通过条件（Condition passes if）**下（参见[多个目标时的行为](#behavior-with-multiple-targets)），选择**任一**或**全部**，以控制选中多个按钮时检查的行为方式。
7. 在**至少持续**下，设置条件通过前按钮必须已按住的时长。该时长必须小于 30 秒。将其保留为零，即可在按钮被按住时立即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当选中多个按钮时，控制结果如何合并。选择 **任一** 会在至少一个目标按钮被按住时通过，选择 **全部** 则仅当所有目标按钮都被按住时才通过。默认值为 **任一**。
For at least:
  description: 条件通过前按钮必须已按住的时长。计时从按钮最近一次 **长按开始** 开始计算，而不是从你按下按钮时算起。必须小于 30 秒。默认值为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `button.is_being_held`。基本示例如下：

{% example %}
condition: |
  condition: button.is_being_held
  target:
    entity_id: event.hallway_switch_button_1
{% endexample %}

当走廊开关的按钮 1 被按住时，此条件通过。

若仅希望在按钮已被按住一段时间后才通过，请在 `options` 下添加 `for`：

{% example %}
condition: |
  condition: button.is_being_held
  target:
    entity_id: event.hallway_switch_button_1
  options:
    for: "00:00:02"
{% endexample %}

当按钮 1 已被按住至少 2 秒时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当选中多个按钮时，控制结果如何合并。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前按钮必须已按住的时长。计时从按钮最近一次 `long_press_start` 开始计算，而不是从你按下按钮时算起。必须小于 30 秒。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="button event entity" example="event.hallway_switch_button_1" %}

{% include conditions/behavior.md %}

## 须知

- 此条件仅检查具有按钮设备类别的事件实体。按钮实体（域为 `button`）和[按钮辅助元素](/home-assistant/integrations/input_button/)无法被按住，因此会被跳过。具有其他设备类别的事件实体也会被跳过，即使你直接选中它们也是如此。
- 按钮必须同时支持**长按开始**和**长按结束**两种[事件类型](/home-assistant/integrations/event/#event-types)。仅在释放时才报告按住状态的按钮，或使用自身事件类型表示按住状态的按钮，始终会被跳过，即使你仍可将它们选为目标。要查看按钮支持哪些事件类型，请为其添加[收到事件](/home-assistant/triggers/event.received/)触发器，并打开**事件类型**列表。
{% include conditions/unavailable_targets.md entities="buttons" %}
- 因上述其他原因被跳过的实体的计数方式相同：如果所有目标实体都被跳过，**全部**通过，**任一**失败。
- 此条件依赖按钮在释放时进行报告。如果 Home Assistant 错过了释放，例如在你按住按钮期间重启了，条件会持续通过，直到按钮报告下一个事件，最长 30 秒。
- 在 Home Assistant 重启后，或某个被按住的按钮曾为 `unavailable` 后，**至少持续**和 30 秒限制会从 Home Assistant 重启或按钮恢复的时间开始计算，而不是从按住的开始时间算起。
- 要在按钮被按住时启动自动化，请使用[按钮被按住](/home-assistant/triggers/button.held/)触发器。要对短按做出反应，请使用[按钮被按下](/home-assistant/triggers/button.pressed/)触发器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在按住另一个按钮时赋予按钮第二个功能

使用此自动化可为墙壁开关的按钮赋予第二个功能。按下走廊开关的按钮 2 会打开走廊灯。如果在按住按钮 1 的同时按下它，则会打开一层的所有灯。按住按钮 1 直到开关报告长按，然后按下按钮 2。这需要按钮 1 同时报告**长按开始**和**长按结束**，并且需要一个在按住一个按钮时能报告另一个按钮按下的开关。

- **触发器**：按钮被按下
  - **目标**：走廊开关按钮 2（`event.hallway_switch_button_2`）
- **动作**：如果-那么
  - **如果**：按钮正被按住
    - **目标**：走廊开关按钮 1（`event.hallway_switch_button_1`）
  - **那么**：打开灯
    - **目标**：一层
  - **否则**：打开灯
    - **目标**：走廊灯（`light.hallway`）

{% details "第二个按钮功能的 YAML 示例" %}

{% example %}
automation: |
  alias: "Hallway switch button 2, with a second function while button 1 is held"
  triggers:
    - trigger: button.pressed
      target:
        entity_id: event.hallway_switch_button_2
  actions:
    - if:
        - condition: button.is_being_held
          target:
            entity_id: event.hallway_switch_button_1
      then:
        - action: light.turn_on
          target:
            floor_id: ground_floor
      else:
        - action: light.turn_on
          target:
            entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：同时按住两个按钮时关闭灯光

使用此自动化，在同时按住走廊开关的两个按钮时关闭一层的所有灯。只按住一个按钮不会做任何事。任一按钮被按住时触发器都会触发，而条件仅在两个按钮都被按住时才通过。这需要按钮同时报告**长按开始**和**长按结束**，并且需要一个能分别报告每个按钮的开关。

每个按钮都有各自的条件。如果你改为对两个按钮使用单个条件并将**条件通过条件**设为**全部**，被跳过的按钮会被排除在检查之外。例如，如果按钮 2 为 `unavailable`，或尚未报告任何事件，那么仅按住按钮 1 也会关闭灯光。

- **触发器**：按钮被按住
  - **目标**：走廊开关按钮 1（`event.hallway_switch_button_1`）和走廊开关按钮 2（`event.hallway_switch_button_2`）
- **条件**：按钮正被按住
  - **目标**：走廊开关按钮 1
- **条件**：按钮正被按住
  - **目标**：走廊开关按钮 2
- **动作**：关闭灯
  - **目标**：一层

{% details "按住两个按钮关闭灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the ground floor lights when both hallway switch buttons are held"
  triggers:
    - trigger: button.held
      target:
        entity_id:
          - event.hallway_switch_button_1
          - event.hallway_switch_button_2
  conditions:
    - condition: button.is_being_held
      target:
        entity_id: event.hallway_switch_button_1
    - condition: button.is_being_held
      target:
        entity_id: event.hallway_switch_button_2
  actions:
    - action: light.turn_off
      target:
        floor_id: ground_floor
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
