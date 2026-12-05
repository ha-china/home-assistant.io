---
title: "发送文本"
action: vizio.send_text
domain: vizio
description: "在 VIZIO SmartCast 设备上当前获得焦点的屏幕字段中输入文本。"
---

**VIZIO SmartCast: 发送文本**动作会在您的 VIZIO SmartCast 设备上当前获得焦点的屏幕字段中输入文本——例如，应用中的搜索框或登录表单。字符使用与官方 SmartCast 应用相同的键盘编码发送，因此它们会像常规按键一样按顺序到达。

仅支持 ASCII 字符。这也是输入数字（例如 PIN 码或频道号）最可靠的方式，因为在 SmartCast 设备上，遥控器的数字键码并不是数字键。

{% include actions/ui_header.md %}

要从自动化或脚本中发送文本：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **VIZIO SmartCast: Send text**。
6. 选择您设备的媒体播放器实体作为目标，并输入要键入的 **Text**。
7. 选择 **Save**。

此动作以您的 VIZIO SmartCast 设备的媒体播放器实体为目标。

### UI 中的选项

{% options_ui %}
Text:
  description: 要键入的文本。仅支持 ASCII 字符。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `vizio.send_text`。一个基本示例如下：

{% example %}
action: |
  action: vizio.send_text
  target:
    entity_id: media_player.vizio_smartcast
  data:
    text: "stranger things"
{% endexample %}

这会在电视上打开的搜索字段中键入 "stranger things"。

### YAML 中的选项

{% options_yaml %}
text:
  description: >
    要键入的文本。仅支持 ASCII 字符。
  required: true
  type: string
{% endoptions_yaml %}
