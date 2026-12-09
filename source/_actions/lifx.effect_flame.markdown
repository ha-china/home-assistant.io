---
title: "火焰效果"
action: lifx.effect_flame
domain: lifx
description: "在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。"
related_actions:
  - lifx.effect_morph
  - lifx.effect_sky
  - lifx.paint_theme
  - lifx.effect_stop
---

使用此动作在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。该效果会让温暖、摇曳的火焰在灯上流动，非常适合壁炉架、餐桌或房间里的温馨角落。

火焰效果在灯本身上运行，因此即使 Home Assistant 重启，效果也会继续。要停止效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。

{% include actions/ui_header.md %}

要从自动化或脚本中启动火焰效果：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LIFX: Flame effect**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您的 LIFX 灯所在的区域（如客厅或卧室）。您也可以选择楼层、设备、特定实体或标签。
7. 设置 **Speed** 以控制火焰移动的速度。数值越小，火焰越活跃；数值越大，火焰越缓慢。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Speed:
  description: 一次完整动画循环所需的时长（以秒为单位）。请选择 1 到 25 之间的整数。默认为 3 秒。
  required: false
Power on:
  description: 关闭此项可保持当前处于关闭状态的灯不被改动。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lifx.effect_flame`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_flame
  target:
    entity_id: light.mantel_candle
  data:
    speed: 5
{% endexample %}

这会在壁炉架蜡烛上启动缓慢、柔和的火焰，一次完整循环需要五秒钟。

### YAML 中的选项

{% options_yaml %}
speed:
  description: 一次完整动画循环所需的时长（以秒为单位）。接受 1 到 25 之间的整数。
  required: false
  type: integer
  default: 3
power_on:
  description: 设置为 false 可保持当前处于关闭状态的灯不被改动。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 注意事项

- 只有矩阵型灯支持火焰效果，即 LIFX Tile、Candle、Path、Spot、Tube、Luna、Mirror 和 Ceiling。如果您的目标还包含其他 LIFX 灯，这些灯将被跳过，动作的其余部分仍会运行。
- 当您按实体指定灯的目标，而其中没有 LIFX 灯时，动作会失败并显示消息 "The targets of action lifx.effect_flame include no LIFX light"。如果其中包含 LIFX 灯但没有矩阵型灯，则会失败并显示 "The targets of action lifx.effect_flame include no LIFX matrix light"。当您改为指定区域、楼层、设备或标签时，无法运行该效果的灯将保持原样，不会返回错误。
- 火焰效果使用其自带的内置颜色，因此没有主题或调色板选项。如果您想自行选择颜色，请改用 [Morph 效果](/home-assistant/actions/lifx.effect_morph/)。
- **Power on** 默认开启，因此处于关闭状态的灯会在效果开始前被打开。
- 要停止动画，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 您也可以通过调用[打开灯](/home-assistant/actions/light.turn_on/)并将效果设置为 `effect_flame`，以默认选项启动此效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时点亮虚拟蜡烛

每天傍晚太阳落山时，在壁炉架蜡烛上启动柔和的火焰。

- **触发器**：日落
- **动作**：LIFX: Flame effect
  - **目标**：壁炉架蜡烛（`light.mantel_candle`）
  - **速度**：`6` 秒

{% example %}
automation: |
  alias: "Light the mantel candle at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.effect_flame
      target:
        entity_id: light.mantel_candle
      data:
        speed: 6
{% endexample %}

### 自动化：天黑后迎接访客

日落后当前门打开时，在玄关灯砖上运行活跃的火焰一分钟，然后停止。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **到**：打开
- **条件**：太阳已落山
- **动作**：LIFX: Flame effect
  - **目标**：玄关灯砖（`light.entryway_tiles`）
- **动作**：LIFX: Stop effect
  - **目标**：玄关灯砖（`light.entryway_tiles`）

{% example %}
automation: |
  alias: "Flame welcome at the front door"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: sun.is_set
  actions:
    - action: lifx.effect_flame
      target:
        entity_id: light.entryway_tiles
      data:
        speed: 1
    - delay:
        minutes: 1
    - action: lifx.effect_stop
      target:
        entity_id: light.entryway_tiles
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
