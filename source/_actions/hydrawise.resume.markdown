---
title: "恢复自动浇水"
action: hydrawise.resume
domain: hydrawise
description: "恢复某个灌溉区域的自动浇水计划。"
related_actions:
  - hydrawise.suspend
  - hydrawise.start_watering
---

**Hunter Hydrawise：恢复自动浇水** 动作会在某个灌溉区域的自动浇水计划被暂停后重新启动该计划。

当你希望让某个区域提前恢复正常计划时，这会很方便。例如，在干旱期再次到来时立即恢复浇水，而不必等待暂停到期。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复浇水：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择该灌溉区域的 **浇水** 二进制传感器。
6. 从该目标显示的动作中，在 **Hunter Hydrawise** 下，选择 **恢复自动浇水**。
7. 选择 **保存**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `hydrawise.resume`。一个基本示例如下所示：

{% example %}
action: |
  action: hydrawise.resume
  target:
    entity_id: binary_sensor.front_lawn_watering
{% endexample %}

这会恢复前草坪区域的自动浇水。

此动作在 YAML 中没有其他选项。

{% include actions/targets.md entity_type="Hydrawise zone watering sensor" example="binary_sensor.front_lawn_watering" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
