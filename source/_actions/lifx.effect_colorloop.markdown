---
title: "彩色循环效果"
action: lifx.effect_colorloop
domain: lifx
description: "在 LIFX 灯上运行一种让颜色沿色轮循环的效果。"
related_actions:
  - lifx.effect_pulse
  - lifx.effect_move
  - lifx.paint_theme
  - lifx.effect_stop
---

**LIFX: 彩色循环效果**动作会运行一种颜色循环的效果，让每盏灯沿色轮平稳移动。它非常适合派对、节日，或任何你想让房间里有柔和变幻色彩的场合。

这是一种软件效果，也就是说 Home Assistant 会通过网络驱动每一次颜色变化。它需要支持彩色的 LIFX 灯，因此仅支持白色的型号无法运行。它也可以在通过 Thread 连接的灯上运行。当你选择多盏灯时，它们会相互协调，使颜色保持相关但不完全相同。该效果会一直运行，直到你将其停止。

{% include actions/ui_header.md %}

要在自动化或脚本中运行彩色循环效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 彩色循环效果**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 设置**周期**以控制绕色轮一整圈所需的时间。
8. _可选_：设置**扩散**以控制各灯颜色之间的差异程度，并设置**最小饱和度**和**最大饱和度**以控制颜色的鲜艳程度。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Brightness value:
  description: 彩色循环的亮度，范围为 0 到 255。省略此项可保持每盏灯当前的亮度。
  required: false
Brightness:
  description: 亮度值的替代方案，以 0 到 100 的百分比表示。只能使用此项或亮度值之一，不能同时使用。
  required: false
Minimum saturation:
  description: 颜色鲜艳程度的下限，以 1 到 100 的百分比表示。该效果使用最小值和最大值之间的中点作为稳定饱和度，因此较低的值会让颜色显得更淡。默认为 80。
  required: false
Maximum saturation:
  description: 颜色鲜艳程度的上限，以 1 到 100 的百分比表示。较高的值会让颜色显得更鲜艳。默认为 100。
  required: false
Transition:
  description: 每盏灯从一种颜色渐变到下一种颜色所需的时间，以秒为单位，范围为 0 到 3600。省略此项则在整个步骤内渐变。较短的渐变会让灯先改变颜色，然后保持到下一步。
  required: false
Period:
  description: 绕色轮一整圈所需的时间，以秒为单位。接受 0.05 到 3600 秒。周期越短，颜色移动越快。默认为 60 秒。
  required: false
Change:
  description: 每个步骤覆盖色轮的度数。接受 1 到 179 度。每盏灯在每个步骤中更新一次颜色，因此较小的值会带来更平滑的变化和更多的网络流量。一个步骤的持续时间为周期乘以变化度数再除以 360。默认为 20。
  required: false
Spread:
  description: 各灯颜色之间的间隔，以色轮上的度数表示，范围为 0 到 360。每增加一盏灯就偏移这么多。使用 0 可让所有灯保持相同颜色。默认为 30。
  required: false
