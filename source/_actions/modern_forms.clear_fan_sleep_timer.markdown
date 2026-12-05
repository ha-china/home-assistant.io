---
title: "清除风扇睡眠定时器"
action: modern_forms.clear_fan_sleep_timer
domain: modern_forms
description: "清除 Modern Forms 风扇上的睡眠定时器。"
related_actions:
  - modern_forms.set_fan_sleep_timer
  - modern_forms.clear_light_sleep_timer
---

使用此动作可清除 Modern Forms 风扇上的睡眠定时器。清除定时器不会关闭风扇，只会取消待执行的定时器。

并非所有风扇型号都支持睡眠定时器。在不支持睡眠定时器的风扇上，此动作会失败并报错。

{% include actions/ui_header.md %}

要从自动化或脚本中清除风扇睡眠定时器：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 Modern Forms 风扇。
6. 从该目标显示的动作中，在 **Modern Forms** 下选择 **清除风扇睡眠定时器**。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `modern_forms.clear_fan_sleep_timer`。一个基本示例如下：

{% example %}
action: |
  action: modern_forms.clear_fan_sleep_timer
  target:
    entity_id: fan.bedroom
{% endexample %}

{% include actions/targets.md domain="fan" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
