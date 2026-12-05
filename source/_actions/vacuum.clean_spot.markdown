---
title: "使用吸尘器进行定点清扫"
action: vacuum.clean_spot
domain: vacuum
description: "在吸尘器所在位置执行定点清扫。"
---

**使用吸尘器进行定点清扫**（Clean spot with vacuum cleaner）动作会让吸尘器在其当前位置执行一次集中清扫。

当某个小区域需要额外清洁时可以使用它，例如椅子周围、宠物食盆附近，或者刚刚掉落碎屑的地方。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开或创建一个自动化。
3. 添加一个动作并搜索 **使用吸尘器进行定点清扫**。
4. 选择目标吸尘器、区域或分组。
5. 选择 **Save**。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.clean_spot
  target:
    entity_id: vacuum.office
{% endexample %}

这将在 `vacuum.office` 的当前位置开始定点清扫。

省略 `entity_id` 则会定位到所有受支持的吸尘器。

### YAML 中的选项

{% options_yaml %}
target:
  description: The vacuum, area, or group to spot clean.
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 并非所有吸尘器型号都支持定点清扫。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从仪表盘按钮运行快速定点清扫

如果发现小片脏污，你可以触发一次专门的定点清扫，而无需启动全屋清扫。此示例在按下辅助元素（helper）按钮时启动定点清扫。

- **触发器**：状态已更改
  - **实体**：Quick spot clean helper
- **动作**：使用吸尘器进行定点清扫
  - **目标**：Office vacuum

{% details "YAML example for starting a quick spot clean" %}

{% example %}
automation: |
  alias: "Quick spot clean"
  triggers:
    - trigger: state
      entity_id: input_button.quick_spot_clean
  actions:
    - action: vacuum.clean_spot
      target:
        entity_id: vacuum.office
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
