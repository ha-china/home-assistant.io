---
title: 序列效果
action: tplink.sequence_effect
domain: tplink
description: "在 TP-Link 灯带上设置序列灯光效果。"
related_actions:
  - tplink.random_effect
---

**TP-Link Smart Home：序列效果**动作会在 TP-Link 灯带上播放重复的颜色序列。与随机效果不同，您可以定义确切的颜色及其出现顺序，灯光会按顺序依次切换这些颜色。

此效果适用于支持灯光效果的设备，例如灯泡和灯带，但 [Kasa 灯泡](/home-assistant/integrations/tplink/#no-light-effects-on-kasa-bulbs)除外。颜色以 HSV 序列表示，每个值依次为色调、饱和度和亮度。

{% include actions/ui_header.md %}

要在自动化或脚本中播放序列效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的设备。在**按目标**下（参见[目标](#targets)），选择您要控制的灯带。
6. 在该目标显示的动作中，在 **TP-Link Smart Home** 下，选择**序列效果**。
7. 设置您要使用的选项。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Sequence:
  description: 要依次切换的 HSV 序列列表，按顺序执行。最多 16 个条目。
  required: true
Segments:
  description: 要应用该效果的区段列表。使用 `0` 表示所有区段。
  required: false
Brightness:
  description: 初始亮度，范围为 1 到 100%。
  required: false
Duration:
  description: 效果运行的时长，以毫秒为单位。使用 `0` 表示持续运行。
  required: false
Repetitions:
  description: 序列重复的次数。使用 `0` 表示持续重复。
  required: false
Transition:
  description: 颜色之间的过渡时间，以毫秒为单位。
  required: false
Spread:
  description: 效果在区段之间扩散的速度。
  required: false
Direction:
  description: 效果移动的方向，范围为 1 到 4。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tplink.sequence_effect`。一个基本示例如下：

{% example %}
action: |
  action: tplink.sequence_effect
  target:
    entity_id: light.strip
  data:
    sequence:
      - [340, 20, 50]
      - [20, 50, 50]
      - [0, 100, 50]
    segments: [0, 2, 4, 6, 8]
    brightness: 80
    transition: 2000
    spread: 1
    direction: 1
{% endexample %}

这会在 `light.strip` 上播放定义的颜色序列。

### YAML 中的选项

{% options_yaml %}
sequence:
  description: >
    要依次切换的 HSV 序列列表，按顺序执行。最多 16 个条目。
  required: true
  type: list
segments:
  description: >
    要应用该效果的区段列表。使用 `0` 表示所有区段。
  required: false
  default: 0
  type: list
brightness:
  description: >
    初始亮度，范围为 1 到 100%。
  required: false
  default: 100
  type: integer
duration:
  description: >
    效果运行的时长，以毫秒为单位，范围为 0 到 5000。使用 `0` 表示持续运行。
  required: false
  default: 0
  type: integer
repeat_times:
  description: >
    序列重复的次数，范围为 0 到 10。使用 `0` 表示持续重复。
  required: false
  default: 0
  type: integer
transition:
  description: >
    颜色之间的过渡时间，以毫秒为单位，范围为 0 到 6000。
  required: false
  default: 0
  type: integer
spread:
  description: >
    效果在区段之间扩散的速度，范围为 0 到 16。
  required: false
  default: 0
  type: integer
direction:
  description: >
    效果移动的方向，范围为 1 到 4。
  required: false
  default: 4
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 须知

- 灯光效果仅在支持的设备上可用，例如灯泡和灯带。Kasa 灯泡不支持这些效果。
- 颜色使用 HSV 序列，每个值依次为色调、饱和度和亮度。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
