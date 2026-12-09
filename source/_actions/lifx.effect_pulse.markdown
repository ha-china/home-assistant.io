---
title: "脉冲效果"
action: lifx.effect_pulse
domain: lifx
description: "通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。"
related_actions:
  - lifx.effect_colorloop
  - lifx.effect_stop
  - lifx.set_state
---

**LIFX: Pulse effect** 动作会在 LIFX 灯上运行闪烁效果，方法是切换到某种颜色再切回。这是引起他人注意的好方法，例如在门铃响起或门未关时让走廊灯闪烁。

这是一个软件效果，这意味着 Home Assistant 会通过网络驱动每一次颜色变化。它适用于每一盏 LIFX 灯，包括仅支持白色的型号。效果结束后，每盏灯都会恢复到效果开始前的颜色和电源状态。

{% include actions/ui_header.md %}

要从自动化或脚本运行脉冲效果：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Pulse effect**。
6. 选择你想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 选择 **模式** 以选择颜色如何变化，然后通过 **颜色名称**、**RGB 颜色**、**色相/饱和度颜色**、**XY 颜色** 或 **色温** 之一选择闪烁颜色。
8. _可选_：设置 **循环次数** 以多次闪烁，设置 **周期** 以让每次闪烁更快或更慢。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
模式:
  description: "决定颜色如何变化。以下之一：`blink`（直接切换到新颜色）、`breathe`（淡入新颜色再淡回）、`ping`（新颜色的短脉冲）、`strobe`（在颜色变化之间灯会关闭）或 `solid`（在循环之间灯保持新颜色）。默认为 `blink`。"
  required: false
亮度值:
  description: 临时颜色的亮度，其中 1 是灯支持的最低亮度，255 是最高亮度。留空则保持当前亮度。
  required: false
亮度:
  description: 亮度的替代选项，以 1 到 100 的百分比表示。使用此项或亮度值，二者只能选其一。
  required: false
颜色名称:
  description: 用于临时颜色的可读颜色名称，例如 `red` 或 `green`。颜色选项只能使用其中一个。
  required: false
RGB 颜色:
  description: 以 RGB 格式表示的临时颜色，为由三个 0 到 255 的数字组成的列表。颜色选项只能使用其中一个。
  required: false
色相/饱和度颜色:
  description: 以两个数字组成的列表表示的临时颜色：色相从 0 到 360，饱和度从 0 到 100，例如 `[300, 70]`。颜色选项只能使用其中一个。
  required: false
XY 颜色:
  description: 以两个 CIE 1931 x 和 y 坐标组成的列表表示的临时颜色，每个坐标从 0 到 1，例如 `[0.52, 0.43]`。颜色选项只能使用其中一个。
  required: false
色温:
  description: 以白色色温表示的临时颜色，从 1500 到 9000 开尔文。颜色选项只能使用其中一个。
  required: false
周期:
  description: 单次闪烁的持续时间，单位为秒。接受 0.05 到 60 秒。如果留空，`strobe` 模式使用 0.1 秒，其他所有模式使用 1 秒。
  required: false
循环次数:
  description: 效果运行的次数，从 1 到 10000。如果留空，`strobe` 模式运行 10 个循环，其他所有模式运行 1 个循环。
  required: false
电源开启:
  description: 将其关闭可跳过当前处于关闭状态的灯。开启时，这些灯会为效果临时开启。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `lifx.effect_pulse`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_pulse
  target:
    entity_id: light.office
  data:
    color_name: "red"
    mode: breathe
    cycles: 3
{% endexample %}

这会让办公室的灯以红色呼吸三次，然后恢复到之前的颜色。

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    决定颜色如何变化。以下之一：`blink`（直接切换到新颜色）、`breathe`（淡入新颜色再淡回）、`ping`（新颜色的短脉冲）、`strobe`（在颜色变化之间灯会关闭）或 `solid`（在循环之间灯保持新颜色）。
  required: false
  type: string
  default: blink
brightness:
  description: >
    临时颜色的亮度，其中 1 是灯支持的最低亮度，255 是最高亮度。留空则保持当前亮度。不能与 `brightness_pct` 组合使用。
  required: false
  type: integer
brightness_pct:
  description: >
    `brightness` 的替代选项，以 1 到 100 的百分比表示。不能与 `brightness` 组合使用。
  required: false
  type: float
