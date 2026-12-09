---
type: card
title: "加湿器卡片"
sidebar_label: 加湿器
description: "加湿器卡片可让你控制加湿器实体，允许你更改实体的目标湿度和模式。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体与卡片命名
---

加湿器卡片可让你控制和监控加湿器、除湿器以及恒湿设备。

<p class='img'>
  <img src='/home-assistant/images/dashboards/humidifier_card.png' alt='加湿器卡片的截图'>
  加湿器卡片的截图。
</p>

此卡片的所有选项均可通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当你使用 YAML 模式，或只是更倾向于在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`humidifier`"
  type: string
entity:
  required: true
  description: "`humidifier` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体与卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片所用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_current_as_primary:
  required: false
  description: 将当前湿度作为主要信息显示，而不是目标湿度。目标湿度将作为次要信息显示。
  type: boolean
  default: false
features:
  required: false
  description: 用于控制实体的额外小组件。请参阅[可用功能](/home-assistant/dashboards/features)。仅支持与加湿器相关的功能。
  type: list
{% endconfiguration %}

### 示例

```yaml
type: humidifier
entity: humidifier.bedroom
name: Bedroom Humidifier
```
