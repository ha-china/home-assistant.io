---
title: "报警键盘输入"
action: envisalink.alarm_keypress
domain: envisalink
description: "向 Envisalink 报警面板发送自定义键盘输入。"
related_actions:
  - envisalink.invoke_custom_function
---

使用此动作向您的 Envisalink 报警面板发送一串键盘输入，例如输入无法通过标准动作执行的特殊命令序列。

{% include actions/ui_header.md %}

要从自动化或脚本中发送键盘输入：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Envisalink: Alarm keypress**。
6. 选择报警控制面板 **实体**，并输入要发送的 **键盘输入** 字符串。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，您可以在 **实体** 字段中选择报警控制面板。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 要接收键盘输入的报警控制面板。
  required: true
Keypress:
  description: 要发送到报警面板的字符串（1-6 个字符）。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `envisalink.alarm_keypress`：

{% example %}
action: |
  action: envisalink.alarm_keypress
  data:
    entity_id: alarm_control_panel.home_alarm
    keypress: "*71"
{% endexample %}

这会向报警面板发送键盘输入序列 `*71`。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要接收键盘输入的报警控制面板。
  required: true
  type: string
keypress:
  description: 要发送到报警面板的字符串（1-6 个字符）。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作适用于 DSC 面板，并已确认适用于 Honeywell Vista-20P（也称为 First Alert FA-168）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在就寝时间发送命令序列

每晚向面板发送自定义键盘输入序列，例如激活无法通过标准动作执行的特殊布防模式。

- **触发器**：时间：23:00:00
- **动作**：Envisalink: Alarm keypress
  - **实体**：您的报警控制面板
  - **键盘输入**：`*71`

{% details "Show example YAML" %}

{% example %}
automation: |
    alias: "Send the night command sequence"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: envisalink.alarm_keypress
        data:
          entity_id: alarm_control_panel.home_alarm
          keypress: "*71"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
