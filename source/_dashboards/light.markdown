---
type: card
title: "灯光卡片"
sidebar_label: 灯光
description: "灯光卡片允许您更改灯光的亮度。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

灯光卡片允许您更改灯光的亮度。

<p class='img'>
<img src='/home-assistant/images/dashboards/light_card.png' alt='灯光卡片的截图'>
灯光卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`light`"
  type: string
entity:
  required: true
  description: "`light` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: 实体名称
icon:
  required: false
  description: 覆盖图标。
  type: string
  default: 实体域图标
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
hold_action:
  required: false
  description: 长按卡片时执行的操作。参见[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的操作。参见[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: light
entity: light.bedroom
```

覆盖名称的示例：

```yaml
type: light
entity: light.bedroom
name: Kids Bedroom
```

```yaml
type: light
entity: light.office
name: My Office
```

<p class='img'>
<img src='/home-assistant/images/dashboards/light_complex_card.png' alt='灯光卡片的截图'>
灯光卡片名称的截图。
</p>
