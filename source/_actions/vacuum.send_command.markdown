---
title: "向吸尘器发送命令"
action: vacuum.send_command
domain: vacuum
description: "发送平台特定的命令。"
---

**向吸尘器发送命令**（Send command to vacuum cleaner）动作会将自定义命令（以及可选参数）直接传递给您的吸尘器，以实现平台特定的控制。

当您的吸尘器集成（integration）暴露了某些功能，但没有对应的专用 Home Assistant 动作时，可以使用它，例如切换勿扰模式或更改厂商特定的设置。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开或创建一个自动化。
3. 添加一个动作，并搜索 **向吸尘器发送命令**。
4. 输入所需的命令。
5. 可选：添加参数。
6. 选择吸尘器目标并保存。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.send_command
  target:
    entity_id: vacuum.upstairs
  data:
    command: set_do_not_disturb
    params:
      enabled: true
{% endexample %}

这会向 `vacuum.upstairs` 发送 `set_do_not_disturb` 命令。

### YAML 中的选项

{% options_yaml %}
target:
  description: 接收命令的吸尘器。
  required: false
  type: map
command:
  description: 吸尘器平台所期望的命令名称（字符串）。
  required: true
  type: string
params:
  description: （可选）命令的参数（YAML 或 JSON 映射）。
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- 平台特定的命令可能没有文档记录。请查阅您所用集成的文档，了解命令名称和参数。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间开启勿扰模式

一些吸尘器平台支持通过自定义命令开启勿扰（Do Not Disturb）模式。此自动化每晚发送该命令，让机器人在睡眠时段保持安静。

- **触发器**：时间：23:00
- **动作**：向吸尘器发送命令
  - **目标**：楼上的吸尘器
  - **命令**：`set_do_not_disturb`

{% details "发送自定义吸尘器命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Vacuum Do Not Disturb at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: vacuum.send_command
      target:
        entity_id: vacuum.upstairs
      data:
        command: set_do_not_disturb
        params:
          enabled: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
