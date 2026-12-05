---
title: "清除灯光睡眠定时器"
action: modern_forms.clear_light_sleep_timer
domain: modern_forms
description: "清除 Modern Forms 风扇灯光上的睡眠定时器。"
related_actions:
  - modern_forms.set_light_sleep_timer
  - modern_forms.clear_fan_sleep_timer
---

使用此动作清除 Modern Forms 风扇灯光上的睡眠定时器。清除定时器不会关闭灯光，只会取消待执行的定时器。

并非所有风扇型号都支持睡眠定时器。在不支持睡眠定时器的风扇上，此动作会失败并报错。

{% include actions/ui_header.md %}

要在自动化或脚本中清除灯光睡眠定时器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 Modern Forms 风扇灯光。
6. 在该目标显示的动作中，在 **Modern Forms** 下，选择 **清除灯光睡眠定时器**。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `modern_forms.clear_light_sleep_timer`。一个基本示例如下：

{% example %}
action: |
  action: modern_forms.clear_light_sleep_timer
  target:
    entity_id: light.bedroom
{% endexample %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