color_name:
  description: >
    用于临时颜色的可读颜色名称，例如 `red` 或 `green`。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
  required: false
  type: string
rgb_color:
  description: >
    以 RGB 格式表示的临时颜色，为由三个 0 到 255 的数字组成的列表。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
  required: false
  type: list
hs_color:
  description: >
    以色相（0 到 360）和饱和度（0 到 100）表示的临时颜色。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
  required: false
  type: list
xy_color:
  description: >
    以 CIE 1931 x 和 y 坐标表示的临时颜色，每个坐标从 0 到 1。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
  required: false
  type: list
color_temp_kelvin:
  description: >
    以白色色温表示的临时颜色，从 1500 到 9000 开尔文。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
  required: false
  type: integer
period:
  description: >
    单次闪烁的持续时间，单位为秒，从 0.05 秒起。UI 最多提供 60 秒，步长为 0.05。如果留空，`strobe` 模式使用 0.1 秒，其他所有模式使用 1 秒。
  required: false
  type: float
cycles:
  description: >
    效果运行的次数，从 1 起。UI 最多提供 10000。如果留空，`strobe` 模式运行 10 个循环，其他所有模式运行 1 个循环。
  required: false
  type: float
power_on:
  description: >
    设置为 false 可跳过当前处于关闭状态的灯。为 true 时，这些灯会为效果临时开启。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 注意事项

- 此动作仅适用于属于 LIFX {% term integration %} 的灯。当你按实体定位灯，而其中没有一盏是 LIFX 灯时，Home Assistant 会报告错误：“The targets of action lifx.effect_pulse include no LIFX light”。当你定位的区域、楼层、设备或标签中没有任何 LIFX 灯时，什么也不会发生，也不会返回错误。
- 脉冲效果适用于每一盏 LIFX 灯，包括仅支持白色的型号，例如 LIFX White 和 Mini White。
- 如果你不设置颜色，每盏灯会使用自己当前的颜色闪烁，因此只有在你更改亮度或模式时闪烁才可见。
- 由于这是软件效果，Home Assistant 会通过网络发送每一次颜色变化。在很多盏灯上使用极短的周期时，看起来可能不如 [移动效果](/home-assistant/actions/lifx.effect_move/) 这样的固件效果那么均匀。
- 启动脉冲效果会替换同一盏灯上已经在运行的软件效果，例如 [颜色循环效果](/home-assistant/actions/lifx.effect_colorloop/)。它不会清除移动、火焰、变形或天空等固件效果，因此如果其中一种正在运行，请先运行 [停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 要在效果完成所有循环之前结束它，请使用 [停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 你也可以通过常规的 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作，将其效果设置为 `effect_pulse`，以默认选项启动此效果。当你想要控制颜色、模式、周期或循环次数时，请使用这个专用动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：前门打开时让走廊灯闪烁

当前门打开时，让走廊灯闪蓝光两次，以便你在另一个房间也能注意到。

- **触发器**：状态变化
  - **实体**：前门传感器
  - **从**：关闭
  - **到**：打开
- **动作**：LIFX: Pulse effect
  - **目标**：走廊灯（`light.hallway`）
  - **颜色名称**：`blue`
  - **模式**：呼吸
  - **循环次数**：`2`

{% example %}
automation: |
  alias: "Flash the hallway light when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      from: "off"
      to: "on"
  actions:
    - action: lifx.effect_pulse
      target:
        entity_id: light.hallway
      data:
        color_name: "blue"
        mode: breathe
        cycles: 2
{% endexample %}

### 自动化：洗衣机完成时让办公室灯闪烁

当洗衣机功率降到 5 W 以下时，让办公室灯闪绿光，并向你的手机发送通知。

- **触发器**：数值状态跨过阈值
  - **实体**：洗衣机功率
  - **低于**：`5`
  - **持续至少**：`00:02:00`
- **动作**：LIFX: Pulse effect
  - **目标**：办公室灯（`light.office`）
  - **颜色名称**：`green`
  - **模式**：呼吸
  - **循环次数**：`5`
  - **周期**：`2` 秒
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% example %}
automation: |
  alias: "Flash the office light when the washing machine finishes"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.washing_machine_power
      below: 5
      for: "00:02:00"
  actions:
    - action: lifx.effect_pulse
      target:
        entity_id: light.office
      data:
        color_name: "green"
        mode: breathe
        cycles: 5
        period: 2
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The washing machine has finished.
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
