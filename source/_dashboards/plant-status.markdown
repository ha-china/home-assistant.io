---
type: card
title: "植物状态卡片"
sidebar_label: 植物状态
description: "植物状态卡片献给所有可爱的植物学家。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

植物状态卡片献给所有可爱的植物学家。

<p class='img'>
<img src='/home-assistant/images/dashboards/plant_card.png' alt='植物状态卡片的截图'>
植物状态卡片的截图。
</p>

此卡片的所有选项均可通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当你使用 YAML 模式，或只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`plant-status`"
  type: string
entity:
  required: true
  description: "`plant` 域的实体 ID。有关更多信息，请参阅 [`plant` 集成](/home-assistant/integrations/plant)。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
theme:
  required: false
  description: 使用任意已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: plant-status
entity: plant.bonsai
```
