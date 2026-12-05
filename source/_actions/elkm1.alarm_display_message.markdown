---
title: "警报显示消息"
action: elkm1.alarm_display_message
domain: elkm1
description: "在 Elk-M1 区域的键盘上显示一条文本消息。"
related_actions:
  - elkm1.speak_phrase
  - elkm1.speak_word
---

**Elk-M1 Control: Alarm display message** 动作会在 Elk-M1 区域的键盘上显示最多两行文本。你可以控制消息在屏幕上停留的时长、键盘是否发出提示音，以及消息如何被清除。

当你希望自动化在键盘上留下一条备注时，这很有用，例如提醒、状态消息或回家欢迎语。

{% include actions/targets.md domain="alarm_control_panel" %}

{% include actions/ui_header.md %}

要从自动化或脚本中显示消息：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你要设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Elk-M1 Control: Alarm display message**。
6. 选择 Elk-M1 区域，然后输入消息文本和任何选项。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Line 1:
  description: 第一行最多 16 个字符的文本。更长的文本会被截断。
  required: false
Line 2:
  description: 第二行最多 16 个字符的文本。更长的文本会被截断。
  required: false
Clear:
  description: "消息如何被清除：`0` 清除消息，`1` 使用 `*` 键清除消息，`2` 显示直到超时。"
  required: false
Beep:
  description: 显示消息时键盘是否发出提示音。
  required: false
Timeout:
  description: 显示消息的时长，以秒为单位。使用 `0` 表示永久显示。最大值为 65535。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `elkm1.alarm_display_message`。一个基本示例如下所示：

{% example %}
action: |
  action: elkm1.alarm_display_message
  target:
    entity_id: alarm_control_panel.home
  data:
    line1: "Welcome home"
    line2: "Have a great day"
{% endexample %}

这会在该区域的键盘上显示两行消息，直到超时。

### YAML 中的选项

{% options_yaml %}
line1:
  description: >
    第一行最多 16 个字符的文本。更长的文本会被截断。
  required: false
  type: string
  default: ""
line2:
  description: >
    第二行最多 16 个字符的文本。更长的文本会被截断。
  required: false
  type: string
  default: ""
clear:
  description: >
    消息如何被清除：`0` 清除消息，`1` 使用 `*` 键清除
    消息，`2` 显示直到超时。
  required: false
  type: integer
  default: 2
beep:
  description: >
    显示消息时键盘是否发出提示音。
  required: false
  type: boolean
  default: false
timeout:
  description: >
    显示消息的时长，以秒为单位。使用 `0` 表示永久显示。最大值为
    65535。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
