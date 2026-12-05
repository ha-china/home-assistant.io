---
title: "切换提示音"
action: alarmdecoder.alarm_toggle_chime
domain: alarmdecoder
description: "切换 AlarmDecoder 报警面板上的提示音。"
related_actions:
  - alarmdecoder.alarm_keypress
---

使用此操作向您的 AlarmDecoder 报警面板发送切换提示音命令，从而开启或关闭提示音。

{% include actions/ui_header.md %}

要从自动化或脚本中切换提示音：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要切换提示音的报警面板。
6. 在该目标显示的动作中，选择 **Toggle chime**。
7. 输入用于切换提示音的 **Code**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Code:
  description: 用于切换报警控制面板提示音的代码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `alarmdecoder.alarm_toggle_chime`。一个基本示例如下：

{% example %}
action: |
  action: alarmdecoder.alarm_toggle_chime
  target:
    entity_id: alarm_control_panel.alarm_panel
  data:
    code: "1234"
{% endexample %}

这将切换报警面板上的提示音。

### YAML 中的选项

{% options_yaml %}
code:
  description: 用于切换报警控制面板提示音的代码。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="alarm_control_panel" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
