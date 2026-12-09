---
title: "仪表盘动作"
description: "定义在仪表盘上点击、长按或双击卡片时会发生什么，从切换设备到打开另一个仪表盘。"
related:
  - docs: /dashboards/button/
    title: 按钮卡片
  - docs: /dashboards/entities/
    title: 实体卡片
  - docs: /dashboards/glance/
    title: 概览卡片
  - docs: /dashboards/light/
    title: 灯光卡片
  - docs: /dashboards/picture/
    title: 图片卡片
  - docs: /dashboards/picture-elements/
    title: 图片元素卡片
  - docs: /dashboards/picture-entity/
    title: 图片实体卡片
  - docs: /dashboards/picture-glance/
    title: 图片概览卡片
---

一些卡片支持点击动作。这些动作定义了当你点击或长按卡片中的对象时会发生什么。

以下卡片可以启用动作：

- [警报](/home-assistant/dashboards/alert/)
- [按钮](/home-assistant/dashboards/button/)
- [实体](/home-assistant/dashboards/entities/)
- [仪表](/home-assistant/dashboards/gauge/)
- [概览](/home-assistant/dashboards/glance/)
- [灯光](/home-assistant/dashboards/light/)
- [Markdown](/home-assistant/dashboards/markdown/)
- [图片](/home-assistant/dashboards/picture/)
- [图片元素](/home-assistant/dashboards/picture-elements/)
- [图片实体](/home-assistant/dashboards/picture-entity/)
- [图片概览](/home-assistant/dashboards/picture-glance/)
- [快捷方式](/home-assistant/dashboards/shortcut/)
- [磁贴](/home-assistant/dashboards/tile/)
- [天气预报](/home-assistant/dashboards/weather-forecast/)

## 点击动作

点击卡片上的对象时将执行的动作。

```yaml
tap_action:
  action: toggle
```

{% configuration tap-action %}
tap_action:
  required: false
  description: 点击时执行的动作。
  type: map
  keys:
    action:
      required: true
      description: "要执行的动作（`more-info`、`toggle`、`perform-action`、`navigate`、`url`、`assist`、`none`）"
      type: string
      default: "`toggle`（如果所提供的实体无法切换，某些卡片会将默认值覆盖为 `more-info`）"
    navigation_path:
      required: false
      description: "当 `action` 定义为 `navigate` 时，要导航到的路径（例如 `/lovelace/0/`）"
      type: string
      default: none
    navigation_replace:
      required: false
      description: "当 `action` 定义为 `navigate` 时，是否用新 URL 替换历史记录中的当前页面"
      type: boolean
      default: none
    url_path:
      required: false
      description: "当 `action` 定义为 `url` 时，要导航到的路径（例如 `https://www.home-assistant.io`）"
      type: string
      default: none
    perform_action:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要执行的动作（例如 `media_player.media_play_pause`）"
      type: string
      default: none
    data:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要包含的动作数据（例如 `brightness: 100`）"
      type: string
      default: none
    target:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要使用的动作目标（例如 `entity_id: media_player.bedroom`）"
      type: string
      default: none
    confirmation:
      required: false
      description: "显示确认对话框以确认动作。请参见下方的 `confirmation` 对象"
      type: [boolean, map]
      default: "false"
    pipeline_id:
      required: false
      description: "当 `action` 定义为 `assist` 时使用的 Assist 管道。可以是 `last_used`、`preferred` 或某个管道 ID。"
      type: string
      default: "`last_used`"
    start_listening:
      required: false
      description: "如果支持，当打开 Assist 对话框且 `action` 定义为 `assist` 时，监听语音命令"
      type: boolean
      default: none
    entity:
      required: false
      description: "当 `action` 定义为 `more-info` 时，覆盖默认显示的实体"
      type: string
      default: none
{% endconfiguration %}

## 长按动作

点击卡片上的对象、按住至少半秒然后松开时将执行的动作。该动作只会触发一次，不会在按住期间持续触发。

```yaml
hold_action:
  action: toggle
```

