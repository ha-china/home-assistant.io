---
type: card
title: "Markdown 卡片"
sidebar_label: Markdown
description: "Markdown 卡片用于渲染 Markdown"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

Markdown 卡片用于渲染 [Markdown](https://commonmark.org/help/)。

<p class='img'>
<img src='/home-assistant/images/dashboards/markdown.png' alt='Markdown 卡片的截图'>
Markdown 卡片的截图。
</p>

渲染器使用 [Marked.js](https://marked.js.org)，它支持 [多种 Markdown 规范](https://marked.js.org/#specifications)，包括 CommonMark、GitHub Flavored Markdown（GFM）和 `markdown.pl`。不支持 HTML 块中的 JavaScript。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当你使用 YAML 模式，或只是更想在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`markdown`"
  type: string
content:
  required: true
  description: "要渲染为 [Markdown](https://commonmark.org/help/) 的内容。可以包含[模板](/home-assistant/docs/templating/)。"
  type: string
title:
  required: false
  description: 卡片标题。
  type: string
  default: none
card_size:
  required: false
  type: integer
  default: none
  description: 用于美观地放置卡片的算法在 Markdown 卡片包含模板时可能会出现问题。你可以使用此值帮助它估算卡片的高度，单位为 50 像素（在默认字号下大约为 3 行文本），例如 `4`。
entity_id:
  required: false
  type: [string, list]
  default: none
  description: "一个实体 ID 列表，使 `content:` 中的模板仅对这些实体的状态变化做出反应。当自动分析未能找到所有相关实体时，可以使用此选项。"
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片所用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_empty:
  required: false
  description: 默认情况下，空卡片仍会被显示（结果是一个小的空框）。将此设置为 `false` 则会隐藏该空卡片。
  default: true
  type: boolean
text_only:
  required: false
  description: 显示卡片时不显示边框、背景、内边距和标题。
  default: false
  type: boolean
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 示例

```yaml
type: markdown
content: >
  ## Dashboards

  Starting with Home Assistant 0.72, we're experimenting with a new way of defining your interface.
```

### 模板变量

为卡片的 `content` 设置了一个特殊的模板变量——`config`。它包含卡片的配置。

例如：


```yaml
type: entity-filter
entities:
  - light.bed_light
  - light.ceiling_lights
  - light.kitchen_lights
state_filter:
  - 'on'
card:
  type: markdown
  content: |
    The lights that are on are:
    {% for l in config.entities %}
      - {{ l.entity }}
    {%- endfor %}

    And the door is {% if is_state('binary_sensor.door', 'on') %} open {% else %} closed {% endif %}.
```


为卡片的 `content` 设置了一个特殊的模板变量——`user`。它包含当前登录的用户。

例如：


```yaml
type: markdown
content: |
  Hello, {{user}}
```


### 图标

你可以在卡片的 `content` 中使用 [Material Design 图标](https://pictogrammers.com/library/mdi/)。

例如：


```yaml
type: markdown
content: |
  <ha-icon icon="mdi:home-assistant"></ha-icon>
```


## ha-alert

你也可以在 Markdown 卡片中使用我们的 [`ha-alert`](https://contributors.home-assistant.io/design/components/alert/) 组件。

示例：

<p class='img'>
<img src='/home-assistant/images/dashboards/markdown_ha-alert.png' alt='Markdown 卡片中 ha-alert 元素的截图'>
Markdown 卡片中 ha-alert 元素的截图。
</p>

```yaml
type: markdown
content: |
  <ha-alert alert-type="error">This is an error alert — check it out!</ha-alert>
  <ha-alert alert-type="warning">This is a warning alert — check it out!</ha-alert>
  <ha-alert alert-type="info">This is an info alert — check it out!</ha-alert>
  <ha-alert alert-type="success">This is a success alert — check it out!</ha-alert>
  <ha-alert title="Test alert">This is an alert with a title</ha-alert>
```

## ha-qr-code

你也可以在 Markdown 卡片中创建二维码。

<p class='img'>
<img src='/home-assistant/images/dashboards/markdown_card_qr_code.png' alt='带有二维码的 Markdown 卡片截图'>
带有二维码的 Markdown 卡片截图。
</p>

可用参数：

- data：要在二维码中编码的实际数据
- scale：二维码的缩放系数，默认为 4
- width：二维码的宽度（像素）
- margin：二维码周围的边距
- error-correction-level：low；medium；quartile；high
- center-image：放置在二维码上方的图像（可能需要更高的 error-correction-level）

```yaml
type: markdown
content: >-
  <ha-qr-code data='hallo' width="180"></ha-qr-code>

  <ha-qr-code data='hallo' scale="6" margin="0"
  center-image="/static/icons/favicon-192x192.png"></ha-qr-code>

  <ha-qr-code data='hallo' error-correction-level="quartile" scale="6"
  center-image="https://brands.home-assistant.io/_/tuya/icon@2x.png"></ha-qr-code>
```

## 展示表格

带有 `role="presentation"` 的 HTML 表格会获得特殊样式，针对布局用途而非数据展示进行了优化。这些表格适合用于创建包含图标、状态信息和格式化内容的结构化布局。

### 默认样式

标记为 `role="presentation"` 的表格具有：
- 默认无边框
- 默认无内边距
- 单元格垂直居中对齐

示例：状态卡片
以下是一个创建带图标和多行文本的状态通知的示例：

```html
  <table role="presentation">
    <tr>
      <td rowspan="3" width="70">
        <img src="/local/icons/alert.png" width="48" height="48"/>
      </td>
      <td><strong>System Status Alert</strong></td>
    </tr>
    <tr>
      <td>Priority: High - Requires attention</td>
    </tr>
    <tr>
      <td>Active since: 2024-01-22 14:30</td>
    </tr>
  </table>
```
