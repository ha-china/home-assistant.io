---
title: "吸尘器返回充电座"
trigger: vacuum.returned_to_dock
domain: vacuum
description: "当吸尘器返回充电座时触发。"
related_triggers:
  - vacuum.started_returning
  - vacuum.started_cleaning
---

当吸尘器停靠在充电站时，**吸尘器返回充电座**触发器会被触发。
您可以用它来自动化清洁完成后的通知或操作。

当您想发送完成消息、重置清洁状态辅助元素（helper），或仅在机器人安全返回充电座后才启动其他任务时，这个触发器非常合适。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **吸尘器返回充电座**。
5. 在 **目标** 下，选择单个吸尘器、一个区域、楼层或多个吸尘器。
6. 在 **触发条件** 下，选择 **每个**、**第一个** 或 **全部**，以控制当目标包含多个吸尘器时触发器的触发方式。
7. 在 **至少持续** 下，输入触发器触发前吸尘器必须保持停靠状态的时长。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当监控多个吸尘器时，控制触发器的触发时机。选择 **每个** 表示任何目标吸尘器返回充电座时都会触发，**第一个** 表示仅在第一个停靠事件时触发，**全部** 表示仅在所有目标吸尘器都返回充电座后才触发。
  required: false
For at least:
  description: 触发器触发前，吸尘器必须保持停靠状态的时长。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vacuum.returned_to_dock`。一个基本示例如下：

{% example %}
trigger: |
  trigger: vacuum.returned_to_dock
  target:
    entity_id:
      - vacuum.upstairs
      - vacuum.downstairs
  options:
    behavior: all
{% endexample %}

此示例在两台吸尘器都停靠后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标包含多个吸尘器时，控制触发器的触发时机。选项：`each`（任何目标吸尘器停靠时都触发）、`first`（仅在第一个返回时触发）或 `all`（仅在全部停靠后触发）。
  required: false
  type: string
  default: each
for:
  description: >
    触发器触发前，吸尘器必须保持停靠状态的时长。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 良好实践

- 此触发器仅在真正转换为停靠状态时触发。
- 如果吸尘器从 `unavailable` 或 `unknown` 状态恢复在线，这不算作停靠。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：清洁完成时发送通知

当吸尘器停靠时，清洁任务通常已经完成。此自动化会发送一条简短消息，让您知道机器人已完成工作并返回充电座。

- **触发器**：吸尘器返回充电座
  - **目标**：楼下的吸尘器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "清洁完成通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Vacuum finished cleaning"
  triggers:
    - trigger: vacuum.returned_to_dock
      target:
        entity_id: vacuum.downstairs
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Vacuum finished"
        message: "The downstairs vacuum returned to its dock."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
