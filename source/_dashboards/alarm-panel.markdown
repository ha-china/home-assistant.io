---
type: card
title: "警报面板卡片"
sidebar_label: 警报面板
description: "警报面板卡片允许您布防和撤防您的警报控制面板集成。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

警报面板卡片允许您布防和撤防您的[警报控制面板](/home-assistant/integrations/#alarm) {% term integrations %}。

<p class='img'>
<img src='/home-assistant/images/dashboards/alarm_panel_card.gif' alt='警报面板卡片的截图'>
警报面板卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式或只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`alarm-panel`"
  type: string
entity:
  required: true
  description: "`alarm_control_panel` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: 警报实体的当前状态。
states:
  required: false
  description: 控制哪些状态可用。
  type: list
  default: "`arm_home, arm_away`"
  keys:
    arm_home:
      description: 家中布防
    arm_away:
      description: 外出布防
    arm_night:
      description: 夜间布防
    arm_custom_bypass:
      description: 自定义旁路布防
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
{% endconfiguration %}

### 示例

标题示例：

```yaml
type: alarm-panel
name: House Alarm
entity: alarm_control_panel.alarm
```

<p class='img'>
<img src='/home-assistant/images/dashboards/alarm_panel_title_card.gif' alt='警报面板卡片的截图'>
警报面板卡片的截图。
</p>

定义状态列表：

```yaml
type: alarm-panel
name: House Alarm
entity: alarm_control_panel.alarm
states:
  - arm_home
  - arm_away
  - arm_night
  - armed_custom_bypass
```
