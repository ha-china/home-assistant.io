---
title: "设置自定义效果"
action: flux_led.set_custom_effect
domain: flux_led
description: "在 Magic Home 灯上设置自定义灯光效果。"
related_actions:
  - flux_led.set_zones
  - flux_led.set_music_mode
---

**Magic Home: 设置自定义效果**动作通过循环切换您提供的一组颜色，在 Magic Home 灯上播放自定义效果。您可以控制颜色、效果速度，以及灯光从一个颜色过渡到下一个颜色的方式。

这让您可以构建内置效果之外的自定义效果，例如在您喜欢的颜色之间缓慢渐变，或为派对设置快速频闪。

{% include actions/ui_header.md %}

要在自动化或脚本中设置自定义效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Magic Home: 设置自定义效果**。
6. 在**目标**下，选择要应用效果的灯。
7. 输入**颜色**，以及可选的**速度**和**过渡**。
8. 选择**保存**。

{% include actions/targets.md domain="light" %}

### 界面中的选项

{% options_ui %}
Colors:
  description: 效果中用于过渡的最多 16 个 RGB 颜色的列表。
  required: true
Speed:
  description: 效果的速度，范围为 1 到 100 百分比。
  required: false
Transition:
  description: "灯光在颜色之间的过渡方式：渐变（gradual）、跳变（jump）或频闪（strobe）。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `flux_led.set_custom_effect`。一个基本示例如下：

{% example %}
action: |
  action: flux_led.set_custom_effect
  target:
    entity_id: light.led_strip
  data:
    colors:
      - [255, 0, 0]
      - [0, 255, 0]
      - [0, 0, 255]
    speed_pct: 80
    transition: "jump"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
colors:
  description: >
    效果中用于过渡的最多 16 个 RGB 颜色的列表。
  required: true
  type: list
speed_pct:
  description: >
    效果的速度，范围为 1 到 100 百分比。
  required: false
  type: integer
transition:
  description: >
    灯光在颜色之间的过渡方式：`gradual`、`jump` 或 `strobe`。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当所有灯光需要调暗以节能时，实现缓慢的绿到白呼吸效果

在 22:00，将 LED 灯带切换为缓慢的双色渐变效果，在暗绿色和暖白色之间循环，以替代耗电更多的静态全亮度白色。低速度和有限的调色板使效果保持柔和。

- **触发器**：时间：22:00
- **动作**：Magic Home: 设置自定义效果

{% details "YAML example for slow and gradual effect of light cycling" %}

{% example %}
automation: |
  alias: "Switch LED strip to low-energy evening effect"
  triggers:
  - trigger: time
    at: "22:00:00"
  actions:
  - action: flux_led.set_custom_effect
    target:
      entity_id: light.led_strip
    data:
      colors:
        - [0, 60, 20]
        - [80, 80, 60]
      speed_pct: 20
      transition: gradual
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