{% configuration hold_action %}
hold_action:
  required: false
  description: 点击并长按时执行的动作
  type: map
  keys:
    action:
      required: true
      description: "要执行的动作（`more-info`、`toggle`、`perform-action`、`navigate`、`url`、`assist`、`none`）"
      type: string
      default: "`more-info`"
    navigation_path:
      required: false
      description: "当 `action` 定义为 `navigate` 时，要导航到的路径（例如 `/lovelace/0/`）"
      type: string
      default: none
    navigation_replace:
      required: false
      description: "当 `action` 定义为 `navigate` 时，是否用新 URL 替换历史记录中的当前页面"
      type: boolean
      default: none
    url_path:
      required: false
      description: "当 `action` 定义为 `url` 时，要导航到的路径（例如 `https://www.home-assistant.io`）"
      type: string
      default: none
    perform_action:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要执行的动作（例如 `media_player.media_play_pause`）"
      type: string
      default: none
    data:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要包含的动作数据（例如 `brightness: 100`）"
      type: string
      default: none
    target:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要使用的动作目标（例如 `entity_id: media_player.bedroom`）"
      type: string
      default: none
    confirmation:
      required: false
      description: "显示确认对话框以确认动作。请参见下方的 `confirmation` 对象"
      type: [boolean, map]
      default: "false"
    pipeline_id:
      required: false
      description: "当 `action` 定义为 `assist` 时使用的 Assist 管道 ID"
      type: string
      default: none
    start_listening:
      required: false
      description: "如果支持，当打开 Assist 对话框且 `action` 定义为 `assist` 时，监听语音命令"
      type: boolean
      default: none
    entity:
      required: false
      description: "当 `action` 定义为 `more-info` 时，覆盖默认显示的实体"
      type: string
      default: none
{% endconfiguration %}

## 双击动作

双击卡片上的对象时将执行的动作。

```yaml
double_tap_action:
  action: toggle
```

{% configuration double_tap_action %}
double_tap_action:
  required: false
  description: 双击时执行的动作
  type: map
  keys:
    action:
      required: true
      description: "要执行的动作（`more-info`、`toggle`、`perform-action`、`navigate`、`url`、`assist`、`none`）"
      type: string
      default: "`more-info`"
    navigation_path:
      required: false
      description: "当 `action` 定义为 `navigate` 时，要导航到的路径（例如 `/lovelace/0/`）"
      type: string
      default: none
    navigation_replace:
      required: false
      description: "当 `action` 定义为 `navigate` 时，是否用新 URL 替换历史记录中的当前页面"
      type: boolean
      default: none
    url_path:
      required: false
      description: "当 `action` 定义为 `url` 时，要导航到的路径（例如 `https://www.home-assistant.io`）"
      type: string
      default: none
    perform_action:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要执行的动作（例如 `media_player.media_play_pause`）"
      type: string
      default: none
    data:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要包含的动作数据（例如 `brightness: 100`）"
      type: string
      default: none
    target:
      required: false
      description: "当 `action` 定义为 `perform-action` 时，要使用的动作目标（例如 `entity_id: media_player.bedroom`）"
      type: string
      default: none
    confirmation:
      required: false
      description: "显示确认对话框以确认动作。请参见下方的 `confirmation` 对象"
      type: [boolean, map]
      default: "false"
    pipeline_id:
      required: false
      description: "当 `action` 定义为 `assist` 时使用的 Assist 管道 ID"
      type: string
      default: none
    start_listening:
      required: false
      description: "如果支持，当打开 Assist 对话框且 `action` 定义为 `assist` 时，监听语音命令"
      type: boolean
      default: none
    entity:
      required: false
      description: "当 `action` 定义为 `more-info` 时，覆盖默认显示的实体"
      type: string
      default: none
{% endconfiguration %}

## 确认选项

如果你将 confirmation 定义为对象而不是布尔值，则可以添加更多的自定义和配置。

```yaml
double_tap_action:
  action: perform-action
  confirmation:
    text: Are you sure you want to restart?
  perform_action: script.restart
hold_action:
  action: perform-action
  confirmation: true
  perform_action: script.do_other_thing
```

{% configuration confirmation%}
text:
  required: false
  description: 在确认对话框中显示的文本。
  type: string
title:
  required: false
  description: 确认对话框的标题文本。
  type: string
  default: "Are you sure? (translated)"
confirm_text:
  required: false
  description: 确认对话框中确认按钮的文本。
  type: string
  default: "OK (translated)"
dismiss_text:
  required: false
  description: 确认对话框中取消按钮的文本。
  type: string
  default: "Cancel (translated)"
exemptions:
  required: false
  description: "`exemption` 对象列表。请参见下方"
  type: list
{% endconfiguration %}

## 豁免选项

{% configuration exemptions %}
user:
  required: true
  description: "**不会**显示确认对话框的用户 ID。"
  type: string
{% endconfiguration %}

```yaml
double_tap_action:
  action: perform-action
  confirmation:
    text: Are you sure you want to restart?
    exemptions:
      - user: x9405b8c64ee49bb88c42000e0a9dfa8
      - user: 88bcfbdc39155d16c3b2d09cbf8b0367
  perform_action: script.restart
```

## 示例

在实体按钮卡片上实现的点击动作：

```yaml
type: button
tap_action:
  action: toggle
hold_action:
  action: more-info
```

## 限制

无法在动作中使用模板。但调用[脚本](/home-assistant/docs/script/)是一个不错的替代方案。
