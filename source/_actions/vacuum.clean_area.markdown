---
title: "用吸尘器清扫区域"
action: vacuum.clean_area
domain: vacuum
description: "使用吸尘器分区清扫指定的已映射区域。"
---

**用吸尘器清扫区域**动作会让你的吸尘器清扫一个或多个已映射的 Home Assistant 区域。

当家里只有部分区域需要打扫时可以使用它，比如晚饭后的厨房，或踩过泥泞鞋子后的走廊，而无需让机器人跑遍每个房间。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开或创建一个自动化。
3. 添加一个动作并搜索 **用吸尘器清扫区域**。
4. 选择你的吸尘器实体（entity）。
5. 在 **区域** 中，选择一个或多个已映射的 Home Assistant 区域。
6. 保存自动化。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.clean_area
  target:
    entity_id: vacuum.cleaner
  data:
    cleaning_area_id:
      - living_room
      - kitchen
{% endexample %}

这会让 `vacuum.cleaner` 前往清扫 `living_room` 和 `kitchen` 区域。

### YAML 中的选项

{% options_yaml %}
target:
  description: 要派往指定区域的吸尘器。
  required: true
  type: map
cleaning_area_id:
  description: |
    要清扫的区域。使用 Home Assistant 的区域 ID。

    要查找区域的 ID，请前往 **设置** > **区域、标签与地理位置区域**。在区域卡片上，选择编辑 {% icon "mdi:edit" %} 按钮，然后查看 **区域 ID**。在旧版本 Home Assistant 中创建的区域，其 ID 可能是类似 `566619861ba442c19d31f5d20af2314c` 的形式，而不是区域名称。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md %}

## 注意事项

- 你必须先在实体设置中将吸尘器的分区映射到 Home Assistant 区域。
- 如果没有出现映射或区域选择选项，说明你的吸尘器不支持此功能。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：晚饭后清扫厨房和餐厅

晚饭后，此自动化会检查是否还有人在厨房。如果房间无人，它只会让吸尘器清扫通常需要打扫的区域。

- **触发器**：时间：20:30
- **条件**：状态
  - **实体**：厨房占用传感器
  - **状态**：无人
- **动作**：用吸尘器清扫区域
  - **目标**：主吸尘器
  - **区域**：厨房、餐厅

{% details "YAML example for a targeted after-dinner cleanup" %}

{% example %}
automation: |
  alias: "After dinner vacuum cleanup"
  triggers:
    - trigger: time
      at: "20:30:00"
  conditions:
    - condition: state
      entity_id: binary_sensor.kitchen_occupancy
      state: "off"
  actions:
    - action: vacuum.clean_area
      target:
        entity_id: vacuum.main_floor
      data:
        cleaning_area_id:
          - kitchen
          - dining_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
