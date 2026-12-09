---
title: "Morph 效果"
action: lifx.effect_morph
domain: lifx
description: "在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。"
related_actions:
  - lifx.effect_flame
  - lifx.effect_sky
  - lifx.paint_theme
  - lifx.effect_stop
---

使用此动作在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。该效果会让柔和的色块在灯上缓缓漂移，因此非常适合作为客厅、家庭办公室或派对的氛围照明。

您可以通过以下两种方式之一选择颜色：从[预定义主题](/home-assistant/integrations/lifx/#themes)中选择一个，或者提供您自己的 2 到 16 种颜色的调色板。两者不能同时使用。Morph 效果在灯本身上运行，因此即使 Home Assistant 重启，效果也会继续。要停止效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。

{% include actions/ui_header.md %}

要从自动化或脚本中启动 Morph 效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Morph effect**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的 LIFX 灯所在的区域（例如客厅或卧室）。您也可以选择楼层、设备、特定实体或标签。
7. 在**主题**中选择一个值，或者在**调色板**中填入您自己的颜色。使用**速度**控制颜色漂移的快慢。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Speed:
  description: 一次完整动画循环所需的时长（以秒为单位）。请选择 1 到 25 之间的整数。默认为 3 秒。
  required: false
Palette:
  description: 您自己的 2 到 16 种颜色的列表，每种颜色由色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。请使用此项代替主题，而不是与主题同时使用。
  required: false
Theme:
  description: 用于该效果的预定义颜色主题。请使用此项代替调色板，而不是与调色板同时使用。如果两者都留空，则使用 `exciting` 主题。
  required: false
Power on:
  description: 关闭此项可保持当前处于关闭状态的灯不被打开。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `lifx.effect_morph`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_morph
  target:
    entity_id: light.living_room_tiles
  data:
    theme: tropical
    speed: 5
{% endexample %}

这会让 `tropical` 主题的颜色在客厅灯砖上漂移，一次完整循环需要五秒钟。

### YAML 中的选项

{% options_yaml %}
speed:
  description: 一次完整动画循环所需的时长（以秒为单位）。接受 1 到 25 之间的整数。
  required: false
  type: integer
  default: 3
palette:
  description: 您自己的 2 到 16 种颜色的列表，每种颜色由色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。不能与主题同时使用。
  required: false
  type: list
theme:
  description: 用于该效果的预定义颜色主题。不能与调色板同时使用。如果两者都未提供，则使用 `exciting` 主题。
  required: false
  type: string
  default: exciting
power_on:
  description: 设置为 false 可保持当前处于关闭状态的灯不被打开。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

## 可用主题

LIFX 集成页面的[主题](/home-assistant/integrations/lifx/#themes)部分按类别列出了所有主题，以及已重命名和已停用的主题及其替代主题。

{% include actions/targets.md domain="light" %}

## 注意事项

- 只有矩阵式灯才能运行 Morph 效果，即 LIFX Tile、Candle、Path、Spot、Tube、Luna、Mirror 和 Ceiling。如果您的目标还包含其他 LIFX 灯，这些灯将被跳过，动作的其余部分仍会运行。
- 当您按实体指定灯的目标，而其中没有 LIFX 灯时，动作会失败并显示消息 "The targets of action lifx.effect_morph include no LIFX light"。如果其中包含 LIFX 灯但没有矩阵式灯，则会失败并显示 "The targets of action lifx.effect_morph include no LIFX matrix light"。当您改为指定区域、楼层、设备或标签作为目标时，无法运行该效果的灯将被忽略，且不会返回错误。
- **调色板**和**主题**互斥。同时设置两者会被拒绝。如果两者都未设置，则使用 `exciting` 主题。
- 调色板中的每种颜色是按色相、饱和度、亮度、Kelvin 顺序排列的四个数字组成的列表。调色板至少需要 2 种颜色，最多 16 种颜色。饱和度或亮度小于等于 1 的值会被视为分数，因此 `0.5` 和 `50` 都表示 50%，而 `1` 表示 100%，而不是 1%。
- **打开电源**默认开启，因此处于关闭状态的灯会在效果开始前被打开。
- 要停止动画，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 当 Morph 使用某个主题运行时，灯的**主题**选择器会显示该主题。当 Morph 停止时，它会变为未知。
- 您也可以通过调用[打开灯](/home-assistant/actions/light.turn_on/)并将效果设置为 `effect_morph`，以默认选项启动此效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日出时轻松开启一天

在日出时，使用您自己的琥珀色和金色调色板，在卧室灯砖上启动缓慢、温暖的 Morph 效果。

- **触发器**：日出
- **动作**：LIFX: Morph effect
  - **目标**：卧室灯砖（`light.bedroom_tiles`）
  - **速度**：`20` 秒
  - **调色板**：`[[40, 80, 60, 3500], [25, 90, 45, 2700], [55, 60, 70, 4000]]`

{% example %}
automation: |
  alias: "Sunrise morph in the bedroom"
  triggers:
    - trigger: sun.sunrise
  actions:
    - action: lifx.effect_morph
      target:
        entity_id: light.bedroom_tiles
      data:
        speed: 20
        palette:
          - [40, 80, 60, 3500]
          - [25, 90, 45, 2700]
          - [55, 60, 70, 4000]
{% endexample %}

### 自动化：门铃响起时显示色彩爆发

当有人按门铃时，在走廊灯砖上运行快速、多彩的 Morph 效果 30 秒，然后停止它。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **到**：开启
- **动作**：LIFX: Morph effect
  - **目标**：走廊灯砖（`light.hallway_tiles`）
- **动作**：LIFX: Stop effect
  - **目标**：走廊灯砖（`light.hallway_tiles`）

{% example %}
automation: |
  alias: "Doorbell color burst"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: lifx.effect_morph
      target:
        entity_id: light.hallway_tiles
      data:
        speed: 1
        theme: party
    - delay:
        seconds: 30
    - action: lifx.effect_stop
      target:
        entity_id: light.hallway_tiles
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
