---
title: "添加跟踪"
action: aftership.add_tracking
domain: aftership
description: "向 AfterShip 添加一个新的跟踪号。"
related_actions:
  - aftership.remove_tracking
---

**AfterShip: Add tracking** 动作会向您的 AfterShip 账户添加一个新的跟踪号，其配送状态将开始显示在 Home Assistant 中。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。您只需提供跟踪号，以及可选的承运商和友好的标题。

{% include actions/ui_header.md %}

要从自动化或脚本中添加跟踪号：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **AfterShip: Add tracking**。
6. 输入 **Tracking number**，并根据需要设置任意选项。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Tracking number:
  description: 要添加的跟踪号。
  required: true
Slug:
  description: 该跟踪的承运商（slug），例如 `usps` 或 `fedex`。留空时，AfterShip 会尝试自动检测承运商。
  required: false
Title:
  description: 该跟踪的自定义标题，用作包裹的友好名称。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `aftership.add_tracking`。一个基本示例如下：

{% example %}
action: |
  action: aftership.add_tracking
  data:
    tracking_number: "123456789"
{% endexample %}

这会将跟踪号添加到您的 AfterShip 账户中。

### YAML 中的选项

{% options_yaml %}
tracking_number:
  description: 要添加的跟踪号。
  required: true
  type: string
slug:
  description: >
    该跟踪的承运商（slug），例如 `usps` 或 `fedex`。留空时，
    AfterShip 会尝试自动检测承运商。
  required: false
  type: string
title:
  description: 该跟踪的自定义标题，用作包裹的友好名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
