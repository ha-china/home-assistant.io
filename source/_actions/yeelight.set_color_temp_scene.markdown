---
title: "设置色温场景"
action: yeelight.set_color_temp_scene
domain: yeelight
description: "将 Yeelight 灯设置为特定的色温和亮度。"
related_actions:
  - yeelight.set_color_scene
  - yeelight.set_hsv_scene
  - yeelight.set_auto_delay_off_scene
---

**Yeelight: 设置色温场景**动作将 Yeelight 灯设置为特定的色温和亮度。如果灯处于关闭状态，则会将其打开。

这适用于唤起您喜爱的白色色调，例如晚间的暖光或专注工作时的冷光。

{% include actions/ui_header.md %}

要从自动化或脚本中设置色温场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择**设置色温场景**。
7. 输入**开尔文**值和**亮度**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Kelvin:
  description: 要设置的色温，单位为开尔文（Kelvin），范围在 1700 到 6500 之间。
  required: true
Brightness:
  description: 要设置的亮度，范围从 1 到 100。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `yeelight.set_color_temp_scene`。一个基本示例如下：

{% example %}
action: |
  action: yeelight.set_color_temp_scene
  target:
    entity_id: light.living_room
  data:
    kelvin: 2700
    brightness: 80
{% endexample %}

### YAML 中的选项

{% options_yaml %}
kelvin:
  description: 要设置的色温，单位为开尔文（Kelvin），范围在 1700 到 6500 之间。
  required: true
  type: integer
brightness:
  description: 要设置的亮度，范围从 1 到 100。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
