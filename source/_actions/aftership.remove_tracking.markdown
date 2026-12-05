---
title: "移除包裹追踪"
action: aftership.remove_tracking
domain: aftership
description: "从 AfterShip 中移除一个追踪单号。"
related_actions:
  - aftership.add_tracking
---

**AfterShip: Remove tracking** 动作会从您的 AfterShip 账户中移除一个追踪单号，使其不再显示在 Home Assistant 中。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签，而是需要您提供要移除的快递商和追踪单号。

{% include actions/ui_header.md %}

要在自动化或脚本中移除一个追踪单号：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **AfterShip: Remove tracking**。
6. 输入 **Slug** 和 **Tracking number**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Slug:
  description: 要移除的追踪单号所属的快递商（slug），例如 `usps` 或 `fedex`。
  required: true
Tracking number:
  description: 要移除的追踪单号。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `aftership.remove_tracking`。一个基本示例如下：

{% example %}
action: |
  action: aftership.remove_tracking
  data:
    slug: "usps"
    tracking_number: "123456789"
{% endexample %}

这会从您的 AfterShip 账户中移除该追踪单号。

### YAML 中的选项

{% options_yaml %}
slug:
  description: 要移除的追踪单号所属的快递商（slug），例如 `usps` 或 `fedex`。
  required: true
  type: string
tracking_number:
  description: 要移除的追踪单号。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
