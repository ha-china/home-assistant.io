---
title: "激活 Hue 场景"
action: hue.activate_scene
domain: hue
description: "激活 Hue 场景，并可额外控制动态模式和亮度等选项。"
related_actions:
  - hue.hue_activate_scene
---

使用此动作激活 Hue 场景，相比标准场景动作提供更多控制。除了打开场景之外，你还可以启动其动态色彩调色板、设置该调色板的循环速度、调整亮度，以及选择灯光过渡所需的时间。一个常见用法是晚上启动缓慢的动态场景，早上切换到更明亮的静态场景。

此动作的目标是你要激活的 Hue 场景 {% term entity %}。这些场景实体会根据你在 Hue 应用中设置的场景自动创建。

{% include actions/ui_header.md %}

要从自动化或脚本中激活 Hue 场景：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择你要激活的 Hue 场景。
6. 在该目标显示的动作中，在 **Philips Hue** 下选择 **激活 Hue 场景**。
7. 可选地，设置过渡、动态模式、速度和亮度。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Transition:
  description: 灯光达到场景状态所需的过渡时间，以秒为单位。
  required: false
Dynamic:
  description: 在场景支持的情况下，启动场景的动态色彩调色板。
  required: false
Speed:
  description: 动态色彩调色板的循环速度。
  required: false
Brightness:
  description: 应用于场景的亮度。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `hue.activate_scene`。一个基本示例如下：

{% example %}
action: |
  action: hue.activate_scene
  target:
    entity_id: scene.living_room_energize
{% endexample %}

这会激活 `scene.living_room_energize` Hue 场景。

### YAML 中的选项

{% options_yaml %}
transition:
  description: 灯光达到场景状态所需的过渡时间，以秒为单位。
  required: false
  type: integer
dynamic:
  description: 在场景支持的情况下，启动场景的动态色彩调色板。
  required: false
  type: boolean
  default: false
speed:
  description: 动态色彩调色板的循环速度，从 0 到 100。
  required: false
  type: integer
brightness:
  description: 应用于场景的亮度，从 1 到 255。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="scene" %}

## 须知

- 动态模式和速度仅对支持动态色彩调色板的场景有效。
- 当你需要额外选项时使用此动作。如果只是要打开场景，标准的[场景动作](/home-assistant/integrations/scene/)就足够了。

{% include actions/stuck.md %}

{% include actions/related.md %}
