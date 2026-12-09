---
title: "切换输出端口"
action: lcn.output_toggle
domain: lcn
description: "切换输出端口的状态。"
related_actions:
  - lcn.output_abs
  - lcn.output_rel
  - lcn.pck
---

此动作可将 LCN 模块上的输出端口在开和关之间切换。如果输出当前处于关闭状态，则会打开，反之亦然。

{% include actions/ui_header.md %}

要在自动化或脚本中切换输出端口：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: Toggle output**。
6. 在 **Device** 字段中选择 LCN 模块或分组，并选择 **Output** 端口。
7. 选择 **Save**。

此动作不支持目标（target）。您需要通过 **Device** 字段来选择 LCN 模块或分组。

### 界面中的选项

{% options_ui %}
Device:
  description: 要发送命令的 LCN 模块或分组。
  required: true
Output:
  description: "模块的输出端口。可选值：`output1`、`output2`、`output3`、`output4`。"
  required: true
Transition:
  description: 过渡（渐变）时间（以秒为单位），范围为 0 到 486。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lcn.output_toggle`。一个基本示例如下：

{% example %}
action: |
  action: lcn.output_toggle
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    output: output1
{% endexample %}

这将切换所选模块的输出端口 1。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
output:
  description: >
    模块的输出端口。请参见 [Ports](/home-assistant/integrations/lcn/#ports)。
  required: true
  type: string
transition:
  description: >
    过渡（渐变）时间（以秒为单位），范围为 0 到 486。
  required: false
  default: 0
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
