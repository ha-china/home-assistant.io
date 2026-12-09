---
type: card
title: "日历卡片"
sidebar_label: 日历
description: "日历卡片以月视图、日视图和列表视图显示您的日历实体"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

日历卡片以月视图、日视图和列表视图（7 天）显示您的 {% term calendar %} {% term entities %}。

<p class='img'>
  <img src='/home-assistant/images/dashboards/calendar_card.png' alt='日历卡片的截图'>
  日历卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`calendar`"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
initial_view:
  required: false
  description: "卡片加载到页面上时首先显示的视图。选项有 `dayGridMonth`、`dayGridDay` 和 `listWeek`。请注意，`listWeek` 显示的是接下来的 7 天，而不是一个日历周。"
  type: string
entities:
  required: true
  description: 将在卡片中显示的日历实体列表。
  type: list
theme:
  required: false
  description: 使用任何已加载的主题来覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_add_event:
  required: false
  description: 显示一个用于创建新事件的按钮。您需要至少一个允许您创建事件的日历。
  type: boolean
  default: false
add_event_style:
  required: false
  description: "添加事件按钮在卡片中的布局和位置。选项有 `header`、`below` 和 `on_top`。"
  type: string
  default: below
add_event_size:
  required: false
  description: "添加事件按钮的大小。选项有 `small`、`medium` 和 `large`。请注意，当样式设置为 `header` 时，大小设置将被忽略。"
  type: string
  default: small
{% endconfiguration %}

### 示例

```yaml
type: calendar
entities:
  - calendar.calendar_1
  - calendar.calendar_2
```
