---
title: "让吸尘器返回充电座"
action: vacuum.return_to_base
domain: vacuum
description: "将吸尘器送回充电座。"
---

**让吸尘器返回充电座**动作会指示吸尘器停止当前任务并返回充电座。

当你希望机器人有序地回家时可以使用它，比如睡前、客人到来之前，或者你想让地面保持整洁而不让吸尘器滞留在房间中央时。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开或创建一个自动化。
3. 添加一个动作并搜索 **让吸尘器返回充电座**。
4. 选择一个吸尘器、区域或分组。
5. 选择 **保存**。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.return_to_base
  target:
    entity_id: vacuum.living_room
{% endexample %}

这会将 `vacuum.living_room` 送回其充电座。

如果省略 `entity_id`，该动作将作用于所有吸尘器。

### YAML 中的选项

{% options_yaml %}
target:
  description: 要送回充电座的吸尘器、区域或设备。
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 并非所有吸尘器都支持从每种状态返回充电座。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：睡前让吸尘器返回

在晚间结束时，此自动化会让吸尘器返回充电座，这样地面保持整洁，机器人也能整夜充电。

- **触发器**：时间：22:30
- **动作**：让吸尘器返回充电座
  - **目标**：楼下吸尘器

{% details "夜间让吸尘器回家的 YAML 示例" %}

{% example %}
automation: |
  alias: "Return vacuum to dock at bedtime"
  triggers:
    - trigger: time
      at: "22:30:00"
  actions:
    - action: vacuum.return_to_base
      target:
        entity_id: vacuum.downstairs
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
