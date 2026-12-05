---
title: "紧急报警"
action: ness_alarm.panic
domain: ness_alarm
description: "在 Ness 报警面板上触发紧急报警。"
related_actions:
  - ness_alarm.aux
---

**Ness Alarm: Panic** 动作会使用用户码在您的 Ness 报警面板上触发紧急报警。

当您需要一种快速触发报警的方式时，这非常实用，例如在紧急情况下通过仪表盘按钮或壁挂式平板电脑触发。

{% include actions/ui_header.md %}

要从自动化或脚本中触发紧急报警：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Ness Alarm: Panic**。
6. 输入用于触发紧急报警的用户 **码**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Code:
  description: 用于触发紧急报警的用户码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ness_alarm.panic`。一个基本示例如下：

{% example %}
action: |
  action: ness_alarm.panic
  data:
    code: "1234"
{% endexample %}

这会在报警面板上触发紧急报警。

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    用于触发紧急报警的用户码。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮触发紧急报警

当仪表盘按钮被按下时，在报警面板上触发紧急报警。

- **触发器**：状态改变
  - **实体**：Panic 辅助元素
- **动作**：Ness Alarm: Panic

{% details "通过按钮触发紧急报警的 YAML 示例" %}

{% example %}
automation: |
  alias: "Panic button"
  triggers:
    - trigger: state
      entity_id: input_button.panic
  actions:
    - action: ness_alarm.panic
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
