---
title: "让割草机返回充电座"
action: lawn_mower.dock
domain: lawn_mower
description: "让割草机返回其充电座。"
related_actions:
  - lawn_mower.start_mowing
  - lawn_mower.pause
  - lawn_mower.stop
---

使用此动作将机器人割草机送回其充电座，例如在开始下雨时提前结束一次作业。

{% include actions/ui_header.md %}

要从自动化或脚本中将割草机送回充电座：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要送回充电座的割草机。
6. 在该目标显示的动作中，选择 **让割草机返回充电座**。
7. 选择 **保存**。

### 用户界面中的选项

此动作除目标外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lawn_mower.dock`。一个基本示例如下：

{% example %}
action: |
  action: lawn_mower.dock
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

这会将 `lawn_mower.backyard` 送回其充电座。

### YAML 中的选项

此动作除目标外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持返回充电座的割草机。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：开始下雨时让割草机返回充电座

当割草机正在割草时检测到下雨，将其送回充电座。

- **触发器**：状态改变：雨量传感器开启
- **条件**：割草机正在割草
- **动作**：让割草机返回充电座
  - **目标**：后院割草机

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Dock the mower when it starts raining"
    triggers:
      - trigger: state
        entity_id: binary_sensor.rain_detected
        to: "on"
    conditions:
      - condition: lawn_mower.is_mowing
        target:
          entity_id: lawn_mower.backyard
    actions:
      - action: lawn_mower.dock
        target:
          entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
