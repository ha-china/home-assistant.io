---
title: "输出绝对亮度"
action: lcn.output_abs
domain: lcn
description: "以百分比设置输出端口的绝对亮度。"
related_actions:
  - lcn.output_rel
  - lcn.output_toggle
  - lcn.pck
---

此动作将 LCN 模块上某个输出端口的亮度设置为固定百分比。可用它直接驱动可调光输出，例如将灯光精确设置为 60%。

{% include actions/ui_header.md %}

要从自动化或脚本中设置输出端口的绝对亮度：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: Output absolute brightness**。
6. 在 **Device** 字段中选择 LCN 模块或组，选择 **Output** 端口，并设置 **Brightness**。
7. 选择 **Save**。

此动作不支持目标（target）。你需要通过 **Device** 字段选择 LCN 模块或组。

### 界面中的选项

{% options_ui %}
Device:
  description: 要发送命令到的 LCN 模块或组。
  required: true
Output:
  description: "模块的输出端口。以下之一：`output1`、`output2`、`output3`、`output4`。"
  required: true
Brightness:
  description: 绝对亮度，以百分比表示，范围为 0 到 100。
  required: true
Transition:
  description: 过渡（渐变）时间，以秒为单位，范围为 0 到 486。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `lcn.output_abs`。一个基本示例如下：

{% example %}
action: |
  action: lcn.output_abs
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    output: output1
    brightness: 100
{% endexample %}

这会将所选模块的输出端口 1 设置为全亮度。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或组的设备 ID。
  required: true
  type: string
output:
  description: >
    模块的输出端口。请参阅 [端口](/home-assistant/integrations/lcn/#ports)。
  required: true
  type: string
brightness:
  description: >
    绝对亮度，以百分比表示，范围为 0 到 100。
  required: true
  type: integer
transition:
  description: >
    过渡（渐变）时间，以秒为单位，范围为 0 到 486。
  required: false
  default: 0
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
