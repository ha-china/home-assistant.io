---
title: "定时开启"
action: switcher_kis.turn_on_with_timer
domain: switcher_kis
description: "在设定的分钟数内开启 Switcher 电源设备。"
---

使用此动作通过定时器开启 Switcher 电源设备。定时器结束后，设备会自动关闭。这不会影响设备的自动关闭设置。

{% include actions/ui_header.md %}

要从自动化或脚本中通过定时器开启设备：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Switcher: Turn on with timer**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Switcher 设备。
7. 以分钟为单位输入 **Timer**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Timer:
  description: 设备保持开启的时长，以分钟为单位。必须在 1 到 150 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `switcher_kis.turn_on_with_timer`。一个基本示例如下：

{% example %}
action: |
  action: switcher_kis.turn_on_with_timer
  target:
    entity_id: switch.switcher_kis_boiler
  data:
    timer_minutes: 90
{% endexample %}

这会将设备开启 90 分钟，之后设备会自动关闭。

### YAML 中的选项

{% options_yaml %}
timer_minutes:
  description: >
    设备保持开启的时长，以分钟为单位。必须在 1 到 150 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Switcher switch" example="switch.switcher_kis_boiler" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
