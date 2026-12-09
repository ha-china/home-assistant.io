---
title: "卡片页眉和页脚"
description: "在仪表盘卡片上添加页眉或页脚，以显示额外信息，例如图表、天气预报或按钮列表。"
related:
  - docs: /integrations/entity/
    title: 实体
  - docs: /integrations/entities/
    title: 实体（多个）
  - docs: /integrations/statistics/
    title: 统计
  - docs: /integrations/actions/
    title: 卡片动作
---

一些仪表盘卡片支持页眉和页脚小部件。这些小部件会填满卡片中的整个可用空间。

<p class='img'><img src='/home-assistant/images/dashboards/header-footer/screenshot-picture-buttons.png' alt="带有图片页眉的实体卡片截图。">
带有图片页眉和按钮页脚的实体卡片截图。
</p>

页眉和页脚可用于以下卡片：

- [实体（Entity）](/home-assistant/dashboards/entity/)
- [实体（Entities）](/home-assistant/dashboards/entities/)
- [统计（Statistic）](/home-assistant/dashboards/statistic/)

## 图片页眉和页脚

将图片显示为页眉或页脚的小部件。图片可以关联触摸动作。

```yaml
header:
  type: picture
  image: "https://www.home-assistant.io/images/dashboards/header-footer/balloons-header.png"
```

{% configuration header-footer %}
type:
  required: true
  description: "`picture`"
  type: string
image:
  required: true
  description: 图片的 URL。
  type: string
alt_text:
  required: false
  description: 图片的替代文本。这对于使用辅助技术的用户是必需的。[W3C 图片教程](https://www.w3.org/WAI/tutorials/images/)提供了编写替代文本的简单指南。
  type: string  
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 长按时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

## 按钮页眉和页脚

将实体显示为页眉或页脚中按钮的小部件。

```yaml
footer:
  type: buttons
  entities:
    - script.launch_confetti
    - entity: script.swirl_lights
      icon: "mdi:track-light"
    - entity: script.run_siren
      icon: "mdi:alarm-light"
```

{% configuration header-footer %}
entities:
  required: true
  description: 要显示的实体列表。每个条目可以是实体 ID 或映射。
  type: list
  keys:
    entity:
      required: true
      description: 要渲染的实体 ID。
      type: string
    icon:
      required: false
      description: 覆盖实体图标。您可以使用 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中的任何图标。在图标名称前加上 `mdi:` 前缀，例如 `mdi:home`。
      type: string
    image:
      required: false
      description: 覆盖实体图片。
      type: string
    name:
      required: false
      description: 按钮的标签。
      type: string
    show_icon:
      required: false
      description: 显示实体图标。
      type: boolean
      default: "true"  
    show_name:
      required: false
      description: 显示实体名称。
      type: boolean
      default: "false"
    tap_action:
      required: false
      description: 点击按钮时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#tap-action)。
      type: map
    hold_action:
      required: false
      description: 长按时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#hold-action)。
      type: map
    double_tap_action:
      required: false
      description: 双击时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
      type: map
    
{% endconfiguration %}

## 图表页眉和页脚

将 sensor 域中的实体显示为页眉或页脚中图表的小部件。

<p class='img'><img src='/home-assistant/images/dashboards/header-footer/graph.png' alt="带有图表页脚的实体卡片截图。">
带有图表页脚的实体卡片截图。
</p>

```yaml
footer:
  type: graph
  entity: sensor.outside_temperature
  hours_to_show: 24
  detail: 1
```

{% configuration header-footer %}
entity:
  required: true
  description: "`sensor` 域的实体 ID。"
  type: string
detail:
  required: false
  description: "图表的详细程度：`1` 或 `2`（`1` = 每小时一个数据点，`2` = 每小时六个数据点）"
  type: integer
  default: 1
hours_to_show:
  required: false
  description: 图表中显示的小时数。最小值为 1 小时。较大的值可能导致渲染延迟，尤其是当所选实体有大量状态变化时。
  type: integer
  default: 24
{% endconfiguration %}

{% note %}
`hours_to_show` 选项控制图表中显示的历史数据的时间范围。可用的历史数据量取决于 Recorder 的 `purge_keep_days` 设置。默认情况下，Recorder 会清除超过 10 天的数据。更多信息请参见 [Recorder 集成文档](/home-assistant/integrations/recorder/#purge_keep_days)。
{% endnote %}
