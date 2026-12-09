---
title: "割草机处于空闲状态"
condition: lawn_mower.is_idle
domain: lawn_mower
description: "测试一台或多台割草机是否处于空闲状态。"
---

当一台或多台目标割草机在庭院中停止运行，且既未停靠也未暂停时，**割草机处于空闲状态**条件通过。
当自动化应当仅在割草机没有任务时才继续时使用它，例如启动一次新的运行、将其送回停靠点，或提醒你它被留在了室外。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化和场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **割草机处于空闲状态**。
5. 选择你想要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择你的割草机所使用的位置区域。你也可以选择一个楼层、一个设备、一个特定实体或一个标签。
6. 在 **条件通过如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须保持空闲多长时间后条件才通过。保留为零则仅检查当前状态。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当以多台割草机为目标时，控制结果如何合并。选择 **任意** 表示只要至少一台目标割草机空闲即通过；选择 **全部** 表示仅当所有目标割草机都空闲时才通过。
For at least:
  description: 割草机必须保持空闲多长时间后条件才通过。保留为零则仅检查当前状态。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `lawn_mower.is_idle`。一个基本示例如下：

{% example %}
condition: |
  condition: lawn_mower.is_idle
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 当前处于空闲状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多台割草机为目标时，控制结果如何合并。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    割草机必须保持空闲多长时间后条件才通过。接受类似
    `00:10:00` 表示 10 分钟的时长。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="lawn mowers" %}
- 已暂停的割草机不会通过此条件：它仍有任务需要恢复。这种情况请使用[割草机已暂停](/home-assistant/conditions/lawn_mower.is_paused/)。
- 并非每台割草机都会报告空闲状态。请检查你的集成所支持的状态。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当割草机空闲时启动傍晚的运行

如果割草机此前被停止并留在了庭院中，请在傍晚启动一次新的运行，而不是让它在那里过夜。

- **触发器**：时间：19:00
- **条件**：割草机处于空闲状态
  - **目标**：后院割草机
- **动作**：启动割草机
  - **目标**：后院割草机

{% details "启动空闲割草机的 YAML 示例" %}

{% example %}
automation: |
  alias: "Evening run if the mower is idle"
  triggers:
    - trigger: time
      at: "19:00:00"
  conditions:
    - condition: lawn_mower.is_idle
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: lawn_mower.start_mowing
      target:
        entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

### 自动化：提醒你割草机被留在了室外

每小时检查一次，并在割草机持续空闲于庭院时发送提醒。

- **触发器**：时间模式：每小时
- **条件**：割草机处于空闲状态
  - **目标**：后院割草机
  - **至少持续**：00:30:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "空闲割草机提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me that the mower is outside"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  conditions:
    - condition: lawn_mower.is_idle
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:30:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower is still standing in the yard."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
