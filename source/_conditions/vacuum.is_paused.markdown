---
title: 吸尘器已暂停
condition: vacuum.is_paused
domain: vacuum
description: "当吸尘器处于暂停状态时通过。"
---

当目标吸尘器（vacuum）中的一个或多个在清扫过程中被暂停时，**吸尘器已暂停**条件通过。

当您希望自动化（automation）仅在机器人于运行中途停止时才继续执行时，可以使用此条件，例如发送提醒、打开附近的灯，或作为计划例程的一部分稍后恢复清扫。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **吸尘器已暂停**。
5. 在 **目标** 下，选择吸尘器实体（entity）、区域（area）、楼层或标签（label）。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入吸尘器必须保持暂停多长时间条件才通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个吸尘器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标吸尘器暂停即通过，或选择 **全部** 表示仅当所有目标吸尘器都暂停时才通过。
  required: true
For at least:
  description: 吸尘器必须保持暂停的时间，条件才会通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `vacuum.is_paused`。一个基本示例如下：

{% example %}
condition: |
  condition: vacuum.is_paused
  target:
    entity_id: vacuum.hallway
  options:
    behavior: any
{% endexample %}

当 `vacuum.hallway` 处于暂停状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个吸尘器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    吸尘器必须保持暂停的时间，条件才会通过。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 背景知识

{% include conditions/unavailable_targets.md entities="vacuums" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：吸尘器仍处于暂停状态时提醒您

此自动化每 15 分钟检查一次走廊吸尘器是否处于暂停状态。如果是，Home Assistant 会发送提醒，以便您决定是恢复清扫还是清除障碍物。

- **触发器**：时间模式
  - **分钟**：`/15`
- **条件**：吸尘器已暂停
  - **目标**：走廊吸尘器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a paused vacuum reminder" %}

{% example %}
automation: |
  alias: "Reminder for paused vacuum"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: vacuum.is_paused
      target:
        entity_id: vacuum.hallway
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Vacuum is paused"
        message: "The hallway vacuum is still paused."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
