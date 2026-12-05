---
title: "启动割草机"
action: lawn_mower.start_mowing
domain: lawn_mower
description: "启动或恢复割草机的割草任务。"
related_actions:
  - lawn_mower.pause
  - lawn_mower.dock
  - lawn_mower.stop
---

使用此动作（action）启动机器人割草机的割草或恢复割草，例如开始一次计划运行，或从暂停的任务处继续。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中启动割草：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要启动的割草机。
6. 从该目标显示的动作中，选择 **启动割草机**。
7. 选择 **保存**。

### UI 中的选项

除目标外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lawn_mower.start_mowing`。一个基本示例如下：

{% example %}
action: |
  action: lawn_mower.start_mowing
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

这将在 `lawn_mower.backyard` 上开始割草。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持启动割草任务的割草机。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：按计划开始割草

在设定的时间自动启动割草机，例如在干燥的工作日早晨。

- **触发器**：时间：09:00
- **动作**：启动割草机
  - **目标**：后院割草机

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Start mowing in the morning"
    triggers:
      - trigger: time
        at: "09:00:00"
    actions:
      - action: lawn_mower.start_mowing
        target:
          entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
