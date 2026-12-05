---
title: "停止吸尘器"
action: vacuum.stop
domain: vacuum
description: "停止吸尘器当前的活动。"
---

**停止吸尘器**动作会立即停止吸尘器当前的活动（清扫、返回基座、定点清扫等）。

当你希望机器人立即停止而不是暂停或返回基座时，可以使用此动作，例如发生意外洒漏、宠物事故，或其他需要机器人立即离开该区域的情况。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 创建或编辑一个自动化。
3. 添加一个动作并搜索 **停止吸尘器**。
4. 选择目标吸尘器、区域或分组。
5. 保存你的自动化。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.stop
  target:
    entity_id: vacuum.upstairs
{% endexample %}

这会停止 `vacuum.upstairs`。

`entity_id` 是可选的。省略它将停止所有已连接的吸尘器。

### YAML 选项

{% options_yaml %}
target:
  description: The vacuum, area, or entity to stop.
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅对当前正在工作或正在返回基座的吸尘器有效。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到漏水时停止吸尘器

如果厨房中的漏水传感器被触发，此自动化会立即停止吸尘器，以免它驶过积水。

- **触发器**：状态改变
  - **实体**：厨房漏水传感器
  - **到**：潮湿
- **动作**：停止吸尘器
  - **目标**：楼下的吸尘器

{% details "YAML example for stopping a vacuum on leak detection" %}

{% example %}
automation: |
  alias: "Stop vacuum on leak"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: vacuum.stop
      target:
        entity_id: vacuum.downstairs
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
