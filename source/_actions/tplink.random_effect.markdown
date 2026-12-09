---
title: 随机效果
action: tplink.random_effect
domain: tplink
description: "在 TP-Link 灯带上设置随机灯光效果。"
related_actions:
  - tplink.sequence_effect
---

**TP-Link Smart Home: Random effect** 动作会在 TP-Link 灯带上播放一种不断变化的随机颜色效果。您设置颜色、范围和时间，灯光就会在这些范围内不断循环切换随机组合。

此效果适用于支持灯光效果的设备，例如灯泡和灯带，但 [Kasa 灯泡](/home-assistant/integrations/tplink/#no-light-effects-on-kasa-bulbs)除外。颜色以 HSV 序列表示，每个值依次为色相、饱和度和亮度。

{% include actions/ui_header.md %}

要在自动化或脚本中播放随机效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您要控制的灯带。
6. 在该目标显示的动作中，在 **TP-Link Smart Home** 下，选择 **Random effect**。
7. 设置您要使用的选项。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Initial states:
  description: 效果起始的初始 HSV 序列。
  required: true
Backgrounds:
  description: 用作背景颜色的 HSV 序列列表。最多 16 项。
  required: false
Segments:
  description: 要应用效果的区段列表。使用 `0` 表示所有区段。
  required: false
Brightness:
  description: 初始亮度，范围为 1 到 100%。
  required: false
Duration:
  description: 效果运行的时长，单位为毫秒。使用 `0` 表示持续运行。
  required: false
Transition:
  description: 颜色之间的过渡时间，单位为毫秒。
  required: false
Fade off:
  description: 效果结束时的淡出时间，单位为毫秒。
  required: false
Hue range:
  description: 效果可选取的色相值范围。
  required: false
Saturation range:
  description: 效果可选取的饱和度值范围。
  required: false
Brightness range:
  description: 效果可选取的亮度值范围。
  required: false
Transition range:
  description: 效果可选取的过渡时间范围，单位为毫秒。
  required: false
Random seed:
  description: 用于生成随机效果的种子。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tplink.random_effect`。一个基本示例如下：

{% example %}
action: |
  action: tplink.random_effect
  target:
    entity_id: light.strip
  data:
    init_states: [199, 99, 96]
    backgrounds:
      - [199, 89, 50]
      - [160, 50, 50]
      - [180, 100, 50]
    segments: [0, 2, 4, 6, 8]
    brightness: 90
    transition: 2000
    fadeoff: 2000
    hue_range: [340, 360]
    saturation_range: [40, 95]
    brightness_range: [90, 100]
    transition_range: [2000, 6000]
    random_seed: 80
{% endexample %}

这会在给定的颜色和时间范围内，在 `light.strip` 上播放随机效果。

### YAML 中的选项

{% options_yaml %}
init_states:
  description: >
    效果起始的初始 HSV 序列。
  required: true
  type: list
backgrounds:
  description: >
    用作背景颜色的 HSV 序列列表。最多 16 项。
  required: false
  type: list
segments:
  description: >
    要应用效果的区段列表。使用 `0` 表示所有区段。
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
    效果运行的时长，单位为毫秒，范围为 0 到 5000。使用 `0` 表示持续运行。
  required: false
  default: 0
  type: integer
transition:
  description: >
    颜色之间的过渡时间，单位为毫秒，范围为 0 到 6000。
  required: false
  default: 0
  type: integer
fadeoff:
  description: >
    效果结束时的淡出时间，单位为毫秒，范围为 0 到 3000。
  required: false
  default: 0
  type: integer
hue_range:
  description: >
    效果可选取的色相值范围。
  required: false
  type: list
saturation_range:
  description: >
    效果可选取的饱和度值范围。
  required: false
  type: list
brightness_range:
  description: >
    效果可选取的亮度值范围。
  required: false
  type: list
transition_range:
  description: >
    效果可选取的过渡时间范围，单位为毫秒。
  required: false
  type: list
random_seed:
  description: >
    用于生成随机效果的种子，范围为 1 到 600。
  required: false
  default: 100
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 了解更多

- 灯光效果仅在受支持的设备上可用，例如灯泡和灯带。Kasa 灯泡不支持灯光效果。
- 颜色使用 HSV 序列表示，每个值依次为色相、饱和度和亮度。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
