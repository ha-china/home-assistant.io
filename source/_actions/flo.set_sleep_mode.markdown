---
title: "设置睡眠模式"
action: flo.set_sleep_mode
domain: flo
description: "将 Flo by Moen 设备置于睡眠模式，持续指定的时间。"
related_actions:
  - flo.set_away_mode
  - flo.set_home_mode
  - flo.run_health_test
---

使用此动作将 Flo by Moen 设备置于睡眠模式，持续指定的时间。在睡眠模式期间，Flo 会暂停其监控规则。当持续时间结束后，设备会恢复为您选择的模式。

{% include actions/ui_header.md %}

要从自动化或脚本中设置睡眠模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Flo 设备。
6. 在该目标显示的动作中，在 **Flo** 下，选择 **Set sleep mode**。
7. 输入 **Sleep minutes** 和 **Revert to mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Sleep minutes:
  description: 设备保持睡眠模式的时长，以分钟为单位。可选择 120（2 小时）、1440（1 天）或 4320（3 天）。
  required: true
Revert to mode:
  description: 睡眠持续时间结束后设备恢复到的模式。可选择 away 或 home。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `flo.set_sleep_mode`。一个基本示例如下：

{% example %}
action: |
  action: flo.set_sleep_mode
  target:
    entity_id: switch.flo_shutoff_valve
  data:
    sleep_minutes: 120
    revert_to_mode: home
{% endexample %}

这会将设备置于睡眠模式 2 小时，之后恢复为 home 模式。

### YAML 中的选项

{% options_yaml %}
sleep_minutes:
  description: >
    设备保持睡眠模式的时长，以分钟为单位。可选择 120（2 小时）、
    1440（1 天）或 4320（3 天）。
  required: true
  type: integer
revert_to_mode:
  description: >
    睡眠持续时间结束后设备恢复到的模式。可选择 away 或
    home。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
