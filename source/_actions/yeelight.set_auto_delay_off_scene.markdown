---
title: "设置自动延时关闭场景"
action: yeelight.set_auto_delay_off_scene
domain: yeelight
description: "以设定的亮度打开 Yeelight 灯，并安排其在延时后关闭。"
related_actions:
  - yeelight.set_color_temp_scene
  - yeelight.set_color_scene
  - yeelight.set_color_flow_scene
---

**Yeelight: 设置自动延时关闭场景**动作会以设定的亮度打开 Yeelight 灯，并安排其在指定的分钟数后再次关闭。如果灯处于关闭状态，则会将其打开。

这可以用作内置的睡眠定时器，例如以较低的亮度打开灯，并在您入睡后自动关闭。

{% include actions/ui_header.md %}

要在自动化或脚本中设置自动延时关闭场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择**设置自动延时关闭场景**。
7. 输入**分钟数**和**亮度**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Minutes:
  description: 自动关闭灯之前等待的时间，范围为 1 到 60。
  required: true
Brightness:
  description: 要设置的亮度，范围为 1 到 100。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `yeelight.set_auto_delay_off_scene`。一个基本示例如下：

{% example %}
action: |
  action: yeelight.set_auto_delay_off_scene
  target:
    entity_id: light.bedroom
  data:
    minutes: 30
    brightness: 20
{% endexample %}

### YAML 中的选项

{% options_yaml %}
minutes:
  description: 自动关闭灯之前等待的时间，范围为 1 到 60。
  required: true
  type: integer
brightness:
  description: 要设置的亮度，范围为 1 到 100。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
