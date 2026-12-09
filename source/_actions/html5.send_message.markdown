---
title: "发送消息"
action: html5.send_message
domain: html5
description: "通过 Web 推送发送通知消息。可选择使用图像、操作按钮和其他设置来自定义通知。"
since: "2026.5"
related_actions:
  - notify.send_message
  - html5.dismiss_message
---

**HTML5 Push Notifications: Send message** 动作会向已注册 HTML5 推送通知的浏览器或已安装的 Web 应用（PWA）发送通知。

{% include actions/ui_header.md %}

要从自动化或脚本发送通知：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HTML5 Push Notifications: Send message**。
6. 在 **目标** 下，选择要向其发送消息的通知设备（参见[目标](#targets)）。
7. 为消息添加标题。
8. _可选_：添加消息、图标、操作按钮或其他设置。
9. 选择 **保存**。

{% note %}

请记住，下文所述功能的支持情况可能因您使用的浏览器和平台而异。有关各环境兼容性的详细概述，请参阅 [MDN Notifications API 文档](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API#browser_compatibility)。

{% endnote %}

### UI 中的选项

{% options_ui %}
标题:
  description: 通知的标题。
  required: true
消息:
  description: 通知的消息正文。
  required: false
图标:
  description: 用作通知主图标的图像的 URL 或相对路径。最大尺寸为 320px × 320px。
  required: false
徽章:
  description: 在移动平台上替换浏览器图标的小图像的 URL 或相对路径。最大尺寸为 96px × 96px。
  required: false
图像:
  description: 用于在通知主体中显示的较大图像的 URL 或相对路径。实验性支持；可能并非在所有平台上都会显示。
  required: false
标签:
  description: 通知的标识符。发送具有相同标签的新通知会替换现有通知。如果未指定，则会为每个通知生成唯一的标签。
  required: false
操作:
  description: 向通知添加操作按钮。当用户点击按钮时，会向 Home Assistant 发回一个事件。支持的操数量可能因平台而异。（[参见操作按钮选项](#action-button-options)）。
  required: false
文字方向:
  description: 通知文字的方向。默认采用浏览器的语言设置行为。
  required: false
重新通知:
  description: 如果启用，当具有相同标签的通知替换上一条通知时，会再次提醒用户（声音/振动）。
  required: false
静默:
  description: 如果启用，无论设备设置如何，通知都不会播放声音或触发振动。
  required: false
需要交互:
  description: 如果启用，通知会保持活动状态，直到用户点击或将其关闭，而不是在几秒后自动关闭。这可以在桌面平台上提供与移动平台相同的行为。
  required: false
振动模式:
  description: 随通知一起执行的振动模式。一个整数数组，表示以毫秒为单位的振动和静默交替时段。例如，`[200, 100, 200]` 表示振动 200ms、暂停 100ms，然后再振动 200ms。
  required: false
语言:
  description: 通知内容的语言。
  required: false
时间戳:
  description: 通知的时间戳。默认使用发送通知的时间。
  required: false
存活时间:
  description: 指定当用户的浏览器或设备离线时，推送服务保留消息的时长。超过此时间后，通知将过期。值为 `0` 表示如果目标未连接，则立即丢弃该通知。默认为 1 天。
  required: false
紧急程度:
  description: 推送服务是尝试立即投递通知，还是根据用户的节能偏好推迟投递。
  required: false
额外数据:
  description: 要包含在推送消息负载中的其他自定义键值对。可用于包含可在通知点击事件中访问的额外信息。
  required: false
{% endoptions_ui %}

#### 操作按钮选项

操作按钮在 **操作** 字段中配置。每个项支持：

{% options_ui %}
操作标识符:
  description: 操作的标识符。当用户点击按钮时，该标识符会发送回 Home Assistant。
  required: true
标题:
  description: 向用户显示的按钮标签。
  required: true
图标:
  description: 用作此按钮图标的图像的 URL 或相对路径。最大尺寸为 128px × 128px。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作为 `html5.send_message`。基本示例如下：

{% example %}
action: |
  action: html5.send_message
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
    icon: /static/icons/favicon-192x192.png
    badge: /static/images/notification-badge.png
    tag: message-group-1
    actions:
      - action: test-action
        title: 🆗 Click here!
    require_interaction: true
    vibrate:
      - 125
      - 75
      - 125
      - 275
      - 200
      - 275
      - 125
      - 75
      - 125
      - 275
      - 200
      - 600
      - 200
      - 600
  target:
    entity_id: notify.my_desktop
{% endexample %}

{% note %}

使用图像或图标 URL 的相对路径时，该路径会相对于 Home Assistant 实例的基础 URL 进行解析。

{% endnote %}

### YAML 中的选项

{% options_yaml %}
title:
  description: >
    通知消息的标题。
  required: true
  type: string
message:
  description: >
    通知的消息正文。
  required: false
  type: string
icon:
  description: >
    用作通知主图标的图像的 URL 或相对路径。最大尺寸为 320px × 320px。
  required: false
  type: string
badge:
  description: >
    在移动平台上替换浏览器图标的小图像的 URL 或相对路径。最大尺寸为 96px × 96px。
  required: false
  type: string
image:
  description: >
    用于在通知主体中显示的较大图像的 URL 或相对路径。实验性支持；可能并非在所有平台上都会显示。
  required: false
  type: string
tag:
  description: >
    通知的标识符。发送具有相同标签的新通知会替换现有通知。如果未指定，则会为每个通知生成唯一的标签。
  required: false
  type: string
actions:
  description: >
    向通知添加操作按钮。当用户点击按钮时，会向 Home Assistant 发回一个事件。支持的操数量可能因平台而异。（[参见操作按钮选项](#action-button-options-in-yaml)）。
  required: false
  type: list
dir:
  description: >
    通知文字的方向。默认采用浏览器的语言设置行为。
  required: false
  type: string
renotify:
  description: >
    如果启用，当具有相同标签的通知替换上一条通知时，会再次提醒用户（声音/振动）。
  required: false
  type: boolean
  default: false
silent:
  description: >
    如果启用，无论设备设置如何，通知都不会播放声音或触发振动。
  required: false
  type: boolean
  default: false
require_interaction:
  description: >
    如果启用，通知会保持活动状态，直到用户点击或将其关闭，而不是在几秒后自动关闭。这可以在桌面平台上提供与移动平台相同的行为。
  required: false
  type: boolean
  default: false
vibrate:
  description: >
    随通知一起执行的振动模式。一个整数数组，表示以毫秒为单位的振动和静默交替时段。例如，`[200, 100, 200]` 表示振动 200ms、暂停 100ms，然后再振动 200ms。
  required: false
  type: list
lang:
  description: >
    通知内容的语言。
  required: false
  type: string
timestamp:
  description: >
    通知的时间戳。默认使用发送通知的时间。
  required: false
  type: string
ttl:
  description: >
    指定当用户的浏览器或设备离线时，推送服务保留消息的时长。超过此时间后，通知将过期。值为 `0` 表示如果目标未连接，则立即丢弃该通知。默认为 1 天。
  required: false
  type: map
urgency:
  description: >
    推送服务是尝试立即投递通知，还是根据用户的节能偏好推迟投递。
  required: false
  type: string
data:
  description: >
    要包含在推送消息负载中的其他自定义键值对。可用于包含可在通知点击事件中访问的额外信息。
  required: false
  type: map
{% endoptions_yaml %}

#### YAML 中的操作按钮选项

操作按钮在 `actions` 字段中配置。每个项支持：

{% options_yaml %}
action:
  description: >
    操作的标识符。当用户点击按钮时，该标识符会发送回 Home Assistant。
  required: true
  type: string
title:
  description: >
    显示在按钮上的标签。
  required: true
  type: string
icon:
  description: >
    按钮图像的可选 URL 或相对路径。最大尺寸为 128px × 128px。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 操作：发送带开门操作按钮的门铃响铃通知

如果门铃响起，接收带有摄像头快照的可操作通知。当您点击“开门”操作按钮时会打开门。

- **触发器**：门铃响起（`event.doorbell`）
- **动作**：HTML5 Push Notifications: Send message
  - **目标**：我的桌面（`notify.my_desktop`）
  - **标题**：`🔔 The doorbell rang.`
  - **消息**：`Someone is at the entrance door.`
  - **图标**：`/local/entrancecamera_snapshot.jpg`
  - **操作按钮**：
    - **操作标识符**：`open-door`
    - **标题**：`Open door`
  - **需要交互**：`True`
  - **存活时间**：`00:05:00`
  - **紧急程度**：高

{% example %}
automation: |
  alias: "Send doorbell-rang notification to my desktop"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.doorbell
  actions:
    - action: html5.send_message
      target:
        entity_id: notify.my_desktop
      data:
        title: 🔔 The doorbell rang.
        message: Someone is at the entrance door.
        icon: /local/entrancecamera_snapshot.jpg
        actions:
          - action: open-door
            title: Open door
        require_interaction: true
        ttl:
          minutes: 5
        urgency: high
{% endexample %}

- **触发器**：收到事件
  - **目标**：Pc event
  - **事件类型**：点击
- **条件**：模板
- **动作**：打开锁
  - **目标**：入口门

{% example %}
automation: |
  alias: "Open entrance door when open-door action button is tapped"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.pc
      options:
        event_type:
          - clicked
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.action == 'open-door'}}"
  actions:
    - action: lock.open
      target:
        entity_id: lock.entrance_door
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
