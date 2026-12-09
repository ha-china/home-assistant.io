---
title: "Move 效果"
action: lifx.effect_move
domain: lifx
description: "在多区域 LIFX 灯（如 LIFX Z、Lightstrip 或 Beam）上启动基于固件的 Move 效果。"
related_actions:
  - lifx.paint_theme
  - lifx.set_state
  - lifx.effect_colorloop
  - lifx.effect_stop
---

使用此动作在多区域 LIFX 灯上启动基于固件的 Move 效果。该效果会将灯上已有的颜色沿灯的长度方向滚动，因此非常适合用作电视后方、厨房台面下方或走廊沿线的氛围照明。

Move 效果在灯本身上运行，因此即使 Home Assistant 重启也会继续。由于灯是对其现有颜色进行动画处理，当所有区域都设置为相同颜色时，该效果将不可见。请通过选择一个主题，或先使用 [Paint theme](/home-assistant/actions/lifx.paint_theme/) 或 [Set state](/home-assistant/actions/lifx.set_state/) 设置颜色，为灯提供可移动的内容。要停止该效果，请使用 [Stop effect](/home-assistant/actions/lifx.effect_stop/)。

{% include actions/ui_header.md %}

要从自动化或脚本中启动 Move 效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Move effect**。
6. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您的 LIFX 灯所在的区域（例如客厅或卧室）。您也可以选择楼层、设备、特定实体或标签。
7. 设置 **速度** 和 **方向** 来控制动画。要在效果开始前为灯重新着色，请在 **主题** 中选择一个值。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Speed:
  description: 效果沿灯的长度方向移动一遍所需的时长（以秒为单位）。请选择 0.1 到 60 之间的值。默认为 3 秒。
  required: false
Direction:
  description: "颜色沿灯移动的方向。选择 `right` 或 `left`。默认为 `right`。"
  required: false
Theme:
  description: 在效果开始前设置到灯上的预定义颜色主题。留空则对灯当前已显示的颜色进行动画处理。
  required: false
Power on:
  description: 关闭此项可保持当前处于关闭状态的灯不被改动。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lifx.effect_move`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_move
  target:
    entity_id: light.living_room_strip
  data:
    speed: 5
    direction: left
{% endexample %}

这会将客厅灯带上已有的颜色向左滚动，一个完整周期需要五秒钟。

### YAML 中的选项

{% options_yaml %}
speed:
  description: 效果沿灯的长度方向移动一遍所需的时长（以秒为单位）。接受 0.1 到 60 之间的值，步长为 0.1。
  required: false
  type: float
  default: 3.0
direction:
  description: "颜色沿灯移动的方向。接受 `right` 或 `left`。"
  required: false
  type: string
  default: right
theme:
  description: 在效果开始前设置到灯上的预定义颜色主题。如果省略此项，灯将保持其当前已显示的颜色。
  required: false
  type: string
power_on:
  description: 设置为 false 可保持当前处于关闭状态的灯不被改动。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

## 可用主题

LIFX 集成页面的 [主题](/home-assistant/integrations/lifx/#themes) 部分按类别列出了所有主题，以及已重命名和已停用的主题及其替代主题。

{% include actions/targets.md domain="light" %}

## 注意事项

- 只有多区域灯才能运行 Move 效果，即 LIFX Z、Lightstrip、Beam、Neon、Outdoor Neon、String 和 Permanent Outdoor。如果您的目标还包含其他 LIFX 灯，这些灯将被跳过，而动作的其余部分仍会运行。
- 当您按实体指定灯的目标，而其中没有 LIFX 灯时，动作将失败并显示消息 "The targets of action lifx.effect_move include no LIFX light"。如果其中包含 LIFX 灯但没有多区域灯，则会失败并显示 "The targets of action lifx.effect_move include no LIFX multizone light"。当您改为指定区域、楼层、设备或标签时，无法运行该效果的灯将被忽略，且不会返回错误。
- **主题** 是可选的，如果您不选择，Home Assistant 不会应用任何主题，灯将保持其当前已显示的颜色。当您想要一个已知的起始状态时，请选择一个主题。
- 当灯上的所有区域颜色相同时，该效果不可见。请先使用 [Paint theme](/home-assistant/actions/lifx.paint_theme/) 或 [Set state](/home-assistant/actions/lifx.set_state/) 为灯提供多种颜色的组合，或在此动作中选择一个主题。
- 您可以在效果运行时更改颜色。动画将使用新颜色继续。
- **Power on** 默认开启，因此处于关闭状态的灯会在效果开始前被打开。
- 要停止动画，请使用 [Stop effect](/home-assistant/actions/lifx.effect_stop/)。
- 您也可以通过调用 [Turn on light](/home-assistant/actions/light.turn_on/) 并将 effect 设置为 `effect_move`，以默认选项启动此效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时启动移动灯光效果

当太阳落山时，在客厅灯带上营造夜晚氛围，让颜色缓缓向左漂移。

- **触发器**：日落
- **动作**：LIFX: Move effect
  - **目标**：客厅灯带（`light.living_room_strip`）
  - **速度**：`10` 秒
  - **主题**：Evening

{% example %}
automation: |
  alias: "Start the Move effect at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.effect_move
      target:
        entity_id: light.living_room_strip
      data:
        speed: 10
        theme: evening
{% endexample %}

### 自动化：用简短的灯光秀欢迎某人回家

当有人到家时，在走廊灯条上运行一段快速、多彩的动画两分钟，然后停止。

- **触发器**：状态改变
  - **实体**：Anne person
  - **到**：Home
- **动作**：LIFX: Move effect
  - **目标**：走廊灯条（`light.hallway_beam`）
- **动作**：LIFX: Stop effect
  - **目标**：走廊灯条（`light.hallway_beam`）

{% example %}
automation: |
  alias: "Welcome home light show"
  triggers:
    - trigger: state
      entity_id: person.anne
      to: "home"
  actions:
    - action: lifx.effect_move
      target:
        entity_id: light.hallway_beam
      data:
        speed: 1.5
        theme: party
    - delay:
        minutes: 2
    - action: lifx.effect_stop
      target:
        entity_id: light.hallway_beam
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
