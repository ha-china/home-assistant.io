---
title: "关闭脚本"
action: script.turn_off
domain: script
description: "停止正在运行的脚本。"
related_actions:
  - script.turn_on
  - script.toggle
---

使用此动作可以停止当前正在运行的脚本。脚本会在当前位置停止，其序列中剩余的动作将被跳过。

如果脚本未在运行，则不会发生任何事情。

{% include actions/ui_header.md %}

要从自动化或脚本中停止脚本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要停止的脚本。
6. 在该目标显示的动作中，在 **脚本** 下，选择 **关闭脚本**。
7. 选择 **保存**。

### 用户界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `script.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: script.turn_off
  target:
    entity_id: script.wake_up_lights
{% endexample %}

这将停止 `script.wake_up_lights` 脚本。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 值得了解

- 停止脚本不会撤销它已经完成的操作。它已打开的灯仍保持开启。
- 正在等待的脚本（例如在延迟或 **等待触发器** 步骤上）也会停止。
- 如果脚本以允许多个实例同时运行的模式运行，则其所有运行实例都会被停止。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当您早起时停止唤醒脚本

一旦在卧室检测到移动，就取消渐进式唤醒灯脚本。

- **触发器**：检测到移动
  - **目标**：卧室移动传感器
- **动作**：脚本：关闭脚本
  - **目标**：唤醒灯

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Stop the wake-up script when you get up"
    triggers:
      - trigger: motion.detected
        target:
          entity_id: binary_sensor.bedroom_motion
    actions:
      - action: script.turn_off
        target:
          entity_id: script.wake_up_lights
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
