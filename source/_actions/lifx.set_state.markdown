---
title: "设置状态"
action: lifx.set_state
domain: lifx
description: "一步更改 LIFX 灯的颜色、亮度和电源状态。"
related_actions:
  - lifx.paint_theme
  - lifx.set_hev_cycle_state
  - lifx.effect_stop
---

**LIFX: 设置状态**动作为 LIFX 灯设置颜色和亮度，并可以选择同时打开或关闭灯。与 [`light.turn_on`](/home-assistant/actions/light.turn_on/)（它总是会将灯打开）不同，除非你要求更改电源状态，否则此动作不会改变电源状态。这使得它非常适合在灯仍处于关闭状态时预先设置其外观，这样当运动传感器、按钮或其他自动化将其打开时，灯就会以你想要的方式亮起。

此动作接受 `light.turn_on` 接受的所有颜色和亮度选项，例如**颜色名称**、**亮度**或**色温**，并在此基础上增加了一些 LIFX 专属选项。它适用于 LIFX {% term integration %}（集成）提供的任何灯。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 LIFX 灯的状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 设置状态**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 选择你想要的颜色和亮度。_可选_：要同时打开或关闭灯，请启用**电源**并进行设置。如果你不设置**电源**，灯将保持其当前的电源状态。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Power:
  description: 打开或关闭灯。不设置此项则保持当前电源状态。
  required: false
Transition:
  description: 达到最终状态所需的时间（以秒为单位），范围为 0 到 3600。
  required: false
Zones:
  description: 要在多区域灯（如 LIFX Z、Lightstrip 和 Beam）上更改的区域编号。区域从 0 开始计数。未列出的区域将保持其当前颜色。
  required: false
Infrared:
  description: 自动红外级别，范围为 0 到 255，在 LIFX Nightvision 灯泡亮度较低时使用。此选项已弃用。
  required: false
{% endoptions_ui %}

你还可以设置[**打开灯**](/home-assistant/actions/light.turn_on/)动作提供的任何颜色和亮度选项，例如**颜色名称**、**亮度**、**色温**或**效果**。

{% important %}

**Infrared** 选项已弃用。请改用 Home Assistant 为每个 LIFX Nightvision 灯泡创建的**红外亮度**实体。在自动化或脚本中，使用[**选择选项**](/home-assistant/actions/select.select_option/)动作来定位该实体。如果你仍然使用 **Infrared**，Home Assistant 会记录一条警告，指向正确的实体。

{% endimportant %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lifx.set_state`。一个基本示例如下：

{% example %}
action: |
  action: lifx.set_state
  target:
    entity_id: light.living_room
  data:
    color_name: "blue"
    brightness: 120
    transition: 2
{% endexample %}

这会在两秒内将客厅灯淡化为蓝色，亮度为 120，同时不改变灯的开关状态。

### YAML 中的选项

{% options_yaml %}
power:
  description: 设置为 true 打开灯，或设置为 false 关闭灯。不设置此项则保持当前电源状态。
  required: false
  type: boolean
  default: 可选，参见描述
transition:
  description: 达到最终状态所需的时间（以秒为单位），范围为 0 到 3600。
  required: false
  type: float
zones:
  description: 要在多区域灯（如 LIFX Z、Lightstrip 和 Beam）上更改的区域编号列表。区域从 0 开始计数。未列出的区域将保持其当前颜色。
  required: false
  type: list
infrared:
  description: 自动红外级别，范围为 0 到 255，在 LIFX Nightvision 灯泡亮度较低时使用。此选项已弃用。请改用配合 select.select_option 动作的红外亮度实体。
  required: false
  type: integer
{% endoptions_yaml %}

你还可以使用 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作接受的任何颜色和亮度选项，例如 `color_name`、`brightness`、`brightness_pct`、`hs_color`、`rgb_color`、`xy_color`、`color_temp_kelvin` 或 `effect`。

{% include actions/targets.md domain="light" %}

## 须知

- 如果你不指定 `power` 选项，灯将保持其当前的电源状态。没有默认值，因此除非你明确要求，否则此动作不会打开或关闭灯。
- `infrared` 选项已弃用。Home Assistant 会记录一条警告，提示你改用配合 [`select.select_option`](/home-assistant/actions/select.select_option/) 动作的**红外亮度**实体，并且如果目标不是 LIFX Nightvision 灯泡，则会返回错误。
- `zones` 选项仅适用于多区域灯。对于其他任何 LIFX 灯，该选项会被忽略，整盏灯都会更改颜色。
  - LIFX Z 和 Lightstrip 每段有 8 个区域，最多 10 段，最多 80 个区域（编号 0 到 79）。
  - LIFX Beam 每段有 10 个区域，外加每个转角件 1 个区域，最多 8 段和 2 个转角，最多 82 个区域（编号 0 到 81）。
  - LIFX String 每个灯泡有 3 个区域，每段有 12 个灯泡，如果连接三段，最多 108 个区域（编号 0 到 107）。
  - LIFX Neon Flex 有两种长度：6.5 英尺/2 米的有 24 个区域，16 英尺/5 米的有 60 个区域，如果连接两段 16 英尺/5 米的灯带，最多 120 个区域（编号 0 到 119）。
- 要一步在灯上绘制多种颜色，请使用[绘制主题](/home-assistant/actions/lifx.paint_theme/)，而不是逐个列出区域。
- 此动作会为你停止正在运行的软件效果，例如脉冲（Pulse）或颜色循环（Color loop）。如果正在运行固件效果（例如 Move、Flame、Morph 或 Sky），请先使用[停止效果](/home-assistant/actions/lifx.effect_stop/)，以免你的新颜色被覆盖。
- 此动作仅适用于 LIFX 集成提供的灯。目标中的其他灯不会受到影响，如果你指定了非 LIFX 灯，Home Assistant 会记录警告而不是返回错误。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在走廊灯亮起之前进行预设

在日落时，将走廊灯设置为昏暗的暖色，但不打开它们。当晚些时候运动传感器将其打开时，它们会以该设置亮起，而不是明亮的白天设置。

- **触发器**：日落
- **动作**：LIFX: 设置状态
  - **目标**：走廊灯（`light.hallway`）
  - **颜色名称**：`orange`
  - **亮度百分比**：`15`

{% example %}
automation: |
  alias: "Preset the hallway lights for the evening"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.set_state
      target:
        entity_id: light.hallway
      data:
        color_name: "orange"
        brightness_pct: 15
{% endexample %}

### 自动化：前门打开时突出显示灯带的一部分

当前门打开时，将灯带的前五个区域变为红色并打开灯带。灯带的其余部分保持其当前颜色。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **到**：打开
- **动作**：LIFX: 设置状态
  - **目标**：灯带（`light.light_strip`）
  - **区域**：`[0, 1, 2, 3, 4]`
  - **颜色名称**：`red`
  - **电源**：开
  - **过渡时间**：`1` 秒

{% example %}
automation: |
  alias: "Highlight the light strip when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: lifx.set_state
      target:
        entity_id: light.light_strip
      data:
        zones:
          - 0
          - 1
          - 2
          - 3
          - 4
        color_name: "red"
        power: true
        transition: 1
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
