---
title: "添加奖励时间"
action: nintendo_parental_controls.add_bonus_time
domain: nintendo_parental_controls
description: "为 Nintendo Switch 添加奖励屏幕时间。"
---

**Nintendo Switch 家长控制：添加奖励时间**动作会在 Nintendo Switch 允许的最大屏幕时间基础上，额外授予更多屏幕时间。

当您希望自动化（automation）奖励一点额外的游戏时间时，这会很有用，例如在完成家务之后或在特殊场合。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体（entity）或标签，而是通过**设备**选项来选择要授予奖励时间的 Nintendo Switch。

{% include actions/ui_header.md %}

要从自动化或脚本中添加奖励时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：添加奖励时间**。
6. 选择**设备**，然后输入**奖励时间**。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要添加奖励时间的 Nintendo Switch。
Bonus time:
  description: 要添加的奖励时间，以分钟为单位，范围为 5 到 30。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nintendo_parental_controls.add_bonus_time`。一个基本示例如下：

{% example %}
action: |
  action: nintendo_parental_controls.add_bonus_time
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    bonus_time: 15
{% endexample %}

这会为所选的 Nintendo Switch 添加 15 分钟的奖励屏幕时间。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要添加奖励时间的 Nintendo Switch 设备的 ID。
  required: true
  type: string
bonus_time:
  description: >
    要添加的奖励时间，以分钟为单位，范围为 5 到 30。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：完成家务后奖励额外时间

此自动化会在跟踪已完成家务的辅助元素（helper）被打开时，授予 15 分钟的额外屏幕时间。

- 触发器：家务完成辅助元素打开
- 动作：为 Nintendo Switch 添加奖励时间
  - 设备：孩子的 Nintendo Switch
  - 奖励时间：`15`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Bonus screen time for finished chores"
  triggers:
    - trigger: state
      entity_id: input_boolean.chores_done
      to: "on"
  actions:
    - action: nintendo_parental_controls.add_bonus_time
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        bonus_time: 15
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
