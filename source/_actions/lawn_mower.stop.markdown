---
title: "停止割草机"
action: lawn_mower.stop
domain: lawn_mower
description: "停止割草机当前的任务。"
related_actions:
  - lawn_mower.pause
  - lawn_mower.dock
  - lawn_mower.start_mowing
---

使用此动作停止机器人割草机并取消其当前任务。割草机会停留在原地并进入空闲状态：它不会返回充电座，下次启动时将开始全新的任务，而不是恢复之前的任务。

这与暂停不同，暂停会保留任务以便之后恢复；也与返回充电座不同，后者会让割草机回家。当你希望割草机立即停止时使用此动作，例如当小孩或宠物进入草坪时，或者当你想放弃当前任务、稍后重新开始时。

{% include actions/ui_header.md %}

要在自动化或脚本中停止割草机：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见[目标](#targets)），选择你要停止的割草机。
6. 在该目标显示的动作中，选择 **Stop lawn mower**。
7. 选择 **Save**。

### 界面中的选项

此动作除了目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lawn_mower.stop`。一个基本示例如下：

{% example %}
action: |
  action: lawn_mower.stop
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

这将停止 `lawn_mower.backyard` 并取消其当前任务。

### YAML 中的选项

此动作除了目标之外没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持支持停止功能的割草机。
- 停止后，割草机会报告空闲状态。使用 [Lawn mower became idle](/home-assistant/triggers/lawn_mower.became_idle/) 触发器对其做出反应，例如在一段时间后让割草机回家。
- 若要让割草机返回充电站，请使用 [Return lawn mower to dock](/home-assistant/actions/lawn_mower.dock/) 动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到草坪上有人时停止割草机

一旦有人或宠物在草坪上就停止割草机，这样即使他们离开后割草机也不会自行恢复任务。

- **触发器**：状态改变
  - **实体**：草坪运动传感器
  - **To**：Detected
- **动作**：Stop lawn mower
  - **目标**：后院割草机

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Stop the mower when someone is on the lawn"
    triggers:
      - trigger: state
        entity_id: binary_sensor.lawn_motion
        to: "on"
    actions:
      - action: lawn_mower.stop
        target:
          entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
