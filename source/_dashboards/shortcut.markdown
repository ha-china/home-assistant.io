---
type: card
title: "快捷方式卡片"
sidebar_label: 快捷方式
description: "快捷方式卡片让您可以从仪表盘快速触发动作，例如导航到某个页面、打开 URL、启动语音助手或执行某个动作。"
related:
  - docs: /dashboards/actions/
    title: 卡片动作
  - docs: /dashboards/tile/
    title: 磁贴卡片
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

快捷方式卡片让您可以从仪表盘快速触发动作。您可以用它导航到另一个页面、打开 URL、启动语音助手或执行某个动作。它以磁贴的形式呈现，因此可以与仪表盘上的其他磁贴卡片很好地并排显示。

标签、图标和颜色会根据您配置的动作自动解析。例如，如果您导航到某个仪表盘视图，快捷方式会自动获取该视图的标题和图标。如果您想要不同的效果，可以覆盖这些值中的任意一个。

{% include dashboard/edit_dashboard.md %}

## 卡片设置

大多数选项都可以在用户界面中配置。

{% configuration_basic %}
Label:
  description: 卡片上显示的文本。如果留空，标签会根据动作自动解析。例如，导航动作会显示视图标题，辅助（Assist）动作会显示 **Assist**。
Description:
  description: 显示在标签下方的可选次要文本行。
Icon:
  description: 卡片上显示的图标。如果留空，图标会根据动作自动解析。
Color:
  description: 图标和背景强调色的颜色。接受[颜色令牌](#available-colors)或十六进制颜色代码。默认为主题的主色。
Vertical:
  description: 将图标显示在标签上方，而不是旁边。
Tap action:
  description: 点击卡片时执行的动作。更多信息，请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
Hold action:
  description: 点击并按住卡片时执行的动作。更多信息，请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
Double tap action:
  description: 双击卡片时执行的动作。更多信息，请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
{% endconfiguration_basic %}

## YAML 配置

当您使用 YAML 模式，或者更倾向于在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`shortcut`"
  type: string
label:
  required: false
  description: 卡片上显示的文本。如果未设置，标签会根据所配置的 `tap_action` 自动解析。
  type: string
description:
  required: false
  description: 显示在标签下方的可选次要文本行。
  type: string
icon:
  required: false
  description: 卡片上显示的图标。如果未设置，图标会根据所配置的 `tap_action` 自动解析。
  type: string
color:
  required: false
  description: 图标和背景强调色的颜色。接受[颜色令牌](#available-colors)或十六进制颜色代码。
  type: string
  default: primary
vertical:
  required: false
  description: 将图标显示在标签上方，而不是旁边。
  type: boolean
  default: false
tap_action:
  required: true
  description: 点击卡片时执行的动作。更多信息，请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。更多信息，请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。更多信息，请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

## 示例

导航到某个仪表盘视图。标签和图标取自该视图：

```yaml
type: shortcut
tap_action:
  action: navigate
  navigation_path: /lovelace/kitchen
```

使用自定义标签和图标打开外部 URL：

```yaml
type: shortcut
label: "Home Assistant docs"
icon: mdi:book-open-variant
tap_action:
  action: url
  url_path: https://www.home-assistant.io
```

启动语音助手：

```yaml
type: shortcut
tap_action:
  action: assist
```

执行某个动作，并使用自定义颜色和描述：

```yaml
type: shortcut
label: "Good night"
description: "Turn off all lights"
color: indigo
tap_action:
  action: perform-action
  perform_action: script.good_night
```

垂直布局：

```yaml
type: shortcut
label: "Kitchen"
vertical: true
tap_action:
  action: navigate
  navigation_path: /lovelace/kitchen
```

## 可用颜色

以下颜色可用于快捷方式卡片：`primary`、`accent`、`disabled`、`red`、`pink`、`purple`、`deep-purple`、`indigo`、`blue`、`light-blue`、`cyan`、`teal`、`green`、`light-green`、`lime`、`yellow`、`amber`、`orange`、`deep-orange`、`brown`、`grey`、`blue-grey`、`black`、`white`，或任意十六进制颜色代码（例如 `#93c47d`）。
