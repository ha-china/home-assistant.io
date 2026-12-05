---
title: "设置灯光睡眠定时器"
action: modern_forms.set_light_sleep_timer
domain: modern_forms
description: "在 Modern Forms 风扇的灯光上设置睡眠定时器。"
related_actions:
  - modern_forms.clear_light_sleep_timer
  - modern_forms.set_fan_sleep_timer
---

使用此动作在 Modern Forms 风扇的灯光上设置睡眠定时器。当定时器到期时，灯光会关闭。

并非所有风扇型号都支持睡眠定时器。在不支持睡眠定时器的风扇上，此动作会失败并报错。

{% include actions/ui_header.md %}

要从自动化或脚本中设置灯光睡眠定时器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 Modern Forms 风扇灯。
6. 在该目标显示的动作中，在 **Modern Forms** 下，选择 **设置灯光睡眠定时器**。
7. 输入以分钟为单位的 **睡眠时间**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Sleep time:
  description: 定时器的分钟数，范围为 1 到 1440（一天）。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `modern_forms.set_light_sleep_timer`。一个基本示例如下：

{% example %}
action: |
  action: modern_forms.set_light_sleep_timer
  target:
    entity_id: light.bedroom
  data:
    sleep_time: 30
{% endexample %}

这将在 30 分钟后关闭灯光。

### YAML 中的选项

{% options_yaml %}
sleep_time:
  description: >
    定时器的分钟数，范围为 1 到 1440（一天）。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：睡前阅读灯先调暗后关闭

此自动化每晚在卧室风扇灯上设置一个 30 分钟的睡眠定时器，让您可以在灯光自动关闭前阅读一段时间。

- **触发器**：时间
  - **在时间**：`22:30`
- **动作**：Modern Forms：设置灯光睡眠定时器

{% details "YAML example for a nightly light sleep timer" %}

{% example %}
automation: |
  alias: "Bedroom reading light sleep timer"
  triggers:
    - trigger: time
      at: "22:30:00"
  actions:
    - action: modern_forms.set_light_sleep_timer
      target:
        entity_id: light.bedroom
      data:
        sleep_time: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
