---
title: "设置区域"
action: flux_led.set_zones
domain: flux_led
description: "为可寻址 v3 控制器设置灯带区域。"
related_actions:
  - flux_led.set_custom_effect
  - flux_led.set_music_mode
---

**Magic Home: 设置区域** 动作会为可寻址 v3（0xA3）灯带的每个区域分配一种颜色。每个区域的长度等于每段的像素数除以你提供的颜色数量。

这很适合将一条灯带拆分成多个区段，例如把架子的一部分设为红色，另一部分设为蓝色。

{% include actions/ui_header.md %}

要从自动化或脚本中设置灯带区域：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Magic Home: 设置区域**。
6. 在 **目标** 下，选择要应用这些区域的灯。
7. 输入 **颜色**，并可选填写 **速度** 和 **效果**。
8. 选择 **保存**。

{% include actions/targets.md domain="light" %}

### 界面中的选项

{% options_ui %}
Colors:
  description: 最多 2048 种 RGB 颜色的列表，每个区域一种颜色。
  required: true
Speed:
  description: 效果的速度，从 1 到 100 百分比。
  required: false
Effect:
  description: "要应用的效果：static、running_water、strobe、jump 或 breathing。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `flux_led.set_zones`。一个基本示例如下所示：

{% example %}
action: |
  action: flux_led.set_zones
  target:
    entity_id: light.addressable_v3_8e2f7f
  data:
    colors:
      - [255, 0, 0]
      - [0, 255, 0]
      - [0, 0, 255]
      - [255, 255, 255]
    speed_pct: 80
{% endexample %}

### YAML 中的选项

{% options_yaml %}
colors:
  description: >
    最多 2048 种 RGB 颜色的列表，每个区域一种颜色。
  required: true
  type: list
speed_pct:
  description: >
    效果的速度，从 1 到 100 百分比。
  required: false
  type: integer
effect:
  description: >
    要应用的效果：`static`、`running_water`、`strobe`、`jump` 或 `breathing`。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- 如果灯处于关闭状态，设置区域并不会将其打开。请单独打开灯，以查看此动作的效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：仅高亮活跃的书桌区域，避免照亮整条灯带

当有人坐到书桌前时，仅将书桌上方的区域设为中性白色，让灯带的其余部分保持关闭。这样在只有一小块区域需要照明时，可以避免为整条灯带供电。

- **触发器**：状态发生变化
  - **实体**：书桌占用传感器
  - **变为**：检测到
- **动作**：Magic Home: 设置区域

{% details "高亮活跃书桌区域的 YAML 示例" %}

{% example %}
automation: |
  alias: ""Light only the desk zone when occupied"
  triggers:
  - trigger: state
    entity_id: binary_sensor.desk_occupancy
    to: "on"
  actions:
  - action: flux_led.set_zones
    target:
      entity_id: light.addressable_v3_desk
    data:
      colors:
        - [0, 0, 0]
        - [200, 200, 180]
        - [0, 0, 0]
      speed_pct: 0
      effect: static
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
