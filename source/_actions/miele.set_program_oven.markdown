---
title: "在烤箱上设置程序"
action: miele.set_program_oven
domain: miele
description: "在 Miele 烤箱上设置并启动一个程序。"
related_actions:
  - miele.set_program
  - miele.get_programs
---

使用此动作在 Miele 烤箱上设置并启动一个程序，可选设置目标温度和持续时间。

烤箱必须处于可接受新程序的状态。大多数烤箱必须已开机，并且许多设备需要先设置为移动启动或远程控制模式。如果烤箱不接受该程序，将显示错误。

{% include actions/ui_header.md %}

要从自动化或脚本中设置烤箱程序：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Miele: Set program on oven** 并选择它。
6. 在 **Device** 字段中选择烤箱，并输入 **Program ID**。可选设置 **Temperature** 和 **Duration**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要设置程序的 Miele 烤箱。
Program ID:
  description: 要设置的程序的 ID。要查找该 ID，请使用 [Get programs](/home-assistant/actions/miele.get_programs/) 动作，或在程序运行时获取诊断下载并读取 `state.programId.value_raw` 的值。
Temperature:
  description: 烤箱程序的目标温度，单位为摄氏度。
  required: false
Duration:
  description: 烤箱程序的持续时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `miele.set_program_oven`。一个基本示例如下：

{% example %}
action: |
  action: miele.set_program_oven
  data:
    device_id: abcde1234567890abcde1234567890ab
    program_id: 1
    temperature: 180
    duration: "01:15:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要设置程序的 Miele 烤箱的 ID。
  required: true
  type: string
program_id:
  description: 要设置的程序的 ID。要查找该 ID，请使用 `miele.get_programs` 动作，或在程序运行时获取诊断下载并读取 `state.programId.value_raw` 的值。
  required: true
  type: integer
temperature:
  description: 烤箱程序的目标温度，单位为摄氏度。介于 30 到 300 之间。
  required: false
  type: integer
duration:
  description: 烤箱程序的持续时间，格式为 `HH:MM:SS`。介于 1 分钟到 12 小时之间。
  required: false
  type: string
{% endoptions_yaml %}

此动作不支持目标。请通过 **Device** 字段选择烤箱。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
