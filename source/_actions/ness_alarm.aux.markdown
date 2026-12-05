---
title: "Aux"
action: ness_alarm.aux
domain: ness_alarm
description: "更改 Ness 报警面板上辅助输出的状态。"
related_actions:
  - ness_alarm.panic
---

**Ness Alarm: Aux** 动作会更改 Ness 报警面板上辅助输出的状态。这需要 PCB 版本 7.8 或更高版本。

当您想通过 Home Assistant 驱动一个额外的输出时，这个功能非常实用，例如切换连接到面板某个辅助输出的门闸继电器或警笛。

{% include actions/ui_header.md %}

要在自动化或脚本中更改辅助输出：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Ness Alarm: Aux**。
6. 输入您要更改的 **Output ID**，并将 **State** 设置为开或关。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Output ID:
  description: 您要更改的辅助输出。1 到 8 之间的数字。
  required: true
State:
  description: 输出的开或关状态。当 P14xE 8E 启用时，打开会使输出按 P14(x+4)E 中设置的时间进行脉冲输出。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ness_alarm.aux`。一个基本示例如下：

{% example %}
action: |
  action: ness_alarm.aux
  data:
    output_id: 1
{% endexample %}

这会打开辅助输出 1。

### YAML 中的选项

{% options_yaml %}
output_id:
  description: >
    您要更改的辅助输出。1 到 8 之间的数字。
  required: true
  type: integer
state:
  description: >
    输出的开（`true`）或关（`false`）状态。当 P14xE 8E 启用时，打开
    会使输出按 P14(x+4)E 中设置的时间进行脉冲输出。
  required: false
  default: true
  type: boolean
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用辅助元素切换辅助输出

当开关辅助元素打开时，打开面板上的辅助输出 1。

- **触发器**：状态改变
  - **实体**：门闸继电器辅助元素
  - **到**：开
- **动作**：Ness Alarm: Aux

{% details "切换辅助输出的 YAML 示例" %}

{% example %}
automation: |
  alias: "Drive Ness aux output"
  triggers:
    - trigger: state
      entity_id: input_boolean.gate_relay
      to: "on"
  actions:
    - action: ness_alarm.aux
      data:
        output_id: 1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
