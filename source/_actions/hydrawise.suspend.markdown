---
title: "暂停自动浇水"
action: hydrawise.suspend
domain: hydrawise
description: "将灌溉区域的自动浇水计划暂停到指定的日期和时间。"
related_actions:
  - hydrawise.resume
  - hydrawise.start_watering
---

**Hunter Hydrawise：暂停自动浇水** 动作会将某个灌溉区域的自动浇水计划暂停到你选择的日期和时间。

当你想暂时停止浇水一段时间时，这会很有用，例如在阴雨周末暂停某个区域，或在重新播种部分草坪期间暂停浇水。暂停结束后，自动浇水会自行恢复。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停浇水：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择该灌溉区域的 **浇水** 二元传感器。
6. 从该目标显示的动作中，在 **Hunter Hydrawise** 下，选择 **暂停自动浇水**。
7. 设置 **直到** 日期和时间。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Until:
  description: 自动浇水应恢复的日期和时间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `hydrawise.suspend`。一个基本示例如下所示：

{% example %}
action: |
  action: hydrawise.suspend
  target:
    entity_id: binary_sensor.front_lawn_watering
  data:
    until: "2024-08-30 08:30:00"
{% endexample %}

这会将前院区域的自动浇水暂停到 8 月 30 日早晨。

### YAML 中的选项

{% options_yaml %}
until:
  description: >
    自动浇水应恢复的日期和时间，格式为
    YYYY-MM-DD HH:MM:SS。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Hydrawise zone watering sensor" example="binary_sensor.front_lawn_watering" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
