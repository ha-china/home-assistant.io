---
title: "发送消息"
action: system_bridge.send_message
domain: system_bridge
description: "向运行 System Bridge 的计算机发送通知。"
related_actions:
  - system_bridge.dismiss_message
  - notify.send_message
---

**System Bridge: Send message** 动作会向运行 System Bridge 的计算机发送通知。当你需要按钮、紧急程度，或点击通知时要执行的动作等通知选项时，请使用它。

{% include actions/ui_header.md %}

要从自动化或脚本发送通知：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 以新建一个。
3. 如果你要设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的内容。在 **By target**（参见[目标](#targets)）下，选择该计算机的 System Bridge 通知实体。
6. 从该目标显示的动作中，选择 **Send message**。
7. 输入消息以及任何可选的通知设置。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Message:
  description: 通知的消息正文。
  required: true
Title:
  description: 通知标题。默认为 Home Assistant。
  required: false
Icon:
  description: 计算机上的图标名称或图像路径。
  required: false
Urgency:
  description: 通知的紧急程度。紧急通知会一直保留，直到被关闭。仅限 Linux。
  required: false
Duration:
  description: 通知显示多长时间。
  required: false
Buttons:
  description: 最多三个按钮。每个按钮都有一个 ID 和一个标签。仅限 Linux 和 Windows。
  required: false
Sound:
  description: 计算机上的声音文件路径。仅限 Linux。
  required: false
URL:
  description: 点击通知时在计算机上打开的 URL。不能与 Path 同时使用。
  required: false
Path:
  description: 点击通知时在计算机上打开的文件或文件夹。不能与 URL 同时使用。
  required: false
{% endoptions_ui %}

{% important %}
只有管理员可以使用此动作，因为 **URL** 和 **Path** 决定点击通知时在计算机上打开什么。
{% endimportant %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `system_bridge.send_message`。它会返回通知的 `id`，你可以用它来匹配其事件或稍后将其关闭。

{% example %}
action: |
  action: system_bridge.send_message
  target:
    entity_id: notify.my_computer
  data:
    title: "Front door"
    message: "Someone's at the door"
    urgency: critical
    duration:
      seconds: 30
    buttons:
      - id: unlock
        label: "Unlock"
      - id: ignore
        label: "Ignore"
    url: "http://homeassistant.local:8123/lovelace/cameras"
  response_variable: notification
{% endexample %}

响应中包含通知 ID：

```yaml
notify.my_computer:
  id: 12
```

### YAML 中的选项

{% options_yaml %}
message:
  description: 通知的消息正文。
  required: true
  type: string
title:
  description: 通知标题。默认为 `Home Assistant`。
  required: false
  type: string
icon:
  description: 计算机上的图标名称或图像路径。
  required: false
  type: string
urgency:
  description: 紧急程度级别，为 `low`、`normal` 或 `critical` 之一。
  required: false
  type: string
duration:
  description: 通知显示多长时间。
  required: false
  type: [string, integer, map]
buttons:
  description: 最多三个按钮，每个按钮都有一个 `id` 和一个 `label`。
  required: false
  type: list
sound:
  description: 计算机上的声音文件路径。仅限 Linux。
  required: false
  type: string
url:
  description: 点击通知时在计算机上打开的 URL。不能与 `path` 同时使用。
  required: false
  type: string
path:
  description: 点击通知时在计算机上打开的文件或文件夹。不能与 `url` 同时使用。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

## 须知

- 在 5.20.0 之前的 System Bridge 版本中，`id` 为空；当计算机没有通知服务时，`id` 为 `0`。
- 按钮 ID 不能为 `default`。当点击通知本身时，System Bridge 会报告 `default`。
- 该动作可以返回一个 `id`，你可以将其与 [关闭消息](/home-assistant/actions/system_bridge.dismiss_message/) 一起使用。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
