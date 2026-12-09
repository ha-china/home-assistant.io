---
type: card
title: "网页卡片"
sidebar_label: 网页
description: "网页卡片允许您将喜爱的网页直接嵌入到 Home Assistant 中。"
related:
  - docs: /dashboards/dashboards/#webpage-dashboard
    title: 网页仪表盘
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

网页卡片允许您将喜爱的网页直接嵌入到 Home Assistant 中。您还可以嵌入存储在 `<config-directory>/www` 文件夹中的文件，并使用 `/local/<file>` 来引用它们。

网页卡片用于[网页仪表盘](/home-assistant/dashboards/dashboards/#webpage-dashboard)。

<p class='img'>
  <img width="500" src='/home-assistant/images/dashboards/iframe.png' alt='Windy weather radar as Webpage'>
  以网页形式显示的 Windy 天气雷达。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

请注意，由于某些网站设置了安全限制，并非每个网页都可以被嵌入。这些限制由您的浏览器强制执行，以防止将它们嵌入到 Home Assistant 仪表盘中。

{% important %}
如果您的 Home Assistant 使用 HTTPS，则无法嵌入使用 HTTP 的网站。
{% endimportant %}

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`iframe`"
  type: string
url:
  required: true
  description: 网站 URL。
  type: string
aspect_ratio:
  required: false
  description: '强制将高度设为宽度的一定比例。有效格式：高度百分比值（`23%`）或使用冒号或 "x" 分隔符表示的比例（`16:9` 或 `16x9`）。对于比例，第二个元素可以省略，默认为 "1"（`1.78` 等于 `1.78:1`）。'
  type: string
  default: "50%"
allow_open_top_navigation:
  required: false
  description: '允许用户在 Home Assistant 移动应用中通过打开默认浏览器来打开 iframe 内容链接。默认为 false，因为它会在 iframe 的 sandbox 属性上添加 allow-top-navigation-by-user-activation，安全性较低。因此，如果您需要此功能并且信任 iframe 内容，请将其设置为 true。'
  type: boolean
  default: false
hide_background:
  required: false
  description: '隐藏卡片背景，使其变为透明。这会移除背景颜色、阴影和边框。对于允许透明背景的页面非常有用，这样 iframe 可以融入仪表盘视图。'
  type: boolean
  default: false
title:
  required: false
  description: 卡片标题。
  type: string
allow:
  required: false
  description: iframe 的[权限策略（Permissions Policy）](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy#iframes)，即 [`allow`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#allow) 属性的值。
  type: string
  default: "fullscreen"
disable_sandbox:
  required: false
  description: 禁用 iframe 的 [sandbox](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#attr-sandbox) 属性，例如在 Chrome 中查看 PDF 时。这会降低安全性，仅在您信任 iframe 内容时才应使用。
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: iframe
url: https://www.home-assistant.io
aspect_ratio: 75%
```
