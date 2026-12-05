---
title: "设置模式"
action: yeelight.set_mode
domain: yeelight
description: "设置 Yeelight 灯的工作模式。"
related_actions:
  - yeelight.set_music_mode
  - yeelight.start_flow
  - yeelight.set_color_flow_scene
---

**Yeelight: 设置模式** 动作用于设置 Yeelight 灯的工作模式。

这可用于将灯切换到特定模式，例如用于柔和夜间照明的月光模式，或用于连续色彩效果的流光模式。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 Yeelight 灯的模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择 **Set mode**。
7. 选择 **Mode**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Mode:
  description: >
    要设置的工作模式。可选值：last、normal、rgb、hsv、color_flow 或
    moonlight。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yeelight.set_mode`。一个基本示例如下：

{% example %}
action: |
  action: yeelight.set_mode
  target:
    entity_id: light.bedroom
  data:
    mode: moonlight
{% endexample %}

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    要设置的工作模式。可选值：last、normal、rgb、hsv、color_flow 或
    moonlight。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