Power on:
  description: 关闭此项可跳过当前处于关闭状态的灯。开启时，这些灯会被临时打开以运行效果。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lifx.effect_colorloop`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_colorloop
  target:
    entity_id: light.living_room
  data:
    brightness: 180
    period: 10
{% endexample %}

这会让客厅的灯以固定亮度循环颜色，绕色轮一整圈需要 10 秒。

### YAML 中的选项

{% options_yaml %}
brightness:
  description: >
    彩色循环的亮度，范围为 0 到 255。省略此项可保持每盏灯当前的亮度。不能与 `brightness_pct` 同时使用。
  required: false
  type: integer
brightness_pct:
  description: >
    `brightness` 的替代方案，以 0 到 100 的百分比表示。不能与 `brightness` 同时使用。
  required: false
  type: float
saturation_min:
  description: >
    颜色鲜艳程度的下限，以 1 到 100 的百分比表示。该效果使用最小值和最大值之间的中点作为稳定饱和度，因此较低的值会让颜色显得更淡。
  required: false
  type: integer
  default: 80
saturation_max:
  description: >
    颜色鲜艳程度的上限，以 1 到 100 的百分比表示。较高的值会让颜色显得更鲜艳。
  required: false
  type: integer
  default: 100
transition:
  description: >
    每盏灯从一种颜色渐变到下一种颜色所需的时间，以秒为单位，范围为 0 到 3600。省略此项则在整个步骤内渐变。较短的渐变会让灯先改变颜色，然后保持到下一步。
  required: false
  type: float
period:
  description: >
    绕色轮一整圈所需的时间，以秒为单位。接受 0.05 到 3600 秒，步长为 0.05。周期越短，颜色移动越快。
  required: false
  type: float
  default: 60
change:
  description: >
    每个步骤覆盖色轮的度数。接受 1 到 179 度。每盏灯在每个步骤中更新一次颜色，因此较小的值会带来更平滑的变化和更多的网络流量。一个步骤的持续时间为 `period` 乘以 `change` 再除以 360。
  required: false
  type: float
  default: 20
spread:
  description: >
    各灯颜色之间的间隔，以色轮上的度数表示，范围为 0 到 360。每增加一盏灯就偏移这么多。使用 0 可让所有灯保持相同颜色。
  required: false
  type: float
  default: 30
power_on:
  description: >
    设置为 false 可跳过当前处于关闭状态的灯。为 true 时，这些灯会被临时打开以运行效果。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 了解更多

- 此动作仅适用于属于 LIFX {% term integration %} 的灯。当你按实体选择灯且其中没有 LIFX 灯时，Home Assistant 会报告错误：“动作 lifx.effect_colorloop 的目标中不包含 LIFX 灯”。当你选择不包含 LIFX 灯的区域、楼层、设备或标签时，则什么都不会发生，也不会返回错误。
- 该效果需要支持彩色的灯。仅支持白色的 LIFX 灯可以改用[脉冲效果](/home-assistant/actions/lifx.effect_pulse/)。
- 彩色循环可在通过 Thread 连接的 LIFX 灯上运行。它为每盏灯在每个步骤发送一次更新，而不是连续的帧流，因此 Thread 灯能够跟上。
- 彩色循环会一直运行，直到有东西将其停止。使用[停止效果](/home-assistant/actions/lifx.effect_stop/)来结束它，或者关闭灯。
- 如果你设置的最小饱和度高于最大饱和度，Home Assistant 会自动为你交换这两个值，因此你只需设置其中一个。
- 每次效果启动时，它都会随机选择沿色轮移动的方向，因此同一自动化两次运行的方向可能相反。
- 每盏灯都从效果启动时它所显示的颜色开始，因此你看到的颜色也取决于灯之前的状态。
- 由于这是一种软件效果，Home Assistant 会通过网络发送每一次颜色变化。每盏灯在每个步骤收到一次更新，并在步骤之间自行渐变，因此较长的周期和较大的变化比较短的周期使用更少的网络流量。
- 启动彩色循环会替换同一盏灯上已在运行的软件效果，例如[脉冲效果](/home-assistant/actions/lifx.effect_pulse/)。它不会清除固件效果（如 Move、Flame、Morph 或 Sky），因此如果这些效果正在运行，请先运行[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 在多区域灯和矩阵灯上，固件效果[移动效果](/home-assistant/actions/lifx.effect_move/)和 [Morph 效果](/home-assistant/actions/lifx.effect_morph/)在灯本身上运行，即使 Home Assistant 重启也能保持流畅。
- 你也可以通过常规的 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作并将其 effect 设置为 `effect_colorloop`，以默认选项启动此效果。当你想控制速度、颜色或亮度时，请使用这个专用动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时启动缓慢的彩色循环

在日落时，在客厅启动一个缓慢、柔和的彩色循环，并在晚上 11 点停止。

- **触发器**：日落
- **动作**：彩色循环效果
  - **目标**：客厅的灯（`light.living_room`）

{% example %}
automation: |
  alias: "Color loop in the living room after sunset"
  triggers:
    - trigger: sun.sunset
      id: start
    - trigger: time
      at: "23:00:00"
      id: "stop"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "start"
          sequence:
            - action: lifx.effect_colorloop
              target:
                entity_id: light.living_room
              data:
                brightness_pct: 60
                period: 120
        - conditions:
            - condition: trigger
              id: "stop"
          sequence:
            - action: lifx.effect_stop
              target:
                entity_id: light.living_room
{% endexample %}

### 自动化：有人回家时庆祝

当你到家时，在走廊运行一个快速的彩色循环 30 秒，然后停止。

- **触发器**：状态改变
  - **实体**：Paulus person
  - **到**：Home
- **动作**：LIFX: 彩色循环效果
  - **目标**：走廊的灯（`light.hallway`）
- **动作**：LIFX: 停止效果
  - **目标**：走廊的灯（`light.hallway`）

{% example %}
automation: |
  alias: "Welcome home color loop"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: "home"
  actions:
    - action: lifx.effect_colorloop
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 80
        period: 2
    - delay: "00:00:30"
    - action: lifx.effect_stop
      target:
        entity_id: light.hallway
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
