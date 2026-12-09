---
title: "按钮按下"
trigger: button.pressed
domain: button
description: "当一个或多个按钮被按下时触发。"
related_triggers:
  - button.held
  - button.hold_ended
  - event.received
---

当你希望每次按钮被按下时都运行一个自动化，可以使用此触发器。它适用于由你的设备和集成提供的按钮{% term entities %}、你自己创建的[按钮辅助元素](/home-assistant/integrations/input_button/)，以及具有按钮设备类别的[事件实体](/home-assistant/integrations/event/)，例如遥控器或墙壁开关上的按钮。当按钮在设备上启动一个任务，而你还希望 Home Assistant 执行后续动作时，或者当你想通过仪表盘上的按钮或物理按钮启动自动化时，这会非常有用。

如果按钮支持上报，你还可以让触发器对双击、三击或四击做出反应，而不是单击。这对于给一个按钮赋予多种功能很有用，例如单击打开一盏灯，双击关闭房间里的所有灯。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择你要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你要监控的按钮实体、按钮辅助元素或按钮事件实体。你也可以选择一个区域、楼层、设备或标签。
5. 在为该目标显示的触发器中，选择 **按钮按下**。
6. 在 **按下次数** 下，保持 **单击** 以对单次按下做出反应，或选择 **双击**、**三击** 或 **四击**，仅在按钮被快速连续按下相应次数时做出反应。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Number of presses:
  description: |
    按钮被快速连续按下的次数：

    - **单击**：按钮被按下一次时。这是默认值。
    - **双击**、**三击** 或 **四击**：仅在按钮被快速连续按下相应次数时。只有上报 **多次按压** 的按钮事件实体支持此功能。其他实体永远不会启动自动化。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `button.pressed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: button.pressed
  target:
    entity_id: button.air_purifier_reset_filter
{% endexample %}

每次按下 `button.air_purifier_reset_filter` 时都会触发。

要仅在按钮被快速连续按下两次时触发，请添加 `press_count` 选项：

{% example %}
trigger: |
  trigger: button.pressed
  target:
    entity_id: event.living_room_remote_button
  options:
    press_count: 2
{% endexample %}

### YAML 中的选项

{% options_yaml %}
press_count:
  description: >
    按钮被快速连续按下的次数。必须为 `1` 或更大。单次按下使用 `1`。当数字大于 `1` 时，触发器仅对上报 **多次按压** 的按钮事件实体做出反应，且仅当它们上报的按压次数匹配时。其他实体永远不会启动自动化。与 UI 中最多支持 **四击** 不同，你可以使用按钮上报的任何更大的次数。
  required: false
  type: integer
  default: 1
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="button, button helper, or button event entity" example="button.restart_router" %}

## 值得了解

- 此触发器适用于由你的设备和集成提供的按钮实体（域 `button`）、你自己创建的[按钮辅助元素](/home-assistant/integrations/input_button/)（域 `input_button`），以及具有按钮设备类别的事件实体（域 `event`）。
- 对于按钮实体和按钮辅助元素，当 Home Assistant 检测到来自该实体的按钮按下时，此触发器会触发。
- 当 **按下次数** 设置为 **单击** 时，此触发器仅对按钮事件实体的一种[事件类型](/home-assistant/integrations/event/#event-types)做出反应，因此按钮的一次按下只会启动自动化一次。它使用该实体支持的以下事件类型中的第一种：
  1. **单击**（`single_press`）
  2. **按压结束**（`press_end`），当按钮被释放时
  3. **按压开始**（`press_start`），当按钮被按下时
- 当 **按下次数** 设置为 **双击** 或更多时，此触发器仅对 **多次按压**（`multi_press`）事件类型做出反应，且仅当按钮上报的按压次数匹配时。要查看按钮支持哪些事件类型，请为其添加一个[事件接收](/home-assistant/triggers/event.received/)触发器，然后打开 **事件类型** 列表。
- 同时上报 **单击** 和 **多次按压** 的按钮会在一次按下后短暂等待，以查看是否有更多按压跟随，如果没有，才上报 **单击**。因此，设置为 **单击** 的自动化会在短暂延迟后启动，而该按钮的双击永远不会启动它。
- 有些按钮会分别上报每次按压，且不上报 **多次按压**。对于这些按钮，双击会启动设置为 **单击** 的自动化两次，而设置为 **双击** 的自动化永远不会启动。如果按钮将其双击上报为另一种事件类型，请使用[事件接收](/home-assistant/triggers/event.received/)触发器对其做出反应。
- 按钮实体和按钮辅助元素仅支持 **单击**。对于任何其他按压次数，它们永远不会启动自动化。
- 其他事件类型，例如 **长按开始** 或 **长按结束**，不会启动自动化。要对按钮被按住做出反应，请使用[按钮按住](/home-assistant/triggers/button.held/)触发器。要对按住后的释放做出反应，请使用[按钮按住结束](/home-assistant/triggers/button.hold_ended/)触发器。要对其他事件类型做出反应，请改用[事件接收](/home-assistant/triggers/event.received/)触发器。
- 当 **按下次数** 设置为 **单击** 时，如果按钮支持 **按压开始** 但既不支持 **单击** 也不支持 **按压结束**，那么当你开始按住按钮时，此触发器也会触发。如果你还为同一个按钮使用[按钮按住](/home-assistant/triggers/button.held/)触发器，那么当你按住它时，两个触发器都会触发。
- 具有其他设备类别的事件实体会被跳过，即使你直接选择它们。
- 不支持所选按压次数的实体永远不会启动自动化。这包括当 **按下次数** 设置为 **单击** 时，不支持 **单击**、**按压结束** 或 **按压开始** 中任何一种的按钮事件实体。它收到的每次按压或事件都会记录一条 **未触发** 的跟踪记录。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/#how-many-traces-are-kept)。如果按钮支持 **多次按压** 但上报了不同的按压次数，自动化不会启动，也不会记录跟踪记录。
- 变为 `unavailable` 或 `unknown` 的状态变化不计为按钮按下。
- 如果你只需要从自动化中按下按钮，请改用相关的[**按下按钮**](/home-assistant/actions/button.press/)动作。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当滤芯重置按钮被按下时发送通知

使用此自动化来记录维护按钮被按下的时间。

- **触发器**：按钮按下
  - **目标**：空气净化器滤芯重置按钮
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a filter reset button notification" %}

{% example %}
automation: |
  - alias: "Notify when the filter reset button is pressed"
    triggers:
      - trigger: button.pressed
        target:
          entity_id: button.air_purifier_reset_filter
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "The air purifier filter reset button was pressed."
{% endexample %}

{% enddetails %}

### 自动化：当识别按钮被按下时打开一盏灯

当某个按钮帮助你定位设备，而你希望附近的一盏灯同时打开时，可以使用此自动化。

- **触发器**：按钮按下
  - **目标**：前门摄像头识别按钮
- **动作**：打开灯

{% details "YAML example for turning on a light from an identify button" %}

{% example %}
automation: |
  - alias: "Turn on the porch light when the camera identify button is pressed"
    triggers:
      - trigger: button.pressed
        target:
          entity_id: button.front_door_camera_identify
    actions:
      - action: light.turn_on
        target:
          entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
