---
title: "天空效果"
action: lifx.effect_sky
domain: lifx
description: "启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。"
related_actions:
  - lifx.effect_morph
  - lifx.effect_flame
  - lifx.paint_theme
  - lifx.effect_stop
---

使用此动作在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。该效果在灯具自身的固件上运行，因此即使 Home Assistant 重新启动，它也会继续运行。你可以在三种天空类型之间选择：**云朵（Clouds）**、**日出（Sunrise）** 和 **日落（Sunset）**，每种类型的默认速度和颜色都与 LIFX 智能手机应用一致。

LIFX 应用将它们呈现为三个独立的效果。在 Home Assistant 中，它们是一个动作，你可以通过 **天空类型** 选项在它们之间进行选择。

这是一种不错的方式：早上在卧室以缓慢的日出开启新的一天，傍晚用日落放松下来，或者让轻柔的云朵动画在后台持续运行。如果你的目标中包含非矩阵灯的 LIFX 灯，这些灯会保持原样。

{% include actions/ui_header.md %}

要从自动化或脚本中运行天空效果：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你是在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Sky effect**。
6. 选择你想控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择灯具所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 在 **天空类型** 中，选择要播放动画的天空，然后设置 **速度** 来控制动画的持续时间。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
打开电源:
  description: 在效果开始前打开灯具。默认为开启。将其关闭可让已经关闭的灯具保持原状。
  required: false
速度:
  description: 对于 **日出** 和 **日落** 天空类型，指效果完成所需的时间，以秒为单位。对于 **云朵** 天空类型，指云朵在灯具上移动的速度。接受 0 到 86400 秒，默认为 50。为 0 时，效果会在 **持续时间** 内播放一次，此时你必须设置持续时间。
  required: false
持续时间:
  description: 效果运行多长时间，以秒为单位，从 0 到 86400。默认为 0，表示效果一直运行，直到你停止它。
  required: false
天空类型:
  description: 要播放动画的天空风格。可选择 **云朵**、**日出** 或 **日落**。默认为 **云朵**。
  required: false
云朵饱和度最小值:
  description: "**云朵** 天空类型的最小云朵饱和度，从 0 到 255。默认为 50。"
  required: false
云朵饱和度最大值:
  description: "**云朵** 天空类型的最大云朵饱和度，从 0 到 255。默认为 180。"
  required: false
调色板:
  description: 一组 1 到 6 种颜色，用于代替所选天空类型的内置颜色。每种颜色都是一个色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）值。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `lifx.effect_sky`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_sky
  target:
    entity_id: light.lifx_ceiling
  data:
    sky_type: Sunrise
    speed: 600
{% endexample %}

这会在 LIFX Ceiling 灯上播放一段十分钟的日出。

### YAML 中的选项

{% options_yaml %}
power_on:
  description: 在效果开始前打开灯具。设为 `false` 可让已经关闭的灯具保持原状。
  required: false
  type: boolean
  default: true
speed:
  description: 对于 `Sunrise` 和 `Sunset` 天空类型，指效果完成所需的时间，以秒为单位。对于 `Clouds` 天空类型，指云朵在灯具上移动的速度。接受 0 到 86400 秒。为 0 时，效果会在 `duration` 内播放一次，此时你必须设置持续时间。
  required: false
  type: integer
  default: 50
duration:
  description: 效果运行多长时间，以秒为单位，从 0 到 86400。为 0 时，效果会一直运行，直到你停止它。
  required: false
  type: integer
  default: 0
sky_type:
  description: "要播放动画的天空风格。取值为 `Clouds`、`Sunrise` 或 `Sunset` 之一。"
  required: false
  type: string
  default: Clouds
cloud_saturation_min:
  description: "`Clouds` 天空类型的最小云朵饱和度，从 0 到 255。"
  required: false
  type: integer
  default: 50
cloud_saturation_max:
  description: "`Clouds` 天空类型的最大云朵饱和度，从 0 到 255。"
  required: false
  type: integer
  default: 180
palette:
  description: 一组 1 到 6 种颜色，用于代替所选天空类型的内置颜色。每种颜色都是一个色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）值。
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 须知

