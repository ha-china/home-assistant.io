---
title: "调用自定义函数"
action: envisalink.invoke_custom_function
domain: envisalink
description: "在 DSC 报警面板上触发 PGM 输出。"
related_actions:
  - envisalink.alarm_keypress
---

使用此动作在 DSC 报警面板上触发 PGM（可编程）输出，例如激活连接到面板的继电器或辅助输出。

{% include actions/ui_header.md %}

要在自动化或脚本中触发 PGM 输出：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Envisalink: 调用自定义函数**。
6. 输入要触发的 **分区** 和 **PGM** 输出编号。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Partition:
  description: 要在其上触发 PGM 输出的报警面板分区。通常为 1。
  required: true
PGM:
  description: 要在报警面板上触发的 PGM 输出编号（1-4）。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `envisalink.invoke_custom_function`：

{% example %}
action: |
  action: envisalink.invoke_custom_function
  data:
    partition: "1"
    pgm: 2
{% endexample %}

这将在分区 1 上触发 PGM 输出 2。

### YAML 中的选项

{% options_yaml %}
partition:
  description: 要在其上触发 PGM 输出的报警面板分区。通常为 1。
  required: true
  type: string
pgm:
  description: 要在报警面板上触发的 PGM 输出编号（1-4）。
  required: true
  type: integer
{% endoptions_yaml %}

## 小贴士

- 此动作仅适用于 DSC 面板。
- 您必须在集成配置中设置报警面板的 `code` 参数，此动作才能正常工作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：触发辅助输出

当输入布尔辅助元素被打开时，触发 PGM 输出以激活连接到面板的辅助输出，例如打开大门的继电器。

- **触发器**：状态改变：大门按钮打开
- **动作**：Envisalink: 调用自定义函数
  - **Partition**: `1`
  - **PGM**: `2`

{% details "显示示例 YAML" %}

{% example %}
automation: |
    alias: "Open the gate with a PGM output"
    triggers:
      - trigger: state
        entity_id: input_boolean.gate_button
        to: "on"
    actions:
      - action: envisalink.invoke_custom_function
        data:
          partition: "1"
          pgm: 2
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
