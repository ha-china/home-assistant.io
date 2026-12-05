---
title: "关闭消息"
action: html5.dismiss_message
domain: html5
description: "关闭一条消息。"
since: "2026.5"
related_actions:
  - html5.send_message
  - notify.send_message
---

**HTML5 Push Notifications: Dismiss message** 动作会移除之前通过 HTML5 推送通知发送的消息。

{% include actions/ui_header.md %}

要从自动化或脚本发送通知：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **HTML5 Push Notifications: Dismiss message**。
6. 在 **Targets** 下，选择要从中关闭消息的设备（参见 [Targets](#targets)）。
7. _可选_：在 **Tag** 下，输入您要关闭的消息的标签。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Tag:
  description: 要关闭的通知的标签。如果未指定，将关闭发送到所选设备的所有通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `html5.dismiss_message`。一个基本示例如下：

{% example %}
action: |
  action: html5.dismiss_message
  target:
    entity_id: notify.my_desktop
  data:
    tag: "message-group-1"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
tag:
  description: >
    要关闭的通知的标签。如果未指定，将关闭发送到所选设备的所有通知。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当移动检测解除时关闭通知

当后院的移动检测解除时，之前发送的检测到移动的通知会被自动关闭。

- **触发器**：移动检测解除
  - **目标**：后院区域
- **动作**：HTML5 Push Notifications: Dismiss message
  - **目标**：My Desktop `notify.my_desktop`

{% example %}
automation: |
  triggers:
    - trigger: motion.cleared
      target:
        area_id: backyard
  actions:
    - action: html5.dismiss_message
      data:
        tag: "motion-detected"
      target:
        entity_id: notify.my_desktop
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
