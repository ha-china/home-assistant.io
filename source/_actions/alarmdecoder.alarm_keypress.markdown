---
title: "按键"
action: alarmdecoder.alarm_keypress
domain: alarmdecoder
description: "向 AlarmDecoder 报警面板发送自定义按键。"
related_actions:
  - alarmdecoder.alarm_toggle_chime
---

使用此操作向您的 AlarmDecoder 报警面板发送一串字符，就像您在键盘上按下了这些按键一样。

{% include actions/ui_header.md %}

要从自动化或脚本中发送按键：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要向其发送按键的报警面板。
6. 在该目标显示的动作中，选择 **Key press**。
7. 在 **Key press** 字段中，输入要发送的字符串。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Key press:
  description: 要发送到报警面板的字符串。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `alarmdecoder.alarm_keypress`。一个基本示例如下：

{% example %}
action: |
  action: alarmdecoder.alarm_keypress
  target:
    entity_id: alarm_control_panel.alarm_panel
  data:
    keypress: "*71"
{% endexample %}

这会向报警面板发送按键序列 `*71`。

### YAML 中的选项

{% options_yaml %}
keypress:
  description: 要发送到报警面板的字符串。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="alarm_control_panel" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
