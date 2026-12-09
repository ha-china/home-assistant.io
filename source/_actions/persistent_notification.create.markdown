---
title: "创建持久通知"
action: persistent_notification.create
domain: persistent_notification
description: "在 Home Assistant 前端创建一条持久通知。"
related_actions:
  - persistent_notification.dismiss
  - persistent_notification.dismiss_all
---

**持久通知：创建持久通知**动作会在 Home Assistant 前端显示一条持久通知。该通知会一直显示，直到有人将其关闭，因此非常适合用于需要引起注意的消息，例如来自自动化的提醒或警告。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **持久通知：创建持久通知**。
6. 填写 **消息**，以及可选的 **标题** 和 **通知 ID**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Message:
  description: 通知的正文内容。支持 Markdown 格式。
Title:
  description: 通知的标题。
  required: false
Notification ID:
  description: 通知的标识符。当您重复使用相同的 ID 时，将覆盖现有通知，而不是添加新通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `persistent_notification.create`。一个基本示例如下：

{% example %}
action: |
  action: persistent_notification.create
  data:
    message: "Your message goes here"
    title: "Custom subject"
{% endexample %}

这将创建一条具有固定标题和消息的通知。

### YAML 中的选项

{% options_yaml %}
message:
  description: 通知的正文内容。支持 Markdown 格式。
  required: true
  type: string
title:
  description: 通知的标题。
  required: false
  type: string
notification_id:
  description: 通知的标识符。当您重复使用相同的 ID 时，将覆盖现有通知，而不是添加新通知。
  required: false
  type: string
{% endoptions_yaml %}

## Markdown 支持

消息支持 [Markdown 格式语法](https://daringfireball.net/projects/markdown/syntax)。一些示例：

- 一级标题：`# Headline`
- 二级标题：`## Headline`
- 换行：`\n`
- 粗体：`**My bold text**`
- 斜体：`*My italic text*`
- 链接：`[Link](https://www.home-assistant.io/)`
- 图片：`![image](/local/my_image.jpg)`

{% note %}
此处的 `/local/` 指的是 `.homeassistant/www/` 文件夹。
{% endnote %}

## 显示运行时信息

要显示运行时信息，请使用[模板](/home-assistant/docs/templating/)。
例如：

{% example %}
action: |
  action: persistent_notification.create
  data:
    title: >
      Thermostat is {{ state_attr('climate.thermostat', 'hvac_action') }}
    message: "Temperature {{ state_attr('climate.thermostat', 'current_temperature') }}"
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
