---
title: "暂停吸尘器"
action: vacuum.pause
domain: vacuum
description: "暂停吸尘器上当前的清扫任务。"
---

**暂停吸尘器**（Pause vacuum cleaner）动作会让您的吸尘器暂停当前的操作。

当您需要机器人临时停止而不结束本次清扫时可以使用它，例如在接电话时、有人睡觉时，或者门铃响起时。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开或创建一个自动化。
3. 在 **Add action** 中搜索 **Pause vacuum cleaner**。
4. 选择要暂停的吸尘器、区域或设备。
5. 选择 **Save**。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.pause
  target:
    entity_id: vacuum.downstairs
{% endexample %}

这将暂停 `vacuum.downstairs`。

`entity_id` 目标是可选的。如果省略，所有已连接的吸尘器都将暂停。

### YAML 中的选项

{% options_yaml %}
target:
  description: The vacuum, area, or device to pause.
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 某些吸尘器在当前未进行清扫时可能不支持暂停。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门铃响起时暂停清扫

如果吸尘器正在前门附近运行，访客的声音可能很难听到。此自动化会在门铃被按下时暂停机器人。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **To**：On
- **动作**：暂停吸尘器
  - **目标**：走廊吸尘器

{% details "YAML example for pausing a vacuum on doorbell press" %}

{% example %}
automation: |
  alias: "Pause vacuum for doorbell"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: vacuum.pause
      target:
        entity_id: vacuum.hallway
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
