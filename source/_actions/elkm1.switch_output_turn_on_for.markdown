---
title: "开关输出定时开启"
action: elkm1.switch_output_turn_on_for
domain: elkm1
description: "将 Elk-M1 输出开启一段设定的时长。"
---

**Elk-M1 Control: Switch output turn on for** 动作会开启一个 Elk-M1 输出，并在您设定的时长后自动将其关闭。

当您希望自动化在固定时间内激活某个输出时，此功能非常有用，例如脉冲触发继电器、触发大门，或让警报器响几秒钟。

{% include actions/targets.md domain="switch" %}

{% include actions/ui_header.md %}

要在自动化或脚本中将输出开启一段设定的时长：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Switch output turn on for**。
6. 选择 Elk-M1 输出，然后输入 **时长**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 输出保持开启的时长，范围为 1 秒到 65535 秒。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `elkm1.switch_output_turn_on_for`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.switch_output_turn_on_for
  target:
    entity_id: switch.elkm1_output_1
  data:
    duration: "00:00:30"
{% endexample %}

这会将所选输出开启 30 秒，然后自动关闭。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    输出保持开启的时长，范围为 1 秒到 65535 秒。您可以
    以秒数或 `HH:MM:SS` 时长的形式输入该值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
