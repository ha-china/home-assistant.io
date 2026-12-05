---
title: "移除 PIN"
action: simplisafe.remove_pin
domain: simplisafe
description: "通过标签或值移除 SimpliSafe PIN。"
related_actions:
  - simplisafe.set_pin
  - simplisafe.set_system_properties
---

**SimpliSafe: Remove PIN** 动作会从您的 SimpliSafe 系统中删除一个 PIN。您可以通过它在 SimpliSafe 应用中显示的标签来识别要移除的 PIN，也可以通过 PIN 值本身来识别。

这对于自动清理访问权限非常方便，例如在访客的住宿结束后移除其临时 PIN。

{% include actions/ui_header.md %}

要在自动化或脚本中移除 PIN：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SimpliSafe: Remove PIN**。
6. 选择要从中移除 PIN 的 **System**，并输入要移除的 **Label/PIN**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

{% options_ui %}
System:
  description: 要从中移除 PIN 的 SimpliSafe 系统。
  required: true
Label/PIN:
  description: 要移除的 PIN 的标签或值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `simplisafe.remove_pin`。一个基本示例如下：

{% example %}
action: |
  action: simplisafe.remove_pin
  data:
    device_id: a1b2c3d4e5f6
    label_or_pin: "Guest"
{% endexample %}

这会从所选系统中移除标签为 `Guest` 的 PIN。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要从中移除 PIN 的 SimpliSafe 系统。
  required: true
  type: string
label_or_pin:
  description: >
    要移除的 PIN 的标签或值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
