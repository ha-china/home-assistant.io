---
title: "色彩扫掠效果"
action: lifx.effect_colorsweep
domain: lifx
description: "在 LIFX Mirror 上启动基于固件的色彩扫掠（Color Sweep）效果，LIFX 应用将其作为“化妆检查”按钮动作提供。"
related_actions:
  - lifx.effect_morph
  - lifx.effect_sky
  - lifx.effect_flame
  - lifx.effect_stop
---

使用此动作在 LIFX Mirror 上启动基于固件的色彩扫掠效果。虽然 LIFX 应用没有将其列为一种效果，但它是 **FX** 按钮的出厂默认动作，应用中称之为**化妆检查**。通过此动作，你无需按下按钮即可启动它，并可以更改其运行方式。默认选项与 FX 按钮一致。Mirror 会在 30 秒内从 1500 到 6500 开尔文扫掠一次色温范围。这让你可以查看妆容在不同光线下的效果。你也可以提供自己的调色板供其扫掠。

色彩扫掠效果在 Mirror 本身上运行，因此即使 Home Assistant 重启它也会继续运行。要提前停止它，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。

{% include actions/ui_header.md %}

要从自动化或脚本中启动色彩扫掠效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**色彩扫掠效果**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX Mirror 或其所在区域（如浴室或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. _可选_：设置**速度**以控制每次扫掠所需的时间，设置**持续时间**以控制效果运行的时间，设置**调色板**以选择其扫掠的颜色。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Speed:
  description: 扫掠一遍调色板所需的时间（秒）。选择 0 到 25 之间的整数。为 0（默认值）时，Mirror 会在整个持续时间内扫掠一次，此时持续时间必须大于 0。
  required: false
Duration:
  description: 效果运行的时间（秒）。选择 0 到 3600 之间的整数。默认为 30 秒。为 0 时，效果会一直运行直到你停止它，这需要**速度**大于 0。
  required: false
Palette:
  description: 要扫掠的 2 到 16 种颜色的列表，每种颜色以色相（0-360）、饱和度（0-100）、亮度（0-100）和开尔文（1500-9000）表示。默认为 1500 开尔文和 6500 开尔文下的全亮度白色，即扫掠整个色温范围。
  required: false
Power on:
  description: 关闭此项可保持当前处于关闭状态的 Mirror 不被打开。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `lifx.effect_colorsweep`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_colorsweep
  target:
    entity_id: light.bathroom_mirror
  data:
    duration: 60
{% endexample %}

这会让浴室 Mirror 在一分钟内扫掠一次色温范围。

### YAML 中的选项

{% options_yaml %}
speed:
  description: 扫掠一遍调色板所需的时间（秒）。接受 0 到 25 之间的整数。为 0 时，Mirror 会在整个持续时间内扫掠一次，此时持续时间必须大于 0。
  required: false
  type: integer
  default: 0
duration:
  description: 效果运行的时间（秒）。接受 0 到 3600 之间的整数。为 0 时，效果会一直运行直到你停止它，这需要 `speed` 大于 0。
  required: false
  type: integer
  default: 30
palette:
  description: 要扫掠的 2 到 16 种颜色的列表，每种颜色为 `[hue, saturation, brightness, kelvin]`，其中色相为 0 到 360，饱和度和亮度为 0 到 100，开尔文为 1500 到 9000。
  required: false
  type: list
  default: "[[0, 0, 100, 1500], [0, 0, 100, 6500]]"
power_on:
  description: 设置为 false 可保持当前处于关闭状态的 Mirror 不被打开。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 了解更多

- 只有 LIFX Mirror 会运行色彩扫掠效果。如果你的目标还包含其他 LIFX 灯，这些灯将被跳过，动作的其余部分仍会运行。
- 当你按实体指定灯为目标且其中没有 LIFX 灯时，动作会失败并显示消息“动作 lifx.effect_colorsweep 的目标不包含 LIFX 灯”。如果其中包含 LIFX 灯但没有 Mirror，则会失败并显示“动作 lifx.effect_colorsweep 的目标不包含 LIFX Mirror”。当你改为指定区域、楼层、设备或标签为目标时，效果无法运行的灯将被忽略，且不会返回错误。
- 在默认**速度**为 0 的情况下，Mirror 会在整个**持续时间**内扫掠一遍调色板。将**速度**设置为大于 0 则会改为重复扫掠，每次扫掠耗时相应的秒数，直到持续时间结束。速度为 0 且持续时间为 0 会因错误而失败，否则效果将以默认速度运行。
- **打开电源**默认开启，因此处于关闭状态的 Mirror 会在效果开始前被打开。
- 要在持续时间结束前停止效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 你也可以通过调用[打开灯](/home-assistant/actions/light.turn_on/)并将效果设置为 `effect_colorsweep`，以默认选项启动此效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：在不同光线下检查妆容

让浴室 Mirror 缓慢扫掠色温范围，以便查看妆容在暖光和冷色日光下的效果。

- **动作**：色彩扫掠效果
  - **目标**：浴室 Mirror（`light.bathroom_mirror`）

{% example %}
script: |
  alias: "Makeup check"
  sequence:
    - action: lifx.effect_colorsweep
      target:
        entity_id: light.bathroom_mirror
      data:
        duration: 90
{% endexample %}

### 自动化：扫掠派对色彩

当派对场景被打开时，让 Mirror 扫掠一组明亮的颜色。每次扫掠耗时五秒，扫掠会重复进行直到效果被停止。

- **触发器**：派对场景被激活
- **动作**：色彩扫掠效果
  - **目标**：走廊 Mirror（`light.hallway_mirror`）

{% example %}
automation: |
  alias: "Party colors on the Mirror"
  triggers:
    - trigger: state
      entity_id: scene.party
  actions:
    - action: lifx.effect_colorsweep
      target:
        entity_id: light.hallway_mirror
      data:
        speed: 5
        duration: 0
        palette:
          - [0, 100, 100, 3500]
          - [120, 100, 100, 3500]
          - [240, 100, 100, 3500]
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
