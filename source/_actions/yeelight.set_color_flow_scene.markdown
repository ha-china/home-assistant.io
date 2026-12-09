---
title: "设置色彩流动场景"
action: yeelight.set_color_flow_scene
domain: yeelight
description: "使用场景 API 调用在 Yeelight 灯上启动色彩流动。"
related_actions:
  - yeelight.start_flow
  - yeelight.set_color_scene
  - yeelight.set_auto_delay_off_scene
---

**Yeelight: 设置色彩流动场景**动作使用您定义的过渡列表，在 Yeelight 灯上启动色彩流动。如果灯处于关闭状态，则会将其打开。

这适用于创建需要作为场景持久保存的动态灯光效果，例如缓慢的颜色循环或闪烁的火焰效果。

{% include actions/ui_header.md %}

要从自动化或脚本中设置色彩流动场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择**设置色彩流动场景**。
7. 输入**过渡**，以及可选的**次数**和**动作**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Count:
  description: 流程运行的次数。使用 0 表示无限运行。
  required: false
Action:
  description: >
    流程停止后灯的行为。可选值：recover、stay 或 off。
  required: false
Transitions:
  description: >
    组成流程的过渡列表。请参阅[自定义效果](/home-assistant/integrations/yeelight/#custom-effects)中描述的过渡格式。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `yeelight.set_color_flow_scene`。基本示例如下：

{% example %}
action: |
  action: yeelight.set_color_flow_scene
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
  description: 流程运行的次数。使用 0 表示无限运行。
  required: false
  type: integer
  default: 0
action:
  description: >
    流程停止后灯的行为。可选值：recover、stay 或 off。
  required: false
  type: string
  default: recover
transitions:
  description: >
    组成流程的过渡列表。请参阅[自定义效果](/home-assistant/integrations/yeelight/#custom-effects)中描述的过渡格式。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 了解更多

- **启动流程**（[`yeelight.start_flow`](/home-assistant/actions/yeelight.start_flow/)）动作接受相同的过渡，但使用不同的 Yeelight API 调用。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
