---
title: "设置颜色场景"
action: yeelight.set_color_scene
domain: yeelight
description: "将 Yeelight 灯设置为特定的 RGB 颜色和亮度。"
related_actions:
  - yeelight.set_hsv_scene
  - yeelight.set_color_temp_scene
  - yeelight.set_color_flow_scene
---

**Yeelight: 设置颜色场景**动作将 Yeelight 灯设置为特定的 RGB 颜色和亮度。如果灯处于关闭状态，则会将其打开。

这适用于一步到位地调用喜欢的颜色和亮度组合，例如作为观影或放松场景的一部分。

{% include actions/ui_header.md %}

要在自动化或脚本中设置颜色场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择**设置颜色场景**。
7. 输入 **RGB 颜色**和**亮度**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
RGB color:
  description: 要设置的颜色，以 0 到 255 之间的红、绿、蓝数值表示。
  required: true
Brightness:
  description: 要设置的亮度，范围为 1 到 100。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yeelight.set_color_scene`。一个基本示例如下：

{% example %}
action: |
  action: yeelight.set_color_scene
  target:
    entity_id: light.living_room
  data:
    rgb_color: [255, 100, 0]
    brightness: 80
{% endexample %}

### YAML 中的选项

{% options_yaml %}
rgb_color:
  description: 要设置的颜色，以 0 到 255 之间的红、绿、蓝数值表示。
  required: true
  type: list
brightness:
  description: 要设置的亮度，范围为 1 到 100。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
