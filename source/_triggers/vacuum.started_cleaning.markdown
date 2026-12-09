---
title: "吸尘器开始清扫"
trigger: vacuum.started_cleaning
domain: vacuum
description: "当一个或多个吸尘器开始清扫时触发。"
related_triggers:
  - vacuum.paused_cleaning
  - vacuum.returned_to_dock
---

**吸尘器开始清扫**触发器在吸尘器开始新一轮清扫时触发。用于需要在清扫开始时做出响应的自动化，例如播报、状态更改或通知。

如果您想将房屋标记为正在清扫、暂停其他嘈杂的例行任务，或让某人知道机器人已开始工作，此触发器为您提供了一个可靠的起点。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开或创建一个自动化。
3. 在**当**部分，选择**添加触发器**。
4. 搜索**吸尘器开始清扫**。
5. 选择目标（区域、楼层或吸尘器）。
6. 根据需要选择**触发条件**：**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入触发器触发前吸尘器必须持续清扫的时长。
8. 保存自动化。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 如果以多个吸尘器为目标，则决定触发器何时触发。选择**每个**可在任意目标吸尘器开始清扫时每次都触发，选择**第一个**仅在第一个开始事件时触发，或选择**全部**仅在所有目标吸尘器都已开始清扫后触发。
  required: false
For at least:
  description: 触发器触发前吸尘器必须持续清扫的时长。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vacuum.started_cleaning`。一个基本示例如下：

{% example %}
trigger: |
  trigger: vacuum.started_cleaning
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
    当以多个吸尘器为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发器触发前吸尘器必须持续清扫的时长。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 小贴士

- 此触发器仅在清扫真正开始时触发。
- 如果吸尘器从 `unavailable` 或 `unknown` 状态恢复在线，这不算作开始清扫。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：标记清扫正在进行

当下楼层的吸尘器开始工作时，打开一个辅助元素（helper），供其他自动化使用，以避免打断清扫过程。

- **触发器**：吸尘器开始清扫
- **目标**：下楼层的吸尘器
- **动作**：打开输入布尔值

{% details "YAML example for tracking an active cleaning run" %}

{% example %}
automation: |
  alias: "Track active vacuum cleaning"
  triggers:
    - trigger: vacuum.started_cleaning
      target:
        entity_id: vacuum.downstairs
  actions:
    - action: input_boolean.turn_on
      target:
        entity_id: input_boolean.vacuum_cleaning
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
