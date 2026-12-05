---
title: "设置暂停时间"
action: wilight.set_pause_time
domain: wilight
description: "设置 WiLight 灌溉浇水的暂停时长。"
---

使用此动作设置 WiLight 灌溉暂停开关暂停浇水的时长。

{% include actions/ui_header.md %}

要在自动化或脚本中设置暂停时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择 WiLight 暂停开关。
6. 在该目标显示的动作中，在 **WiLight** 下，选择 **Set pause time**。
7. 输入暂停时长。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 暂停时长（小时）。取值必须在 1 到 24 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `wilight.set_pause_time`。一个基本示例如下：

{% example %}
action: |
  action: wilight.set_pause_time
  target:
    entity_id: switch.irrigation_pause
  data:
    pause_time: 4
{% endexample %}

这会将 `switch.irrigation_pause` 的暂停时间设置为 4 小时。

### YAML 中的选项

{% options_yaml %}
pause_time:
  description: 暂停时长（小时）。取值必须在 1 到 24 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

## 了解更多

此动作适用于 WiLight 暂停开关实体。暂停开关还支持标准开关动作，例如打开和关闭。

{% include actions/stuck.md %}

{% include actions/related.md %}
