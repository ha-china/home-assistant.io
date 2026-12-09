---
title: "吸尘器暂停清扫"
trigger: vacuum.paused_cleaning
domain: vacuum
description: "当一个或多个吸尘器暂停清扫时触发。"
related_triggers:
  - vacuum.started_cleaning
  - vacuum.started_returning
---

**吸尘器暂停清扫**触发器（trigger）会在吸尘器通过暂停中断其清扫会话时触发。
您可以用它发送提醒、对卡住的设备发出警报，或串联其他自动化（automation）。

您可以用它在机器人需要帮助时发送消息、打开附近的灯以便找到它，或记录它多久会在同一位置卡住一次。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开或创建一个自动化。
3. 在**当（When）**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**吸尘器暂停清扫**。
5. 在**目标（Targets）**下，选择您想要的吸尘器、区域（area）或分组。
6. 在**触发条件（Trigger when）**下，选择**每个（Each）**、**第一个（First）**或**全部（All）**。
7. 在**至少持续（For at least）**下，输入吸尘器必须保持暂停多长时间后触发器才会触发。
8. 保存自动化。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当监控多台吸尘器时，控制触发器何时触发。选择**每个（Each）**表示任何目标吸尘器每次暂停时都触发，**第一个（First）**表示仅在第一个暂停事件时触发，**全部（All）**表示仅在所有目标吸尘器都已暂停后触发。
  required: false
For at least:
  description: 吸尘器在触发器触发前必须保持暂停的时间。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vacuum.paused_cleaning`。一个基本示例如下：

{% example %}
trigger: |
  trigger: vacuum.paused_cleaning
  target:
    entity_id:
      - vacuum.upstairs
      - vacuum.downstairs
  options:
    behavior: first
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台吸尘器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    吸尘器在触发器触发前必须保持暂停的时间。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器仅在吸尘器实际暂停时触发。
- 如果吸尘器从 `unavailable` 或 `unknown` 状态恢复在线，这不算作暂停事件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：吸尘器暂停时发送通知

如果吸尘器意外暂停，它可能卡在家具下面、被电线缠住，或正在等待您清理集尘盒。此自动化会发送手机警报，以便您查看情况。

- **触发器**：吸尘器暂停清扫
  - **目标**：走廊吸尘器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a paused vacuum alert" %}

{% example %}
automation: |
  alias: "Vacuum paused alert"
  triggers:
    - trigger: vacuum.paused_cleaning
      target:
        entity_id: vacuum.hallway
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Vacuum paused"
        message: "The hallway vacuum paused and may need attention."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
