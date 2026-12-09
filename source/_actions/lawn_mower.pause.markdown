---
title: "暂停割草机"
action: lawn_mower.pause
domain: lawn_mower
description: "暂停割草机当前的任务。"
related_actions:
  - lawn_mower.start_mowing
  - lawn_mower.dock
  - lawn_mower.stop
---

使用此动作暂停机器人割草机当前的任务，例如在您穿过草坪时短暂停止它，之后再恢复运行。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停割草机：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要暂停的割草机。
6. 从该目标显示的动作中，选择 **暂停割草机**。
7. 选择 **保存**。

### 用户界面中的选项

除目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lawn_mower.pause`。一个基本示例如下：

{% example %}
action: |
  action: lawn_mower.pause
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

这会暂停 `lawn_mower.backyard`。

### YAML 中的选项

除目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持支持暂停功能的割草机。
- 要稍后恢复割草，请使用[启动割草机](/home-assistant/actions/lawn_mower.start_mowing/)动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门打开时暂停割草机

当有人走进花园时暂停割草机，例如当大门或后门打开时。

- **触发器**：状态改变：后门打开
- **动作**：暂停割草机
  - **目标**：后院割草机

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Pause the mower when the back door opens"
    triggers:
      - trigger: state
        entity_id: binary_sensor.back_door
        to: "on"
    actions:
      - action: lawn_mower.pause
        target:
          entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