- 天空效果需要运行固件 4 或更高版本的矩阵灯。LIFX Ceiling、Luna、Mirror、E26 Candle 和 E26 Tube 出厂即搭载该固件。仍使用固件 3 的矩阵灯（例如 E12 Candle）不支持该效果。非矩阵灯的 LIFX 灯会被跳过且不报错，因此你可以将此动作指向同时包含其他灯具的区域。但是，固件 3 的矩阵灯会导致整个动作失败，所以请将这些灯排除在目标之外。
- 你看到的细节程度取决于灯具。**云朵** 天空类型会在像素上铺开图案，因此在像素较多的灯具（如 Ceiling）上看起来最细致。在只有少量分区的灯具（如 Path）上，你仍然会得到一个蓝天以及飘过的较亮形状，只是更粗糙一些。**日出** 和 **日落** 天空类型则是随时间改变颜色，因此在任何受支持的灯具上看起来都差不多。
- 在 [开启灯光](/home-assistant/actions/light.turn_on/) 动作的 **Effect** 选项中，所有运行固件 4 或更高版本的矩阵灯都会提供天空（Sky）。
- 要在设定时间内播放一次日出或日落，请将 **速度** 设为 0，并将 **持续时间** 设为所需时长，例如 1800 表示 30 分钟。速度 0 而未设置持续时间会报错失败，因为否则效果会以默认速度运行。
- 当你按实体指定目标且其中没有 LIFX 灯时，动作会失败并显示消息 “The targets of action lifx.effect_sky include no LIFX light”。如果包含 LIFX 灯但没有矩阵灯，则会失败并显示 “The targets of action lifx.effect_sky include no LIFX matrix light”。当你改为按区域、楼层、设备或标签指定目标时，无法运行该效果的灯会被忽略，且不返回错误。
- 调色板由三种天空类型共用。它接受 1 到 6 种颜色，按以下顺序使用：
  1. 天空：**云朵** 天空类型的背景天空颜色。
  2. 夜空：**日出** 和 **日落** 天空类型下看不到太阳时天空的起始或结束颜色。
  3. 黎明天空：太阳刚出现时天空的颜色。
  4. 黎明太阳：太阳刚出现时的颜色。
  5. 全太阳：太阳覆盖整盏灯时的颜色。
  6. 最终太阳：效果结束时全太阳的颜色。
- 每种调色板颜色都是按色相、饱和度、亮度、Kelvin 顺序排列的四个数字组成的列表。饱和度或亮度为 1 或更小时会被按比例读取，因此 `0.5` 和 `50` 都表示 50%，而 `1` 表示 100%，不是 1%。
- 要停止动画，请使用 [停止效果](/home-assistant/actions/lifx.effect_stop/) 动作。灯具会恢复到效果开始前的颜色和电源状态。
- 由于效果在灯具的固件中运行，它会一直运行，直到你停止它、关闭灯具或启动其他效果。
- 你也可以通过调用 [开启灯光](/home-assistant/actions/light.turn_on/) 并将效果设为 `effect_sky`，以默认选项启动此效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在缓慢的日出中醒来

早上在卧室吸顶灯上启动一个 15 分钟的日出，让房间在你的闹钟响起前逐渐变亮。

- **触发器**：时间：06:15
- **动作**：LIFX: Sky effect
  - **目标**：卧室吸顶灯（`light.bedroom_ceiling`）
  - **天空类型**：日出
  - **速度**：`900` 秒

{% example %}
automation: |
  alias: "Wake up to a sunrise on the bedroom ceiling"
  triggers:
    - trigger: time
      at: "06:15:00"
  actions:
    - action: lifx.effect_sky
      target:
        entity_id: light.bedroom_ceiling
      data:
        sky_type: Sunrise
        speed: 900
{% endexample %}

### 自动化：日落时在客厅播放日落效果

当太阳落下时，在半小时内于客厅吸顶灯上播放与之匹配的日落动画。

- **触发器**：日落
- **动作**：LIFX: Sky effect
  - **目标**：客厅吸顶灯（`light.living_room_ceiling`）
  - **天空类型**：日落
  - **速度**：`1800` 秒

{% example %}
automation: |
  alias: "Run a sunset in the living room at sundown"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.effect_sky
      target:
        entity_id: light.living_room_ceiling
      data:
        sky_type: Sunset
        speed: 1800
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
