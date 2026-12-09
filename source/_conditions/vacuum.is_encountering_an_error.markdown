---
title: 吸尘器遇到错误
condition: vacuum.is_encountering_an_error
domain: vacuum
description: "当吸尘器处于错误状态时通过。"
---

当目标吸尘器中有一台或多台处于错误状态时，**吸尘器遇到错误**条件通过。

当您希望自动化仅在机器人仍需要关注时才执行操作时，可以使用此条件，例如在当天晚些时候发送提醒、打开辅助指示灯，或在问题解决前跳过后续例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**吸尘器遇到错误**。
5. 在**目标**下，选择吸尘器实体（entity）、区域、楼层或标签。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
7. 在**至少持续**下，输入吸尘器必须保持错误状态多长时间后条件才通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多台吸尘器时，控制结果的组合方式。选择**任意**表示只要至少一台目标吸尘器处于错误状态即通过，或选择**全部**表示只有所有目标吸尘器都处于错误状态才通过。
  required: true
For at least:
  description: 吸尘器必须保持错误状态多长时间后条件才通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件引用为 `vacuum.is_encountering_an_error`。一个基本示例如下：

{% example %}
condition: |
  condition: vacuum.is_encountering_an_error
  target:
    entity_id: vacuum.upstairs
  options:
    behavior: any
{% endexample %}

当 `vacuum.upstairs` 报告错误时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台吸尘器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    吸尘器必须保持错误状态多长时间后条件才通过。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 良好实践

{% include conditions/unavailable_targets.md entities="vacuums" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：提醒您未解决的吸尘器错误

此自动化每天晚上检查楼上的吸尘器是否仍处于错误状态。如果是，Home Assistant 会发送提醒，以免问题在下次清扫运行前被忽视。

- **触发器**：时间：18:00
- **条件**：吸尘器遇到错误
  - **目标**：楼上吸尘器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for an unresolved vacuum error reminder" %}

{% example %}
automation: |
  alias: "Reminder for vacuum error"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: vacuum.is_encountering_an_error
      target:
        entity_id: vacuum.upstairs
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Vacuum still needs help"
        message: "The upstairs vacuum is still reporting an error."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
