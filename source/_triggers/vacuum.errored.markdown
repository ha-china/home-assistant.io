---
title: "吸尘器遇到错误"
trigger: vacuum.errored
domain: vacuum
description: "当一个或多个吸尘器遇到错误时触发。"
related_triggers:
  - vacuum.paused_cleaning
  - vacuum.returned_to_dock
---

**吸尘器遇到错误**触发器会在您的吸尘器报告错误状态时立即触发。
您可以使用它来创建警报、通知，或在清洁过程中出现中断时创建主动式自动化。

当您想立即知道机器人被缠绕、被阻挡、缺水，或需要其他人工帮助才能继续工作时，这个触发器非常有用。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当...时** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **吸尘器遇到错误**。
5. 在 **目标** 下，选择您要监控的吸尘器实体（entity），或区域/楼层。
6. 在 **触发条件** 下，选择 **每个**、**首个** 或 **全部** 来控制分组行为。
7. 在 **至少持续** 下，输入吸尘器必须保持错误状态多长时间后触发器才会触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个吸尘器时，控制触发器的触发时机。选择 **每个** 表示任何目标吸尘器报告错误时都会触发，**首个** 表示仅在第一个错误事件时触发，**全部** 表示仅在所有目标吸尘器都报告错误后才触发。
  required: false
For at least:
  description: 吸尘器必须保持错误状态多长时间后触发器才会触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vacuum.errored`。一个基本示例如下：

{% example %}
trigger: |
  trigger: vacuum.errored
  target:
    entity_id:
      - vacuum.upstairs
      - vacuum.downstairs
  options:
    behavior: first
{% endexample %}

这会在第一个吸尘器报告错误后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个吸尘器时，控制触发器的触发时机。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    吸尘器必须保持错误状态多长时间后触发器才会触发。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器仅在吸尘器实际进入错误状态时触发。
- 如果吸尘器从 `unavailable` 或 `unknown` 状态恢复在线，这不算作错误事件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：吸尘器报告错误时发出警报

当吸尘器进入错误状态时，立即发送通知，以便您在当天的清洁任务被放弃之前解决问题。

- **触发器**：吸尘器遇到错误
  - **目标**：楼上吸尘器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "吸尘器错误警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Vacuum error alert"
  triggers:
    - trigger: vacuum.errored
      target:
        entity_id: vacuum.upstairs
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Vacuum error"
        message: "The upstairs vacuum reported an error."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
