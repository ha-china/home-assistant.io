---
title: "设置程序"
action: miele.set_program
domain: miele
description: "在 Miele 电器上设置并启动程序。"
related_actions:
  - miele.set_program_oven
  - miele.get_programs
---

使用此动作在 Miele 电器上设置并启动程序，例如按计划时间启动洗衣机。

电器必须处于可以接受新程序的状态。大多数洗衣机必须处于开机状态，而且许多电器必须首先设置为移动启动或远程控制模式。如果电器不接受该程序，则会显示错误。

{% include actions/ui_header.md %}

要从自动化或脚本中设置程序：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。当其他内容调用它们时，它们就会运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Miele: Set program** 并选择它。
6. 在 **Device** 字段中选择电器，并输入 **Program ID**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要在其上设置程序的 Miele 电器。
Program ID:
  description: 要设置的程序的 ID。要查找该 ID，请使用 [Get programs](/home-assistant/actions/miele.get_programs/) 动作，或在程序运行时获取诊断下载并读取 `state.programId.value_raw` 的值。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `miele.set_program`。一个基本示例如下所示：

{% example %}
action: |
  action: miele.set_program
  data:
    device_id: abcde1234567890abcde1234567890ab
    program_id: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要在其上设置程序的 Miele 电器的 ID。
  required: true
  type: string
program_id:
  description: 要设置的程序的 ID。要查找该 ID，请使用 `miele.get_programs` 动作，或在程序运行时获取诊断下载并读取 `state.programId.value_raw` 的值。
  required: true
  type: integer
{% endoptions_yaml %}

此动作不支持目标。请通过 **Device** 字段选择电器。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
