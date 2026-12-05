---
title: "设置音乐模式"
action: flux_led.set_music_mode
domain: flux_led
description: "在带有内置麦克风的 Magic Home 灯上配置音乐模式。"
related_actions:
  - flux_led.set_custom_effect
  - flux_led.set_zones
---

**Magic Home: 设置音乐模式**动作可在带有内置麦克风的 Magic Home 灯上开启音乐模式，使灯光随声音变化。该功能支持 Controller RGB with MIC (0x08)、Addressable v2 (0xA2) 和 Addressable v3 (0xA3) 设备。

您可以调节麦克风的灵敏度、设置亮度，并选择该效果使用的前景色和背景色。

{% include actions/ui_header.md %}

要在自动化或脚本中设置音乐模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Magic Home: 设置音乐模式**。
6. 在**目标**下，选择要应用音乐模式的灯。
7. 设置您想要更改的选项。
8. 选择**保存**。

{% include actions/targets.md domain="light" %}

### 用户界面中的选项

{% options_ui %}
Sensitivity:
  description: 麦克风灵敏度，范围为 1 到 100。
  required: false
Brightness:
  description: 灯光亮度，范围为 1 到 100。
  required: false
Light screen:
  description: 用于二维像素的灯屏模式。仅限可寻址（Addressable）型号。
  required: false
Effect:
  description: 要使用的效果。可寻址型号为 1 到 16，RGB with MIC 型号为 0 到 3。
  required: false
Foreground color:
  description: 前景 RGB 颜色。
  required: false
Background color:
  description: 背景 RGB 颜色。仅限可寻址型号。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `flux_led.set_music_mode`。一个基本示例如下：

{% example %}
action: |
  action: flux_led.set_music_mode
  target:
    entity_id: light.addressable_v3_8e2f7f
  data:
    sensitivity: 100
    brightness: 100
    effect: 2
    foreground_color: [255, 0, 0]
    background_color: [0, 255, 0]
{% endexample %}

### YAML 中的选项

{% options_yaml %}
sensitivity:
  description: >
    麦克风灵敏度，范围为 1 到 100。
  required: false
  type: integer
brightness:
  description: >
    灯光亮度，范围为 1 到 100。
  required: false
  type: integer
light_screen:
  description: >
    用于二维像素的灯屏模式。仅限可寻址型号。
  required: false
  type: boolean
  default: false
effect:
  description: >
    要使用的效果。可寻址型号为 1 到 16，RGB with
    MIC 型号为 0 到 3。
  required: false
  type: integer
foreground_color:
  description: >
    前景 RGB 颜色。
  required: false
  type: list
background_color:
  description: >
    背景 RGB 颜色。仅限可寻址型号。
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：派对场景触发时以适中灵敏度激活音乐模式

当派对场景被激活时，以适中的灵敏度和亮度启用音乐模式，而不是全功率运行，这样灯光可以随音乐变化，而不会整晚都以最大功耗运行。

- **触发器**：状态改变
  - **实体**：派对场景
- **动作**：Magic Home: 设置音乐模式

{% details "YAML example for activating music mode using moderate settings" %}

{% example %}
automation: |
  alias: "Enable music mode at moderate power when party scene activates"
  triggers:
  - trigger: state
    entity_id: scene.party
  actions:
  - action: flux_led.set_music_mode
    target:
      entity_id: light.addressable_v3_living_room
    data:
      sensitivity: 60
      brightness: 50
      effect: 2
      light_screen: false
      foreground_color: [0, 100, 255]
      background_color: [0, 0, 0]
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
