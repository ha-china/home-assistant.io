---
title: "开始流"
action: yeelight.start_flow
domain: yeelight
description: "使用一组过渡列表在 Yeelight 灯上启动颜色流。"
related_actions:
  - yeelight.set_color_flow_scene
  - yeelight.set_mode
  - yeelight.set_music_mode
---

**Yeelight: 开始流** 动作使用你定义的一组过渡列表，在 Yeelight 灯上启动颜色流。

这对于创建动态灯光效果非常有用，例如缓慢的颜色渐变或闪烁的烛光效果。

{% include actions/ui_header.md %}

要从自动化或脚本中启动流：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择 **开始流**。
7. 输入 **过渡**，以及可选的 **次数** 和 **动作**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Count:
  description: 流运行的次数。使用 0 表示无限运行。
  required: false
Action:
  description: >
    流停止后灯的行为。可选值：recover（恢复）、stay（保持）或 off（关闭）。
  required: false
Transitions:
  description: >
    组成流的过渡列表。请参阅[自定义效果](/home-assistant/integrations/yeelight/#custom-effects)中描述的过渡格式。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `yeelight.start_flow`。一个基本示例如下：

{% example %}
action: |
  action: yeelight.start_flow
  target:
    entity_id: light.living_room
  data:
    transitions:
      - TemperatureTransition: [1900, 1000, 80]
      - TemperatureTransition: [1900, 2000, 60]
      - SleepTransition: [1000]
{% endexample %}

### YAML 中的选项

{% options_yaml %}
count:
  description: 流运行的次数。使用 0 表示无限运行。
  required: false
  type: integer
  default: 0
action:
  description: >
    流停止后灯的行为。可选值：recover（恢复）、stay（保持）或 off（关闭）。
  required: false
  type: string
  default: recover
transitions:
  description: >
    组成流的过渡列表。请参阅[自定义效果](/home-assistant/integrations/yeelight/#custom-effects)中描述的过渡格式。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 了解更多

- **设置颜色流场景**（[`yeelight.set_color_flow_scene`](/home-assistant/actions/yeelight.set_color_flow_scene/)）动作接受相同的过渡，但使用不同的 Yeelight API 调用。如果灯处于关闭状态，它会将其打开。在处理复杂流的方式上可能存在固件差异。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
