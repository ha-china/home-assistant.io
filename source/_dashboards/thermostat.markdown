---
type: card
title: "温控器卡片"
sidebar_label: 温控器
description: "温控器卡片可用于控制您的气候或热水器实体，允许您更改实体的温度和模式。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

温控器卡片可用于控制您的[气候](/home-assistant/integrations/#climate) {% term entity %}（entity）或[热水器](/home-assistant/integrations/#water_heater) {% term entity %}（entity），允许您更改 {% term entity %}（entity）的温度和模式。

<p class='img'>
  <img src='/home-assistant/images/dashboards/thermostat_card.png' alt='温控器卡片截图'>
  温控器卡片截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式或只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`thermostat`"
  type: string
entity:
  required: true
  description: "`climate` 或 `water_heater` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: 实体名称。
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_current_as_primary:
  required: false
  description: 将当前温度作为主要信息显示，而不是目标温度。目标温度将作为次要信息显示。
  type: boolean
  default: false
features:
  required: false
  description: 用于控制实体的其他小部件。请参阅[可用功能](/home-assistant/dashboards/features)。仅支持与气候或热水器相关的功能。
  type: list
{% endconfiguration %}

### 示例

```yaml
type: thermostat
entity: climate.nest
```
