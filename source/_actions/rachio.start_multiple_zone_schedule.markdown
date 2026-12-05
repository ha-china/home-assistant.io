---
title: "启动多个区域"
action: rachio.start_multiple_zone_schedule
domain: rachio
description: "根据区域和运行时长的列表创建自定义计划。"
related_actions:
  - rachio.start_watering
  - rachio.set_zone_moisture_percent
  - rachio.stop_watering
---

使用此动作可以即时构建自定义计划。你传入区域列表和要使用的运行时长，Rachio 会按列出的顺序依次运行它们。请将所有区域保持在同一个控制器上，以避免出现问题。

{% include actions/ui_header.md %}

要从自动化或脚本中启动多个区域：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Rachio: 启动多个区域**。
6. 选择你想要控制的内容。在 **按目标** 下（参见[目标](#targets)），按你希望它们运行的顺序选择要运行的区域。
7. 以分钟为单位输入 **持续时间**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 运行的分钟数。提供一个单一值以用于每个区域，或提供以逗号分隔的列表，按照区域的相同顺序为每个区域指定各自的运行时长。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `rachio.start_multiple_zone_schedule`。按照区域的相同顺序传入以逗号分隔的分钟数列表，为每个区域指定各自的运行时长：

{% example %}
action: |
  action: rachio.start_multiple_zone_schedule
  target:
    entity_id:
      - switch.front_yard_west
      - switch.front_yard_east
      - switch.side_yard_west
  data:
    duration: "20, 15, 10"
{% endexample %}

这会运行前院西区 20 分钟、前院东区 15 分钟，以及侧院西区 10 分钟。

要为每个区域使用相同的运行时长，请传入一个单一值：

{% example %}
action: |
  action: rachio.start_multiple_zone_schedule
  target:
    entity_id:
      - switch.front_yard_west
      - switch.front_yard_east
      - switch.side_yard_west
  data:
    duration: 20
{% endexample %}

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    运行的分钟数。提供一个单一值以用于每个区域，
    或提供以逗号分隔的列表，按照区域的相同顺序为每个
    区域指定各自的运行时长。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
